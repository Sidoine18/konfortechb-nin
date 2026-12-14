import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Loader2, CheckCircle2 } from "lucide-react";
import {
  deliverCorporateForm,
  FORM_ERROR_MESSAGE,
  FORM_SUCCESS_MESSAGE,
  FORM_SUCCESS_TITLE,
  WEB3FORMS_ACCESS_KEY,
  WEB3FORMS_ENDPOINT,
} from "@/lib/web3forms";
import { SITE, whatsappLink } from "@/lib/site";
import { Button } from "@/components/ui/button";
export type FieldSpec = {
  name: string;
  label: string;
  type?: "text" | "email" | "tel" | "textarea" | "select" | "date";
  required?: boolean;
  options?: string[];
  hint?: string;
  half?: boolean;
  autoComplete?: string;
  placeholder?: string;
};
export function Web3Form({
  fields,
  subject,
  submitLabel = "Envoyer",
  consentLabel,
  hiddenFields,
}: {
  fields: FieldSpec[];
  subject: string;
  submitLabel?: string;
  consentLabel?: string;
  hiddenFields?: Record<string, string>;
}) {
  // Verrou synchrone : empêche toute double soumission (double clic, touche Entrée répétée…)
  // avant même que React n'ait eu le temps de désactiver le bouton.
  const sending = useRef(false);
  const successRef = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");
  const [invalid, setInvalid] = useState("");

  useEffect(() => {
    if (state === "success") {
      successRef.current?.focus();
      successRef.current?.scrollIntoView({ block: "center", behavior: "smooth" });
    }
  }, [state]);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (sending.current) return;
    const form = e.currentTarget;
    setInvalid("");
    if (!form.reportValidity()) {
      // Retour visible dans tous les cas : jamais de clic « sans effet ».
      setInvalid("Veuillez remplir tous les champs obligatoires (*) avec des informations valides, puis cocher la case de consentement.");
      return;
    }
    const data = Object.fromEntries(
      Array.from(new FormData(form).entries()).filter(([, v]) => typeof v === "string"),
    ) as Record<string, string>;
    // Champ piège anti-spam (case à cocher invisible, méthode officielle Web3Forms) :
    // une case ne peut pas être remplie par la saisie automatique du navigateur,
    // contrairement à un champ texte qui bloquait l'envoi des visiteurs sans aucun message.
    if (data["botcheck"]) return;
    sending.current = true;
    setState("loading");
    setMessage("");
    try {
      const r = await deliverCorporateForm(subject, data);
      if (r.ok) {
        setMessage(r.message);
        setState("success");
      } else {
        // Les champs restent saisis : le formulaire n'est pas réinitialisé en cas d'échec.
        setMessage(r.message);
        setState("error");
      }
    } catch {
      setMessage(FORM_ERROR_MESSAGE);
      setState("error");
    } finally {
      sending.current = false;
    }
  }

  if (state === "success")
    return (
      <div role="status" aria-live="polite" tabIndex={-1} ref={successRef} className="form-success">
        <CheckCircle2 aria-hidden size={40} />
        <h2 className="text-2xl font-bold">{FORM_SUCCESS_TITLE}</h2>
        <p className="mt-3 text-muted-foreground">{message || FORM_SUCCESS_MESSAGE}</p>
      </div>
    );

  return (
    <form
      onSubmit={onSubmit}
      method="post"
      action={WEB3FORMS_ENDPOINT}
      className="contact-form"
      aria-busy={state === "loading"}
    >
      {/* Secours si JavaScript n'est pas actif : le formulaire part directement chez Web3Forms. */}
      <input type="hidden" name="access_key" value={WEB3FORMS_ACCESS_KEY} />
      <input type="hidden" name="subject" value={subject} />
      <input type="hidden" name="from_name" value="Site KONFORTECH BÉNIN" />
      <div className="sr-only" aria-hidden>
        <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" />
      </div>
      {Object.entries(hiddenFields ?? {}).map(([k, v]) => (
        <input type="hidden" key={k} name={k} value={v} />
      ))}
      <div className="form-grid">
        {fields.map((f) => (
          <div key={f.name} className={f.half ? "form-field" : "form-field form-field-wide"}>
            <label htmlFor={`f-${f.name}`}>
              {f.label}
              {f.required && <span> *</span>}
            </label>
            {f.type === "textarea" ? (
              <textarea
                id={`f-${f.name}`}
                name={f.name}
                required={f.required}
                placeholder={f.placeholder}
                rows={5}
                maxLength={5000}
              />
            ) : f.type === "select" ? (
              <select id={`f-${f.name}`} name={f.name} required={f.required} defaultValue="">
                <option value="">Choisir…</option>
                {f.options?.map((o) => (
                  <option key={o}>{o}</option>
                ))}
              </select>
            ) : (
              <input
                id={`f-${f.name}`}
                name={f.name}
                type={f.type ?? "text"}
                required={f.required}
                placeholder={f.placeholder}
                autoComplete={f.autoComplete}
                maxLength={500}
              />
            )}{" "}
            {f.hint && <small>{f.hint}</small>}
          </div>
        ))}
      </div>
      <label className="form-consent">
        <input type="checkbox" name="consentement" required />
        {consentLabel ?? "J’accepte que KONFORTECH BÉNIN me contacte au sujet de ma demande."}
      </label>
      {invalid && (
        <p role="alert" className="form-error">
          {invalid}
        </p>
      )}
      {state === "error" && (
        <div role="alert" className="form-error">
          <p>{message}</p>
          <p className="mt-2">
            <a className="underline" href={`tel:${SITE.phoneE164}`}>
              {SITE.phoneDisplay}
            </a>
            {" · "}
            <a className="underline" href={whatsappLink()} target="_blank" rel="noopener noreferrer">
              WhatsApp
            </a>
          </p>
        </div>
      )}
      <Button size="lg" type="submit" disabled={state === "loading"} aria-disabled={state === "loading"}>
        {state === "loading" ? (
          <>
            <Loader2 className="animate-spin" />
            Envoi en cours…
          </>
        ) : (
          <>
            {submitLabel}
            <ArrowUpRight />
          </>
        )}
      </Button>
    </form>
  );
}
