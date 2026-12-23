import assert from "node:assert/strict";
import { test } from "node:test";

import { describeCheckboxGroupProblem } from "./field-choices.ts";
import { dictionaries, t } from "./i18n.ts";
import { signerErrorText } from "./signer-error.ts";

test("signers read server errors in their own language", () => {
  const f = "live.defaultSubmitError";
  // English: as the server wrote it.
  assert.equal(
    signerErrorText("en", "Unable to finish signing.", f),
    "Unable to finish signing.",
  );
  assert.equal(signerErrorText("en", undefined, f), t("en", f));
  // Already translated, with or without values: kept.
  const kept = t("it", "error.credentials.wrongMany", { count: 3 });
  assert.equal(signerErrorText("it", kept, f), kept);
  const inactive = t("it", "error.linkInactive");
  assert.equal(signerErrorText("it", inactive, f), inactive);
  // English text the catalogue knows: translated.
  assert.equal(
    signerErrorText("it", t("en", "error.linkInactive"), f),
    t("it", "error.linkInactive"),
  );
  // English text it does not know, or nothing: the page's own message.
  assert.equal(
    signerErrorText("it", "Unable to finish signing.", f),
    t("it", f),
  );
  assert.equal(signerErrorText("it", undefined, f), t("it", f));
});

test("the checkbox rule the server translated is kept", () => {
  for (const locale of ["es", "pt-BR", "it"] as const) {
    for (const selectionCount of [1, 2]) {
      const message = describeCheckboxGroupProblem(
        {
          groupId: "group",
          kind: "too_few",
          selectionCount,
          selectionRule: "at_least",
        },
        locale,
      );
      assert.equal(
        signerErrorText(locale, message, "live.defaultSubmitError"),
        message,
      );
    }
  }
});

test("catalogue punctuation is matched literally", () => {
  const f = "live.defaultSubmitError";
  const almost = t("it", "error.linkInactive").replace(/\.$/, "!");
  assert.equal(signerErrorText("it", almost, f), t("it", f));
});

test("every plural form of a translated error is kept", (context) => {
  const key = "error.credentials.wrongMany";
  context.mock.property(dictionaries.it, key, {
    one: "Resta {count} tentativo.",
    other: "Restano {count} tentativi.",
  });
  for (const count of [1, 3]) {
    const message = t("it", key, { count });
    assert.equal(
      signerErrorText("it", message, "live.defaultSubmitError"),
      message,
    );
  }
});
