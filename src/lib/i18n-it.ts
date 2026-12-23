// Italian signer catalogue. English keys are the source.
//
// Every key is translated except the built-in disclosure sections
// (disclosure.<section>.heading/text): only the English legal starting text
// ships, and an administrator writes the Italian disclosure under Settings,
// Organization. i18n.test.ts checks that nothing else is missing, so a
// signer never falls back to English by accident.
//
// Signers are addressed informally ("tu") and read "documento": the word
// "busta" (envelope) appears only in the certificate. Dates are worded so
// that no article precedes them ("l'8 dicembre" but "il 9 dicembre").
//
// The consent statement and the privacy notice are a starting point only:
// the install's administrator remains responsible for what signers agree to
// and should have them reviewed.

import type { Message, SignerMessageKey } from "./i18n.ts";

export const it: Partial<Record<SignerMessageKey, Message>> = {
  "approval.intro":
    "{sender} ti chiede di esaminare “{title}” e di approvarlo o respingerlo. Non devi compilare nulla e al documento non viene aggiunto nulla di tuo.",
  "approval.invitation.subject": "{sender} ti chiede di approvare “{title}”",
  "approval.cta": "Esamina il documento e approvalo o respingilo",
  "approval.ctaText": "Esamina il documento e approvalo o respingilo qui:",
  "approval.noAccount": "Non ti serve un account {product} per approvare.",
  "approval.reminder.auto.subject":
    "Promemoria: {sender} aspetta la tua approvazione per “{title}”",
  "approval.reminder.manual.subject":
    "{sender} ti ricorda di approvare “{title}”",
  "approval.reminder.auto.intro":
    "{sender} aspetta ancora la tua approvazione per “{title}”, inviato tramite {product}.",
  "approval.reminder.manual.intro":
    "{sender} ti ricorda di approvare “{title}” tramite {product}.",
  "approval.done": "La tua approvazione per “{title}” è stata registrata.",
  "approval.reject": "Respingi",
  "approval.approve": "Approva",
  "approval.role": "Approvatore",
  "approval.rejected.title": "Hai respinto questo documento",
  "approval.rejected.description":
    "La tua decisione è stata registrata e il mittente è stato avvisato. Non devi fare altro e questo link non apre più il documento.",
  "approval.finish.description":
    "Stai approvando “{title}”, inviato da {sender}.",
  "approval.finish.title": "Approvare questo documento?",
  "approval.finish.confirm":
    "Premendo Approva, confermi di aver esaminato questo documento e di approvarlo. La tua approvazione viene annotata nel registro delle attività e nel certificato. Sul documento non viene apposta nessuna tua firma.",
  "approval.approving": "Approvazione in corso...",
  "approval.consent.description":
    "{sender} ti ha inviato “{title}” da esaminare e approvare elettronicamente.",
  "approval.consent.title": "Prima di approvare",
  "approval.reject.description":
    "Il mittente ({sender}) saprà che hai respinto il documento. La procedura si chiude per tutti e non potrai tornare indietro.",
  "approval.reject.title": "Respingere questo documento?",
  "approval.rejecting": "Invio in corso...",
  "certificate.signersApprovers": "Firmatari e approvatori",
  "certificate.approverNote":
    "Gli approvatori hanno esaminato il documento e lo hanno approvato o respinto. Non hanno apposto alcuna firma e sul documento non è riportato nulla di loro.",
  "certificate.approvals": "Approvazioni",
  "certificate.approvedBy": "Approvato da {who} in data {date}",
  "certificate.rejectedBy": "Respinto da {who} in data {date}{reason}",
  "certificate.approvedAt": "Approvato in data {date}",
  "certificate.rejectedAt": "Respinto in data {date}",
  "certificate.approvalWaiting": "In attesa di approvazione",
  "certificate.approvalWaitingVoided":
    "In attesa di approvazione quando la busta è stata annullata",
  "certificate.approvalWaitingDeclined":
    "In attesa di approvazione quando la busta è stata rifiutata",
  "certificate.approvedIp": "Approvato dall'IP {ip}",
  "live.remaining": {
    one: "{count} campo obbligatorio da compilare",
    other: "{count} campi obbligatori da compilare",
  },
  "email.voided.signedNote":
    "La procedura di firma è stata annullata, quindi il documento che hai firmato non verrà completato. Non devi fare altro.",
  "email.ctaText": "Esamina e firma il documento qui:",
  "privacy.lastUpdated": "Ultimo aggiornamento: {date}",
  "state.completed.title": "Questo documento è stato completato",
  "state.completed.body":
    "Tutti hanno firmato questo documento. Non devi fare altro.",
  "certificate.title": "Certificato di completamento SignuDoc",
  "certificate.auditTitle": "Certificato delle attività SignuDoc",
  "certificate.id": "ID della busta: {value}",
  "certificate.document": "Titolo del documento: {value}",
  "certificate.source": "PDF originale: {value}",
  "certificate.sourceHash": "Hash del documento originale: {value}",
  "certificate.signedHash": "SHA-256 del documento firmato: {value}",
  "certificate.auditHash":
    "Impronta del registro delle attività (SHA-256): {value}",
  "certificate.status": "Stato: {value}",
  "certificate.signers": "Firmatari",
  "certificate.parallel":
    "Ai firmatari con lo stesso numero è stato chiesto di firmare nello stesso momento. Ogni numero è iniziato solo dopo la firma di tutti quelli con il numero precedente.",
  "certificate.cc": "Destinatari in copia",
  "certificate.ccNote":
    "A loro è stata inviata una copia del documento completato. Non lo hanno firmato.",
  "certificate.events": "Registro delle attività",
  "certificate.check": "Come verificare questo certificato",
  "certificate.checkBody":
    "Il documento firmato e questo certificato sono sigillati ciascuno con una firma digitale. Un lettore PDF mostra il sigillo come valido solo se il file non è cambiato dopo la sigillatura. I valori SHA-256 riportati sopra si possono controllare anche nella pagina di verifica di questo sito.",
  "certificate.completed": "Completata",
  "certificate.declined": "Rifiutata",
  "certificate.voided": "Annullata",
  "certificate.sent": "Inviata",
  "certificate.draft": "Bozza",
  "certificate.completedAt": "Data di completamento",
  "certificate.declinedAt": "Data del rifiuto",
  "certificate.voidedAt": "Data di annullamento",
  "certificate.recordedAt": "Data di registrazione",
  "certificate.signedAt": "Firmato in data {date}",
  "certificate.signerDeclinedAt": "Rifiutato in data {date}",
  "certificate.waitingVoided":
    "In attesa di firma quando la busta è stata annullata",
  "certificate.waitingDeclined":
    "In attesa di firma quando la busta è stata rifiutata",
  "certificate.waiting": "In attesa di firma",
  "certificate.notReached": "Turno non raggiunto",
  "certificate.language": "Lingua: {language}",
  "certificate.statement": "Dichiarazione di consenso: {statement}",
  "certificate.identified": "Identificato tramite: {methods}",
  "certificate.link": "possesso del link di firma inviato via email",
  "certificate.agreed":
    "Ha accettato l'uso di documenti e firme elettronici in data {date}{version}",
  "certificate.version": " (informativa {version})",
  "certificate.adopted": "Modalità di firma: {methods}",
  "certificate.ip": "Firmato dall'IP {ip}",
  "certificate.qualified": "una firma elettronica qualificata",
  "certificate.advanced": "una firma elettronica avanzata",
  "certificate.through": " tramite {provider}",
  "certificate.provider":
    "Firmato con {level}{provider}{method}; la firma è contenuta nel PDF firmato",
  "certificate.issuer": ", emesso da {issuer}",
  "certificate.serial": ", numero di serie {serial}",
  "certificate.validTo": ", scadenza {date}",
  "certificate.signingCertificate":
    "Certificato di firma: {subject}{issuer}{serial}{validTo}",
  "certificate.timestamp":
    "La firma contiene una marca temporale rilasciata da un servizio di marcatura temporale",
  "certificate.anotherSite": "un altro sito",
  "certificate.apiKey": " tramite la chiave API “{key}”",
  "certificate.embedded":
    "un link di firma fornito all'app su {origin}{key} (firma incorporata; l'identificazione del firmatario è stata affidata a quell'app)",
  "certificate.method.typed": "digitata",
  "certificate.method.drawn": "disegnata",
  "certificate.method.uploaded": "caricata come immagine",
  "certificate.auth.access_code": "codice di accesso fornito dal mittente",
  "certificate.auth.account":
    "account personale, aperto con indirizzo email e password",
  "certificate.auth.email_code": "codice monouso inviato via email",
  "certificate.reauth":
    "indirizzo email e password inseriti di nuovo per firmare",
  "error.completeRequired":
    "Compila tutti i campi obbligatori prima di terminare.",
  "error.credentials.identityNotConfirmed":
    "Al momento il tuo account non può firmare questo documento: un amministratore deve confermare la tua identità e il tuo indirizzo email deve essere confermato. Rivolgiti al mittente o a un amministratore.",
  "error.credentials.locked":
    "Questo account non può più firmare dopo {attempts} password errate. Chiedi a un amministratore di sbloccarlo.",
  "error.credentials.signerNameMismatch":
    "Questo link di firma è stato inviato con un nome diverso da quello confermato nel tuo account. Le firme Part 11 si fanno con il nome confermato, quindi non puoi firmare da questo invito. Chiedi al mittente di annullare questo documento indicando un motivo e di inviarne uno nuovo con il tuo nome confermato.",
  "error.credentials.wrongMany":
    "L'indirizzo email o la password non sono corretti. Hai ancora {count} tentativi, poi l'account non potrà più firmare.",
  "error.credentials.wrongOne":
    "L'indirizzo email o la password non sono corretti. Hai ancora {count} tentativo, poi l'account non potrà più firmare.",
  "error.disclosureChanged":
    "L'informativa è cambiata. Ricarica la pagina per leggere quella attuale.",
  "error.documentChanged":
    "Il documento è cambiato mentre stavi firmando. Apri di nuovo il tuo link di firma.",
  "error.drawnEmpty": "L'immagine della firma disegnata è vuota.",
  "error.drawnMustBePng":
    "Le firme disegnate devono essere inviate come immagini PNG.",
  "error.drawnTooLarge": "L'immagine della firma disegnata è troppo grande.",
  "error.dropdownEntry":
    "Scegli una delle opzioni disponibili in ogni elenco a discesa.",
  "error.envelopeChangedWhileDeclining":
    "Il documento è cambiato mentre lo stavi rifiutando. Apri di nuovo il tuo link di firma.",
  "error.fieldOnce": "Ogni campo si può inviare una sola volta.",
  "error.fieldSaveFailed": "Non è stato possibile salvare uno o più campi.",
  "error.finalizeFailed":
    "Non è stato possibile finalizzare questo documento completato.",
  "error.linkInactive": "Questo link di firma non è più attivo.",
  "error.needConsent":
    "Prima di firmare, accetta l'uso di documenti e firme elettronici.",
  "error.nextSignerActivate":
    "Non è stato possibile passare al firmatario successivo di questo documento.",
  "error.noCodeNeeded": "Per questo link non serve alcun codice.",
  "error.noFieldsAssigned":
    "A questo firmatario non è assegnato alcun campo da firmare.",
  "error.notProviderSigned":
    "Questo documento non si firma tramite un servizio di firma esterno.",
  "error.numberEntry":
    "Inserisci un numero, con il punto per i decimali: ad esempio 1250 o 12.5.",
  "error.part11NoAccount":
    "Questo documento è stato inviato per firme Part 11, ma non prevede un account o un significato della firma per te. Chiedi al mittente di inviarlo di nuovo.",
  "error.providerRequired":
    "Questo documento si firma con un certificato a tuo nome. Continua dalla pagina di firma.",
  "error.radioTooMany": "Scegli una sola opzione in ogni gruppo di opzioni.",
  "error.sessionEnded": "Questa sessione di firma è terminata.",
  "error.sourceMissing":
    "Non è stato possibile trovare il documento originale.",
  "error.codeExpired": "Il codice è scaduto. Richiedine uno nuovo.",
  "error.codeWrong": "Il codice non è corretto.",
  "error.checkNotNeeded": "Questa verifica non è necessaria.",
  "error.enterCredentials":
    "Inserisci il tuo indirizzo email e la password per firmare.",
  "field.canvas.checkbox": "Casella",
  "field.canvas.date": "Data",
  "field.canvas.dropdown": "Scegli",
  "field.canvas.fallback": "Campo",
  "field.canvas.initials": "Iniziali",
  "field.canvas.name": "Nome",
  "field.canvas.number": "Numero",
  "field.canvas.radio": "Opzione",
  "field.canvas.signature": "Firma",
  "field.canvas.text": "Testo",
  "field.label.checkbox": "Casella",
  "field.label.date": "Data",
  "field.label.dropdown": "Scegli un'opzione",
  "field.label.fallback": "Campo",
  "field.label.initials": "Inserisci qui le iniziali",
  "field.label.name": "Nome",
  "field.label.number": "Inserisci un numero",
  "field.label.radio": "Opzione",
  "field.label.signature": "Firma qui",
  "field.label.text": "Inserisci il testo",
  "field.noun.initials": "iniziali",
  "field.noun.signature": "firma",
  "field.summary.checkbox": "Casella",
  "field.summary.date": "Data",
  "field.summary.dropdown": "Elenco a discesa",
  "field.summary.fallback": "Campo",
  "field.summary.initials": "Iniziali",
  "field.summary.name": "Nome",
  "field.summary.number": "Numero",
  "field.summary.radio": "Scelta",
  "field.summary.signature": "Firma",
  "field.summary.text": "Campo di testo",
  "consentDialog.agree": "Accetta e continua",
  "consentDialog.checkboxAria":
    "Accetto l'uso di documenti e firme elettronici",
  "consentDialog.description":
    "{sender} ti ha inviato “{title}” da firmare elettronicamente.",
  "consentDialog.saveError":
    "Al momento non è stato possibile salvare il tuo consenso.",
  "consentDialog.title": "Prima di firmare",
  "declineDialog.cancel": "Annulla",
  "declineDialog.declineToSign": "Rifiuta di firmare",
  "declineDialog.declining": "Invio in corso...",
  "declineDialog.description":
    "Il mittente ({sender}) saprà che hai rifiutato. Non potrai tornare indietro.",
  "declineDialog.reason": "Motivo (facoltativo)",
  "declineDialog.reasonPlaceholder":
    "Vorrei prima discutere alcune condizioni...",
  "declineDialog.title": "Rifiutare di firmare?",
  "disclosure.contactAt": "{sender} all'indirizzo {contact}",
  "disclosure.consent":
    "Ho letto l'informativa riportata sopra, posso aprire e salvare file PDF su questo dispositivo e accetto l'uso di documenti e firme elettronici per questo documento.",
  "done.closeTab": "Puoi chiudere questa scheda.",
  "download.expired.title": "Questo link di download è scaduto",
  "download.expired.description":
    "I link di download valgono per un periodo limitato. Puoi fartene inviare di nuovi all'indirizzo email a cui è stato inviato questo documento.",
  "download.renew.error": "Al momento non è possibile inviare nuovi link.",
  "download.renew.sent": "I nuovi link sono in arrivo a {email}.",
  "download.renew.sending": "Invio in corso...",
  "download.renew.button": "Inviami nuovi link via email",
  "state.embedExpired":
    "Chiedi un nuovo link di firma all'app che stai usando.",
  "done.emailComing":
    "Riceverai un'email con il documento firmato quando tutti avranno firmato.",
  "done.fallbackTitle": "questo documento",
  "done.recorded": "La tua firma per “{title}” è stata registrata.",
  "done.title": "Hai finito.",
  "email.code.line": "Il tuo codice per aprire “{title}” su {product} è:",
  "email.code.subject": "Il tuo codice per “{title}”",
  "email.code.valid":
    "Vale per {minutes} minuti. Se non hai appena aperto un link di firma, ignora questa email.",
  "email.completion.attached":
    "In allegato trovi il documento completato e il suo certificato. Conservali: sono la tua copia dell'accordo.",
  "email.completion.copyLine": "{sender} ha chiesto di inviartene una copia.",
  "email.completion.fromSender":
    "“{title}”, inviato da {sender}, è stato firmato da tutti su {product}.",
  "email.completion.linksHeading":
    "Link di download (validi per {days} giorni; da un link scaduto puoi richiederne uno nuovo):",
  "email.completion.linksNote":
    "I link di download valgono per {days} giorni. Da un link scaduto puoi richiederne uno nuovo.",
  "email.completion.ready":
    "Il documento completato e il suo certificato sono pronti.",
  "email.completion.subject": "“{title}” è stato firmato da tutti",
  "email.cta": "Esamina e firma il documento",
  "email.deadlineLine": "Scadenza della richiesta: {date}.",
  "email.downloadCertificate": "Scarica il certificato",
  "email.downloadRedactedCertificate":
    "Scarica il certificato con dati oscurati",
  "email.downloadSigned": "Scarica il PDF firmato",
  "email.footer.contact": "Contatti",
  "email.footer.privacyNotice": "Informativa per i firmatari",
  "email.footer.privacyPolicy": "Informativa sulla privacy",
  "email.footer.questions": "Domande? Scrivi a {address}.",
  "email.footer.sentByOrg": "Inviato da {organization} tramite {product}.",
  "email.footer.sentByProduct": "Inviato tramite {product}.",
  "email.footer.terms": "Termini di servizio",
  "email.greeting": "Ciao {name},",
  "email.invitation.sent":
    "{sender} ti ha inviato “{title}” tramite {product}.",
  "email.invitation.subject": "{sender} ti chiede di firmare “{title}”",
  "email.newestLink":
    "Se ricevi un invito o un promemoria con un link più recente, usa quello.",
  "approval.part11Account":
    "Per approvare ti verranno chiesti l'indirizzo email e la password del tuo account {product}.",
  "email.part11Account":
    "Per firmare ti verranno chiesti l'indirizzo email e la password del tuo account {product}.",
  "email.sharedAddressLine":
    "Questo link è riservato a {name}. Chi condivide questo indirizzo email riceve un proprio link.",
  "email.subjectForSigner": "Per {name}: {subject}",
  "email.noAccount": "Non ti serve un account {product} per firmare.",
  "email.reminder.auto.intro":
    "{sender} aspetta ancora la tua firma per “{title}”, inviato tramite {product}.",
  "email.reminder.auto.subject":
    "Promemoria: {sender} aspetta la tua firma per “{title}”",
  "email.reminder.manual.intro":
    "{sender} ti ricorda di firmare “{title}” tramite {product}.",
  "email.reminder.manual.subject": "{sender} ti ricorda di firmare “{title}”",
  "email.renewal.keep":
    "Scarica e conserva i file: sono la tua copia del documento.",
  "email.renewal.line":
    "Ecco i nuovi link di download per “{title}” su {product}. Valgono per {days} giorni.",
  "email.renewal.subject": "Nuovi link di download per “{title}”",
  "email.text.certificateLabel": "Certificato",
  "email.text.redactedCertificateLabel": "Certificato con dati oscurati",
  "email.text.signedPdfLabel": "PDF firmato",
  "email.voided.body": "{sender} ha annullato “{title}” su {product}.",
  "email.voided.note":
    "La procedura di firma è stata annullata. Non devi fare altro.",
  "email.voided.subject": "{sender} ha annullato “{title}”",
  "finishDialog.advanced":
    "Questo documento richiede una firma elettronica avanzata, fatta con un certificato a tuo nome.",
  "finishDialog.back": "Indietro",
  "finishDialog.confirmMeaning":
    "Confermo questo significato. Il mio nome, la data e l'ora e questo significato verranno stampati insieme alla mia firma.",
  "finishDialog.confirmMeaningAria": "Confermo il significato della mia firma",
  "finishDialog.continueToProvider": "Continua su {provider}",
  "finishDialog.description": "Stai firmando “{title}”, inviato da {sender}.",
  "finishDialog.emailAddress": "Indirizzo email",
  "finishDialog.enterCredentials":
    "Inserisci l'indirizzo email e la password del tuo account per firmare.",
  "finishDialog.finishing": "Invio in corso...",
  "finishDialog.finishSigning": "Termina la firma",
  "finishDialog.meaningOfSignature": "Significato della tua firma",
  "finishDialog.password": "Password",
  "finishDialog.plainConfirm":
    "Premendo Termina la firma, confermi di voler dare alla tua firma elettronica valore vincolante per questo documento.",
  "finishDialog.preparing": "Preparazione in corso...",
  "finishDialog.providerSteps":
    "Ora {provider} ti chiederà di confermare la tua identità e di approvare la firma. Al termine tornerai qui. Continuando, confermi di voler dare alla tua firma valore vincolante per questo documento.",
  "finishDialog.qualified":
    "Questo documento richiede una firma elettronica qualificata, fatta con un certificato a tuo nome.",
  "finishDialog.title": "Terminare la firma?",
  "footer.eSignatures": "Firme elettroniche",
  "footer.eSignaturesLong": "A cosa serve",
  "footer.poweredBy": "Realizzato con {name}",
  "footer.privacy": "Privacy",
  "footer.privacyLong": "Informativa sulla privacy",
  "footer.privacyNotice": "Informativa per i firmatari",
  "footer.terms": "Termini",
  "footer.termsLong": "Termini di servizio",
  "live.allComplete": "Tutti i campi obbligatori sono compilati",
  "live.assignedFields": "Campi assegnati a te",
  "live.canvasClearedMany": "Area di disegno cancellata {count} volte",
  "live.canvasClearedOne": "Area di disegno cancellata una volta",
  "live.answerTooLong":
    "Questa risposta è troppo lunga per il suo riquadro nel documento. Accorciala a non più di {max} caratteri.",
  "live.tickTheBox": "Seleziona la casella",
  "consentDialog.disclosureRegion":
    "Informativa su documenti e firme elettronici",
  "field.summary.checkboxes": "Caselle",
  "live.groupProgress": {
    one: "{rule} · {count} selezionata",
    other: "{rule} · {count} selezionate",
  },
  "live.noFieldsOnPage": "Nessun campo in questa pagina",
  "modal.rememberSignature": "Salva questa firma nel mio account",
  "modal.savedAlt": "La tua firma salvata",
  "modal.savedNote":
    "Conservata dalla tua ultima firma con questo indirizzo email.",
  "modal.savedTab": "Salvata",
  "modal.uploadChoose": "Scegli un'immagine della firma",
  "modal.uploadHint":
    "Una foto o una scansione della tua firma, con inchiostro scuro su carta chiara",
  "modal.uploadReadError":
    "Non riusciamo a leggere questa immagine. Scegli un altro file.",
  "modal.uploadTab": "Carica",
  "modal.uploadedAlt": "Firma caricata",
  "selection.all": "Seleziona tutte le caselle",
  "selection.atLeast": {
    one: "Seleziona almeno {count} casella",
    other: "Seleziona almeno {count} caselle",
  },
  "selection.atMost": {
    one: "Seleziona al massimo {count} casella",
    other: "Seleziona al massimo {count} caselle",
  },
  "selection.exactly": {
    one: "Seleziona esattamente {count} casella",
    other: "Seleziona esattamente {count} caselle",
  },
  "selection.problem": "{rule} in ogni gruppo di caselle.",
  "live.checked": "Selezionata",
  "live.chooseOne": "Scegli un'opzione",
  "live.currentSigner": "Firmatario attuale",
  "live.currentSignerView": "Vista del firmatario attuale",
  "live.defaultDeclineError":
    "Al momento non è stato possibile registrare il tuo rifiuto. Ricarica la pagina o chiedi al mittente un nuovo link di firma.",
  "live.defaultSubmitError":
    "Al momento non è stato possibile completare la firma. Ricarica la pagina o chiedi al mittente un nuovo link di firma.",
  "live.decline": "Rifiuta",
  "live.declineConfirm.description":
    "Il tuo rifiuto è stato registrato. Non devi fare altro e questo link non apre più il documento.",
  "live.declineConfirm.title": "Hai rifiutato di firmare",
  "live.documentPage": "Pagina del documento",
  "live.downloadPdf": "Scarica il PDF",
  "live.enterANumber": "Inserisci un numero",
  "live.enterText": "Inserisci il testo",
  "live.fieldOnPage": "{label} · Pagina {page}",
  "live.finish": "Termina",
  "live.fromSender": "Da {sender}",
  "live.lockedFieldsNote":
    "I valori dei firmatari precedenti restano visibili ma bloccati. Puoi modificare solo i campi assegnati a te.",
  "live.lockedValues": "Valori bloccati visibili",
  "live.manyRemaining": "{count} campi obbligatori da compilare",
  "live.noAnswer": "Nessuna risposta",
  "live.noFieldsBody":
    "Scorri le pagine per controllare i campi assegnati a te e quelli già compilati dai firmatari precedenti.",
  "live.noFieldsTitle": "Nessun campo da compilare in questa pagina",
  "live.notANumber": "Non è un numero",
  "live.numberWarning":
    "Un campo numerico evidenziato in rosso non contiene un numero. {message}",
  "live.oneRemaining": "{count} campo obbligatorio da compilare",
  "live.optional": "Facoltativo",
  "live.pageOf": "Pagina {page} di {count}",
  "live.previousPage": "Pagina precedente",
  "live.nextPage": "Pagina successiva",
  "live.readyToFinish": "Puoi terminare",
  "live.tapToSign": "Tocca per firmare",
  "live.tooManyBoxes":
    "In un gruppo evidenziato in rosso ci sono troppe caselle selezionate. {rule}",
  "live.numberBoxFull":
    "Un campo numerico a pagina {page} è pieno: accorcia la risposta a non più di {max} caratteri, così entra per intero nel documento.",
  "live.textBoxFull":
    "Un campo di testo a pagina {page} è pieno: accorcia la risposta a non più di {max} caratteri, così entra per intero nel documento.",
  "live.toolbar.manyRemaining": {
    one: "{count} obbligatorio da compilare",
    other: "{count} obbligatori da compilare",
  },
  "live.unchecked": "Non selezionata",
  "meaning.approval.label": "Approvazione",
  "meaning.approval.statement": "Approvo questo documento.",
  "meaning.authorship.label": "Redazione",
  "meaning.authorship.statement": "Ho redatto questo documento.",
  "meaning.responsibility.label": "Responsabilità",
  "meaning.responsibility.statement":
    "Mi assumo la responsabilità di questo documento.",
  "meaning.review.label": "Revisione",
  "meaning.review.statement": "Ho esaminato questo documento.",
  "modal.addInitials": "Aggiungi le tue iniziali",
  "modal.addSignature": "Aggiungi la tua firma",
  "modal.applyInitials": "Applica le iniziali",
  "modal.applySignature": "Applica la firma",
  "modal.canvasAria": "Area per disegnare la firma",
  "modal.cancel": "Annulla",
  "modal.clear": "Cancella",
  "modal.completedAlt": "{fieldType} di {signer}",
  "modal.description":
    "Firmando, accetti che questa firma elettronica abbia lo stesso valore legale della tua firma autografa.",
  "modal.drawnInitials": "Iniziali disegnate",
  "modal.drawnSignature": "Firma disegnata",
  "modal.drawPrompt": "Disegna con il mouse o con il dito",
  "modal.drawTab": "Disegna",
  "modal.initialsPreviewAlt": "Anteprima delle iniziali",
  "modal.rendered": "Visualizzata in stile firma",
  "modal.signaturePreviewAlt": "Anteprima della firma",
  "modal.typeInitials": "Digita le iniziali",
  "modal.typeInitialsPlaceholder": "Digita le tue iniziali",
  "modal.typeSignature": "Digita la firma",
  "modal.typeSignaturePlaceholder": "Digita la tua firma",
  "modal.typeTab": "Digita",
  "pills.complete": "Compilato",
  "pills.fixThis": "Da correggere",
  "pills.required": "Obbligatorio",
  "privacy.basis.body":
    "Per permetterti di esaminare e firmare il documento, consegnarne le copie e conservare la prova di chi ha firmato cosa e quando. La base giuridica è l'esecuzione di misure precontrattuali o di un contratto di cui sei parte (articolo 6, paragrafo 1, lettera b, del GDPR), il legittimo interesse dell'organizzazione a poter dimostrare l'accordo (articolo 6, paragrafo 1, lettera f) e gli eventuali obblighi di legge di conservazione dei documenti (articolo 6, paragrafo 1, lettera c).",
  "privacy.basis.heading": "Perché e su quale base giuridica",
  "privacy.collected.emails":
    "La registrazione delle email che ti sono state inviate sul documento.",
  "privacy.collected.entries":
    "Ciò che inserisci: la tua firma o le tue iniziali (digitate o disegnate), date, testi e caselle, oppure il motivo del rifiuto.",
  "privacy.collected.evidence":
    "Le prove della firma: quando hai aperto il documento, dato il consenso e firmato, il tuo indirizzo IP, la descrizione che il tuo browser fornisce di sé e le verifiche che hai superato (ad esempio un codice ricevuto via email).",
  "privacy.collected.heading": "Quali dati vengono raccolti",
  "privacy.collected.name":
    "Il tuo nome e il tuo indirizzo email, forniti dal mittente.",
  "privacy.description":
    "Come vengono usati i tuoi dati quando firmi un documento qui.",
  "privacy.fallbackOrganization": "L'organizzazione che gestisce questo sito",
  "privacy.intro":
    "{organization} usa questo sito per inviare documenti da firmare elettronicamente. Questa informativa spiega quali dati vengono raccolti quando firmi, perché e che cosa puoi fare al riguardo.",
  "privacy.recipients.vercelBlob":
    "Le altre persone coinvolte nel documento vedono il tuo nome, la tua email e la tua firma. I servizi che fanno funzionare questo sito trattano questi dati per {organization}: il fornitore di hosting (Vercel), il fornitore del database (ad esempio Neon), l'archiviazione dei file (Vercel Blob) e il fornitore di posta elettronica (Resend). Alcuni hanno sede negli Stati Uniti; se i dati escono dallo Spazio economico europeo, sono protetti dall'EU-US Data Privacy Framework o da clausole contrattuali tipo.",
  "privacy.recipients.vercelStorage":
    "Le altre persone coinvolte nel documento vedono il tuo nome, la tua email e la tua firma. I servizi che fanno funzionare questo sito trattano questi dati per {organization}: il fornitore di hosting (Vercel), il fornitore del database (ad esempio Neon), l'archiviazione dei file configurata per il sito e il fornitore di posta elettronica (Resend). Alcuni hanno sede negli Stati Uniti; se i dati escono dallo Spazio economico europeo, sono protetti dall'EU-US Data Privacy Framework o da clausole contrattuali tipo.",
  "privacy.recipients.selfHostedBlob":
    "Le altre persone coinvolte nel documento vedono il tuo nome, la tua email e la tua firma. {organization} ospita questo sito insieme al suo database. Gli eventuali fornitori di hosting o di database che utilizza, l'archiviazione dei file (Vercel Blob) e il fornitore di posta elettronica (Resend) trattano i tuoi dati per suo conto. Alcuni hanno sede negli Stati Uniti; se i dati escono dallo Spazio economico europeo, sono protetti dall'EU-US Data Privacy Framework o da clausole contrattuali tipo.",
  "privacy.recipients.selfHostedLocal":
    "Le altre persone coinvolte nel documento vedono il tuo nome, la tua email e la tua firma. {organization} ospita questo sito e conserva i documenti nel proprio spazio di archiviazione, insieme al database. Gli eventuali fornitori di hosting o di database che utilizza e il fornitore di posta elettronica (Resend), quando vengono inviate email, trattano i tuoi dati per suo conto. Se uno di questi servizi ha sede negli Stati Uniti e i dati escono dallo Spazio economico europeo, sono protetti dall'EU-US Data Privacy Framework o da clausole contrattuali tipo.",
  "privacy.recipients.heading": "Chi altro tratta i dati",
  "privacy.responsible.body":
    "{organization} è il titolare del trattamento dei tuoi dati.",
  "privacy.responsible.contactLead": "Puoi scrivere a",
  "privacy.responsible.contactTail": ".",
  "privacy.responsible.heading": "Chi è responsabile",
  "privacy.responsible.noContact":
    "Puoi contattare il titolare tramite la persona che ti ha inviato il documento.",
  "privacy.retention.days":
    "I documenti conclusi e i relativi registri delle attività vengono eliminati {days} giorni dopo la conclusione.",
  "privacy.retention.drafts":
    "Le bozze non inviate vengono eliminate dopo {days} giorni senza modifiche.",
  "privacy.retention.heading": "Per quanto tempo vengono conservati",
  "privacy.retention.untilDeleted":
    "I documenti conclusi e i relativi registri delle attività vengono conservati finché l'organizzazione non li elimina, perché sono la prova di un accordo e molti devono essere conservati per anni per legge.",
  "privacy.rights.body":
    "Puoi chiedere a {organization} una copia dei tuoi dati, la loro rettifica, la limitazione del trattamento o la cancellazione, oppure opporti al loro uso. Un documento firmato può essere conservato nonostante una richiesta di cancellazione finché serve come prova o per legge (articolo 17, paragrafo 3, del GDPR). Puoi anche presentare un reclamo all'autorità per la protezione dei dati del luogo in cui vivi o lavori.",
  "privacy.rights.heading": "I tuoi diritti",
  "privacy.title": "Informativa sulla privacy per i firmatari",
  "providerProblem.cancelled":
    "Non hai completato la firma su {provider}. Non è stato firmato nulla, quindi puoi riprovare.",
  "providerProblem.expired":
    "La tua sessione di firma precedente è terminata prima di essere completata. Non è stato firmato nulla, quindi puoi riprovare.",
  "providerProblem.failed":
    "{provider} non è riuscito a completare la tua firma. Non è stato firmato nulla. Riprova o chiedi aiuto al mittente.",
  "providerProblem.name":
    "Il certificato con cui hai firmato su {provider} non è intestato al nome a cui è stato inviato questo documento. Non è stato firmato nulla. Se il tuo nome è stato scritto male, chiedi al mittente di correggerlo con il nome che compare sul tuo certificato. Può modificarlo su questo documento e riceverai un nuovo link di firma.",
  "state.alreadySigned.description":
    "Hai già firmato o approvato questo documento. Non devi fare altro.",
  "state.alreadySigned.title": "Hai già finito",
  "state.declined.description":
    "Un firmatario ha rifiutato questo documento o un approvatore lo ha respinto. Non devi fare altro.",
  "state.declined.title": "Questo documento è stato rifiutato",
  "state.error.description":
    "Al momento non è stato possibile caricare questo documento. Ricarica la pagina o chiedi al mittente un nuovo link di firma.",
  "state.error.title": "Qualcosa è andato storto. Riprova.",
  "state.expired.description": "Chiedi al mittente un nuovo link di firma.",
  "state.expired.title": "Questo link è scaduto",
  "state.voided.description":
    "Il mittente ha annullato questo documento. Non devi fare altro.",
  "state.voided.title": "Questo documento è stato annullato",
  "verify.accessCodeHelper":
    "Il mittente ti ha dato questo codice a parte, ad esempio per telefono.",
  "verify.accessCodeLabel": "Codice di accesso",
  "verify.accountHelper":
    "Questo documento si firma con il tuo account su questo sito. Inserisci la password che usi per accedere.",
  "verify.accountLabel": "Password",
  "verify.checkError": "Al momento non è stato possibile verificare il codice.",
  "verify.tooMany":
    "Troppi tentativi. Aspetta prima di riprovare o chiedi aiuto al mittente.",
  "verify.unavailable":
    "Questo link di firma non è più disponibile. Chiedi al mittente un nuovo link.",
  "verify.accountError":
    "Non è stato possibile confermare la tua identità. Controlla l'email e la password o contatta il mittente.",
  "verify.cooldown":
    "Meno di un minuto fa è già stato inviato un codice a {email}, quindi non è partita una nuova email. Usa quel codice o richiedine uno nuovo al termine del conto alla rovescia sul pulsante.",
  "verify.resendReady":
    "È stato inviato un codice a {email}. Se non è arrivato, ora puoi richiederne uno nuovo.",
  "verify.resendWait": "Invia un nuovo codice tra {seconds} s",
  "verify.codeSent": "È stato inviato un codice a {email}.",
  "verify.continue": "Continua",
  "verify.emailAddress": "Indirizzo email",
  "verify.emailCodeHelper":
    "Inviamo un codice di 6 cifre all'indirizzo email a cui è stato inviato questo documento.",
  "verify.emailCodeLabel": "Codice ricevuto via email",
  "verify.emailHelper":
    "L'indirizzo a cui è stato inviato questo documento ({email}).",
  "verify.emailMeCode": "Inviami un codice via email",
  "verify.intro":
    "{sender} ha chiesto una verifica prima che tu apra “{title}”.",
  "verify.sendError": "Al momento non è stato possibile inviare il codice.",
  "verify.sendNewCode": "Invia un nuovo codice",
  "verify.step": "Passaggio {step} di {total}.",
  "verify.title": "Conferma la tua identità",
  "fieldEditor.done": "Fatto",
  "pdf.failed": "Non riusciamo a mostrare questa pagina.",
  "pdf.failedHint": "Ricarica la pagina o riprova fra poco.",
  "pdf.loading": "Carichiamo la pagina…",
  "pdf.loadingHint": "Un attimo: prepariamo il documento.",
  "zoom.in": "Ingrandisci",
  "zoom.out": "Riduci",
  "error.answerTooLong":
    "Una risposta a pagina {page} è troppo lunga per il suo riquadro nel documento. Accorciala a non più di {max} caratteri, o chiedi al mittente un riquadro più grande.",
  "error.providerStart":
    "{provider} non è riuscito ad avviare la firma. Riprova fra poco.",
  "error.signedAtSameMoment":
    "Altri firmatari stavano firmando nello stesso momento. Riprova.",
  "error.tooManyRequests":
    "Troppi tentativi in poco tempo. Aspetta qualche minuto e riprova.",
  "pdf.pageLabel": "Pagina {page} del documento",
  "zoom.fit": "Adatta",
};
