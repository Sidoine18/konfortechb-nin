/**
 * Envoi des formulaires via Web3Forms, directement depuis le navigateur.
 *
 * La clé d'accès Web3Forms est PUBLIQUE par conception (documentation Web3Forms) :
 * elle est faite pour figurer dans le code d'un site. Elle ne permet que d'envoyer
 * des messages vers l'adresse e-mail configurée côté Web3Forms (jamais d'en lire).
 *
 * Pour changer de clé sans modifier le code, définissez la variable
 * `VITE_WEB3FORMS_ACCESS_KEY` (fichier `.env.local` ou variables Vercel).
 */
export const WEB3FORMS_ACCESS_KEY: string =
  (import.meta.env["VITE_WEB3FORMS_ACCESS_KEY"] as string | undefined)?.trim() ||
  "050f2bfa-87c8-4bf6-8a04-a11f8e409b87";

export const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";

/** Délai maximal d'attente de la réponse du service (millisecondes). */
export const WEB3FORMS_TIMEOUT_MS = 20_000;

export const FORM_SUCCESS_TITLE = "Demande envoyée !";
export const FORM_SUCCESS_MESSAGE =
  "Merci de nous avoir contactés. Votre demande a été prise en compte et notre équipe KONFORTECH BÉNIN vous répondra dans les meilleurs délais. Si vous ne recevez pas de retour sous 48 heures ouvrées, veuillez nous contacter par téléphone ou WhatsApp.";
export const FORM_ERROR_MESSAGE =
  "Une erreur est survenue lors de l’envoi de votre demande. Vos informations n’ont pas pu être transmises. Veuillez réessayer ou nous contacter directement par téléphone ou WhatsApp.";

export type DeliveryResult = { ok: true; message: string } | { ok: false; message: string };

const RESERVED_FIELDS = ["access_key", "subject", "from_name", "redirect", "to", "botcheck", "ccemail", "replyto"];
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/** Envois en cours, indexés par contenu : un même envoi n'est jamais lancé deux fois en parallèle. */
const inFlight = new Map<string, Promise<DeliveryResult>>();

/**
 * Transmet un formulaire à Web3Forms.
 * Retourne `ok: true` UNIQUEMENT si le service répond HTTP 2xx avec `success: true`.
 * Ne lève jamais d'exception.
 */
export function deliverCorporateForm(subject: string, fields: Record<string, string>): Promise<DeliveryResult> {
  const clean = Object.fromEntries(Object.entries(fields).filter(([k]) => !RESERVED_FIELDS.includes(k)));
  const key = JSON.stringify([subject, clean]);
  const running = inFlight.get(key);
  if (running) return running;
  const promise = send(subject, clean).finally(() => inFlight.delete(key));
  inFlight.set(key, promise);
  return promise;
}

async function send(subject: string, clean: Record<string, string>): Promise<DeliveryResult> {
  const fail: DeliveryResult = { ok: false, message: FORM_ERROR_MESSAGE };
  if (!UUID.test(WEB3FORMS_ACCESS_KEY)) return fail;

  const body = new FormData();
  for (const [name, value] of Object.entries({
    ...clean,
    access_key: WEB3FORMS_ACCESS_KEY,
    subject,
    from_name: "Site KONFORTECH BÉNIN",
  })) {
    body.append(name, value);
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), WEB3FORMS_TIMEOUT_MS);
  try {
    // FormData sans en-tête Content-Type personnalisé : pas de pré-requête CORS (preflight).
    const res = await fetch(WEB3FORMS_ENDPOINT, {
      method: "POST",
      headers: { Accept: "application/json" },
      body,
      signal: controller.signal,
    });
    const result: unknown = await res.json();
    const confirmed =
      res.ok && typeof result === "object" && result !== null && "success" in result && result.success === true;
    return confirmed ? { ok: true, message: FORM_SUCCESS_MESSAGE } : fail;
  } catch {
    // Réseau coupé, délai dépassé, réponse non JSON : jamais considéré comme un succès.
    return fail;
  } finally {
    clearTimeout(timer);
  }
}
