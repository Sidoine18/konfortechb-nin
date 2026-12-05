import { useEffect, useRef, useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Check, Handshake, HeartHandshake, Layers, Loader2, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import SiteLink from "@/components/site/SiteLink";
import { deliverCorporateForm, FORM_ERROR_MESSAGE } from "@/lib/web3forms";
import { proposalSchema, proposalKinds, proposalLabels, proposalFieldLabels, partnershipTypes, sponsorshipTypes, type Proposal, type ProposalKind } from "@/lib/partnership-validation";

const steps = ["Votre démarche", "Votre structure", "Votre proposition", "Compléments", "Vérification"];
const base: Proposal = { demarche: "partenariat", organisation: "", nom: "", fonction: "", email: "", telephone: "", site: "", pays: "", ville: "", collaboration: "", secteur: "", objectifs: "", proposition: "", contributions: "", periode: "", informations: "", soutien: "", montant: "", ressources: "", projet: "", visibilite: "", documents: "", consentement: false };
type TextKey = Exclude<keyof Proposal, "demarche" | "consentement">;
const structureKeys: TextKey[] = ["organisation", "nom", "fonction", "email", "telephone", "site", "pays", "ville"];
const proposalKeys: TextKey[] = ["collaboration", "secteur", "objectifs", "proposition", "contributions", "periode"];
const sponsorKeys: TextKey[] = ["soutien", "montant", "ressources", "projet", "visibilite"];
const multiLine = ["objectifs", "proposition", "contributions", "ressources", "visibilite", "informations"];

export function PartnershipForm({ kind, onKindChange }: { kind: ProposalKind; onKindChange: (kind: ProposalKind) => void }) {
  const [values, setValues] = useState<Proposal>({ ...base, demarche: kind });
  const [step, setStep] = useState(0);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sending, setSending] = useState(false);
  const [failure, setFailure] = useState("");
  const started = useRef(0);
  const busy = useRef(false);
  const bot = useRef<HTMLInputElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  useEffect(() => { started.current = Date.now(); }, []);
  useEffect(() => { setValues(v => ({ ...v, demarche: kind })); }, [kind]);
  function move(next: number) { setStep(next); setFailure(""); setErrors({}); panel.current?.scrollIntoView({ behavior: "smooth", block: "start" }); }
  function setField(key: TextKey, value: string) { setValues(v => ({ ...v, [key]: value })); setErrors(e => ({ ...e, [key]: "" })); }
  function keysForStep(): string[] {
    if (step === 1) return structureKeys;
    if (step === 2) return proposalKeys;
    if (step === 3) return [...(values.demarche === "partenariat" ? [] : sponsorKeys), "informations", "documents"];
    return [];
  }
  function next() {
    const result = proposalSchema.safeParse(values);
    const keys = keysForStep();
    const issues = result.success ? [] : result.error.issues.filter(i => keys.includes(String(i.path[0])));
    if (issues.length) { setErrors(Object.fromEntries(issues.map(i => [String(i.path[0]), i.message]))); return; }
    move(Math.min(4, step + 1));
  }
  async function send() {
    if (busy.current || bot.current?.value) return;
    const parsed = proposalSchema.safeParse(values);
    if (!parsed.success) { setErrors(Object.fromEntries(parsed.error.issues.map(i => [String(i.path[0]), i.message]))); setFailure("Vérifiez les informations de votre proposition et votre consentement."); return; }
    busy.current = true; setSending(true); setFailure("");
    try {
      const p = parsed.data;
      const fields: Record<string, string> = Object.fromEntries(Object.entries(p).map(([k, v]) => [proposalFieldLabels[k] ?? k, k === "demarche" ? proposalLabels[p.demarche] : typeof v === "boolean" ? "Accepté" : String(v ?? "")]));
      fields["email"] = p.email;
      const result = await deliverCorporateForm(`KONFORTECH — ${proposalLabels[p.demarche]}`, fields);
      if (!result.ok) { setFailure(result.message); return; }
      sessionStorage.setItem("konfortech-proposal-sent", parsed.data.demarche);
      await navigate({ to: "/devenir-partenaire/confirmation" });
    } catch { setFailure(FORM_ERROR_MESSAGE); }
    finally { busy.current = false; setSending(false); }
  }
  function field(key: TextKey) {
    const options = key === "collaboration" ? [...(values.demarche === "sponsoring" ? [] : partnershipTypes), ...(values.demarche === "partenariat" ? [] : sponsorshipTypes)] : key === "soutien" ? sponsorshipTypes : undefined;
    const isRequired = [...structureKeys.filter(k => k !== "site"), "collaboration", "secteur", "objectifs", "proposition", "soutien"].includes(key);
    const common = { id: `proposal-${key}`, name: key, value: values[key], "aria-invalid": Boolean(errors[key]), "aria-describedby": errors[key] ? `error-${key}` : undefined, required: isRequired, onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => setField(key, e.target.value) };
    return <div className={`form-field ${multiLine.includes(key) || key === "documents" || key === "organisation" ? "form-field-wide" : ""}`} key={key}>
      <label htmlFor={common.id}>{proposalFieldLabels[key]}{isRequired && <span> *</span>}</label>
      {options ? <select {...common}><option value="">Choisir…</option>{options.map(o => <option key={o}>{o}</option>)}</select> : multiLine.includes(key) ? <textarea {...common} rows={key === "proposition" ? 5 : 3} maxLength={5000} /> : <input {...common} type={key === "email" ? "email" : key === "telephone" ? "tel" : key === "site" || key === "documents" ? "url" : "text"} maxLength={key === "email" ? 255 : 500} autoComplete={key === "nom" ? "name" : key === "email" ? "email" : key === "telephone" ? "tel" : key === "organisation" ? "organization" : "off"} />}
      {key === "documents" && <small>Présentation, proposition ou dossier de sponsoring : un lien de consultation accessible à notre équipe.</small>}
      {errors[key] && <small className="text-destructive" id={`error-${key}`}>{errors[key]}</small>}
    </div>;
  }
  return <div ref={panel} id="proposition" className="proposal-tool">
    <div className="proposal-progress"><span className="eyebrow">Étape 0{step + 1} / 05</span><ol>{steps.map((s, i) => <li key={s} className={i === step ? "current" : i < step ? "complete" : ""}><span>{i < step ? <Check aria-hidden /> : i + 1}</span><b>{s}</b></li>)}</ol></div>
    <form className="contact-form proposal-form" onSubmit={e => { e.preventDefault(); if (step < 4) next(); else void send(); }}>
      <div className="sr-only" aria-hidden><input ref={bot} name="botcheck" tabIndex={-1} autoComplete="off" /></div>
      <div className="proposal-step" key={step}>
        <span className="eyebrow">{proposalLabels[values.demarche]}</span><h3>{steps[step]}</h3>
        {step === 0 && <div className="proposal-choice-list">{proposalKinds.map((k, i) => {
          const Icon = [Handshake, HeartHandshake, Layers][i] ?? Handshake;
          return <label className={`proposal-choice ${values.demarche === k ? "selected" : ""}`} key={k}><input type="radio" name="demarche" value={k} checked={values.demarche === k} onChange={() => onKindChange(k)} /><Icon aria-hidden /><span><strong>{proposalLabels[k]}</strong><small>{k === "partenariat" ? "Explorer une collaboration entre nos structures." : k === "sponsoring" ? "Soutenir une initiative ou un événement." : "Associer collaboration et soutien à une initiative."}</small></span></label>;
        })}</div>}
        {step === 1 && <div className="form-grid">{structureKeys.map(field)}</div>}
        {step === 2 && <div className="form-grid">{proposalKeys.map(field)}</div>}
        {step === 3 && <div className="form-grid">{values.demarche !== "partenariat" && sponsorKeys.map(field)}{field("informations")}{field("documents")}</div>}
        {step === 4 && <><div className="proposal-review">{[structureKeys, proposalKeys, [...(values.demarche !== "partenariat" ? sponsorKeys : []), "informations", "documents"] as TextKey[]].map((keys, i) => <section key={i}><div className="proposal-review-heading"><h4>{steps[i + 1]}</h4><Button type="button" variant="link" onClick={() => move(i + 1)}>Modifier</Button></div><dl>{keys.filter(k => values[k]).map(k => <div key={k}><dt>{proposalFieldLabels[k]}</dt><dd>{values[k]}</dd></div>)}</dl></section>)}</div><label className="form-consent"><input type="checkbox" name="consentement" checked={values.consentement} onChange={e => setValues(v => ({ ...v, consentement: e.target.checked }))} /> <span>J’accepte la <SiteLink href="/politique-confidentialite" className="text-primary underline">politique de confidentialité</SiteLink> et le traitement des informations transmises pour l’examen de ma proposition.</span></label>{errors["consentement"] && <p className="text-destructive">{errors["consentement"]}</p>}<p className="proposal-disclaimer">La transmission de votre proposition ne vaut pas acceptation d’un partenariat ou d’un sponsoring.</p></>}
      </div>
      {failure && <p role="alert" className="form-error">{failure}</p>}
      <div className="proposal-footer"><Button variant="ghost" type="button" disabled={step === 0 || sending} onClick={() => move(step - 1)}><ArrowLeft /> Précédent</Button>{step < 4 ? <Button type="submit" size="lg">Continuer <ArrowRight /></Button> : <Button type="submit" size="lg" disabled={sending}>{sending ? <Loader2 className="animate-spin" /> : <Send />}{sending ? "Envoi en cours…" : "Envoyer ma proposition"}</Button>}</div>
    </form>
  </div>;
}