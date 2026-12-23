import assert from "node:assert/strict";
import { createHash, randomUUID } from "node:crypto";
import { mkdtemp, readdir, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { test } from "node:test";
import { PDFDocument } from "pdf-lib";
import { openTestDatabase } from "./db/test-database.ts";
import { buildConsentStatement } from "./electronic-records-disclosure.ts";
import { replaceDraftEnvelopeSigners, sendDraftEnvelope } from "./envelopes.ts";
import { createStorageService } from "./services/storage.ts";
import { readStoredSettings, saveSettings } from "./settings.ts";
import {
  getSigningPayloadForToken,
  recordSignerConsent,
  submitSigningForToken,
} from "./signing.ts";

// Italian end to end against a real Postgres: the language columns accept
// it, and a signer who inherits it from the install is invited, consents,
// signs and gets a finished envelope and its email in Italian. Run with
// `npm run test:db`.

test("an Italian signer is invited, consents, signs and completes in it", async () => {
  const database = await openTestDatabase();
  globalThis.__signudocPgPool = database;
  const work = await mkdtemp(path.join(tmpdir(), "signudoc-language-it-"));
  const userId = randomUUID(),
    envelopeId = randomUUID();
  const previous = await readStoredSettings(database);
  Object.assign(process.env, {
    APP_URL: "http://localhost:3100",
    EMAIL_DRIVER: "capture",
    EMAIL_CAPTURE_DIR: path.join(work, "outbox"),
    STORAGE_DRIVER: "local",
    STORAGE_LOCAL_DIR: work,
  });
  const storage = createStorageService();
  try {
    // The install default, which a signer without a language inherits.
    await saveSettings(
      { signerLanguage: "it", part11Mode: false, consentDisclosure: null },
      database,
    );
    await database.query(
      `insert into public."user" (id,name,email) values ($1,'Sam Sender',$2)`,
      [userId, `${userId}@example.test`],
    );
    const pdf = await PDFDocument.create();
    pdf.addPage([612, 792]);
    const bytes = await pdf.save();
    const key = `test/${envelopeId}.pdf`;
    await storage.putObject({
      key,
      body: bytes,
      contentType: "application/pdf",
    });
    await database.query(
      `insert into envelopes (id,user_id,title,status,source_pdf_key,source_pdf_filename,source_pdf_size_bytes,page_count,source_pdf_hash) values ($1,$2,'Contratto di servizio','draft',$3,'contratto.pdf',$4,1,$5)`,
      [
        envelopeId,
        userId,
        key,
        bytes.length,
        createHash("sha256").update(bytes).digest("hex"),
      ],
    );
    await database.query(
      `insert into envelope_pages (id,envelope_id,page_number,width_pt,height_pt) values ($1,$2,1,612,792)`,
      [randomUUID(), envelopeId],
    );
    const saved = await replaceDraftEnvelopeSigners(
      userId,
      envelopeId,
      {
        signers: [
          {
            name: "Niccolò D'Amico",
            email: "niccolo@example.test",
            language: null,
          },
        ],
      },
      database,
    );
    const signer = saved.signers[0]!;
    for (const [offset, type] of ["signature", "date"].entries())
      await database.query(
        `insert into fields (id,envelope_id,signer_id,type,page,x,y,width,height) values ($1,$2,$3,$4,1,0.1,$5,0.7,0.06)`,
        [randomUUID(), envelopeId, signer.id, type, 0.1 + offset * 0.1],
      );

    await sendDraftEnvelope(
      userId,
      envelopeId,
      { senderName: "Sam Sender", senderEmail: `${userId}@example.test` },
      { database },
    );

    const outbox = path.join(work, "outbox");
    const readOutbox = async () =>
      Promise.all(
        (await readdir(outbox))
          .filter((f) => f.endsWith(".json"))
          .map(async (f) =>
            JSON.parse(await readFile(path.join(outbox, f), "utf8")),
          ),
      );
    const invitation = (await readOutbox()).find(
      (m) => m.template === "signing_invitation",
    );
    assert.ok(invitation);
    assert.equal(
      invitation.subject,
      "Sam Sender ti chiede di firmare “Contratto di servizio”",
    );
    const token = new URL(
      invitation.text.match(/http:\/\/localhost:3100\/sign\/[^\s]+/)[0],
    ).pathname
      .split("/")
      .pop()!;
    const payload = await getSigningPayloadForToken(token, { database });
    assert.equal(payload.locale, "it");
    assert.equal(payload.disclosure.statement, buildConsentStatement("it"));
    await recordSignerConsent(
      token,
      { disclosureVersion: payload.disclosure.version, language: "it" },
      { database },
    );
    // The only signer: signing completes the envelope and writes the
    // certificate, with its Italian text, into the finished PDF.
    await submitSigningForToken(
      token,
      {
        clientTimezoneOffsetMinutes: 0,
        fields: payload.currentSignerFields
          .filter((f) => f.type === "signature")
          .map((f) => ({
            fieldId: f.id,
            type: "signature",
            inputMethod: "typed",
            value: signer.name,
          })),
      },
      { database, storageService: storage },
    );
    const stored = await database.query(
      `select value,submitted_at from fields where signer_id=$1 and type='date'`,
      [signer.id],
    );
    assert.equal(
      stored.rows[0].value,
      new Intl.DateTimeFormat("it", {
        day: "numeric",
        month: "long",
        year: "numeric",
        timeZone: "UTC",
      }).format(new Date(stored.rows[0].submitted_at * 1000)),
    );
    const envelope = await database.query(
      "select status, language from envelopes where id=$1",
      [envelopeId],
    );
    assert.deepEqual(envelope.rows[0], {
      language: "it",
      status: "completed",
    });
    const consent = await database.query(
      `select metadata from audit_events where envelope_id=$1 and event='consented'`,
      [envelopeId],
    );
    assert.equal(consent.rows[0].metadata.language, "it");
    const completion = (await readOutbox()).find(
      (m) =>
        m.template === "completion_notification" &&
        m.to.includes("niccolo@example.test"),
    );
    assert.ok(completion);
    assert.ok(completion.html.includes('<html lang="it">'));
  } finally {
    await database.query('delete from public."user" where id=$1', [userId]);
    if (previous) await saveSettings(previous, database);
    else await database.query("delete from app_settings");
    await database.end();
    await rm(work, { recursive: true, force: true });
  }
});
