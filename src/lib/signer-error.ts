import {
  dictionaries,
  en,
  type Message,
  type SignerLocale,
  type SignerMessageKey,
  t,
} from "./i18n.ts";

// What the server can send a signer as an error, already in their language.
const errorKeys = (Object.keys(en) as SignerMessageKey[]).filter(
  (key) => key.startsWith("error.") || key === "selection.problem",
);

/** Whether the text is this message, with anything in its placeholders. */
function isMessage(text: string, message: Message): boolean {
  const forms =
    typeof message === "string" ? [message] : Object.values(message);

  return forms.some((form) => {
    const pattern = form
      .split(/\{\w+\}/)
      .map((part) => part.replace(/[\\^$.*+?()[\]{}|]/g, "\\$&"))
      .join(".+");

    return new RegExp(`^${pattern}$`, "s").test(text);
  });
}

/**
 * A server error as the signer should read it. Text already in their language
 * is kept, as it says what to correct, and known English text is translated.
 * Anything else becomes the page's own message.
 */
export function signerErrorText(
  locale: SignerLocale,
  serverMessage: string | undefined,
  fallback: SignerMessageKey,
): string {
  if (serverMessage === undefined) {
    return t(locale, fallback);
  }

  if (
    locale === "en" ||
    errorKeys.some((key) => {
      const message = dictionaries[locale][key];
      return message !== undefined && isMessage(serverMessage, message);
    })
  ) {
    return serverMessage;
  }

  return t(
    locale,
    errorKeys.find((key) => en[key] === serverMessage) ?? fallback,
  );
}
