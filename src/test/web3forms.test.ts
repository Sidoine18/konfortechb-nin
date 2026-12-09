import { afterEach, describe, expect, it, vi } from "vitest";
import {
  deliverCorporateForm,
  FORM_ERROR_MESSAGE,
  FORM_SUCCESS_MESSAGE,
  WEB3FORMS_ACCESS_KEY,
  WEB3FORMS_TIMEOUT_MS,
} from "@/lib/web3forms";

afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

const ok = () => new Response(JSON.stringify({ success: true }), { status: 200 });

describe("Livraison Web3Forms depuis le navigateur", () => {
  it("utilise une clé d'accès au format UUID", () => {
    expect(WEB3FORMS_ACCESS_KEY).toMatch(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i);
  });

  it("envoie à Web3Forms sans laisser un champ remplacer les réglages d'envoi", async () => {
    const fetchMock = vi.fn().mockResolvedValue(ok());
    vi.stubGlobal("fetch", fetchMock);
    const result = await deliverCorporateForm("Demande de devis", {
      email: "test@example.com",
      besoin: "Installation",
      access_key: "wrong",
      subject: "wrong",
      redirect: "https://example.com",
      botcheck: "",
    });
    expect(result).toEqual({ ok: true, message: FORM_SUCCESS_MESSAGE });
    expect(fetchMock).toHaveBeenCalledOnce();
    const call = fetchMock.mock.calls[0];
    if (!call) throw new Error("Envoi manquant");
    expect(call[0]).toBe("https://api.web3forms.com/submit");
    const body: unknown = call[1]?.body;
    if (!(body instanceof FormData)) throw new Error("FormData attendu (pas de pré-requête CORS)");
    expect(call[1]?.headers).toEqual({ Accept: "application/json" });
    expect(Object.fromEntries(body.entries())).toEqual({
      email: "test@example.com",
      besoin: "Installation",
      access_key: WEB3FORMS_ACCESS_KEY,
      subject: "Demande de devis",
      from_name: "Site KONFORTECH BÉNIN",
    });
  });

  it("ne confirme pas un envoi refusé (HTTP 400, success:false)", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response(JSON.stringify({ success: false }), { status: 400 })));
    expect(await deliverCorporateForm("Contact", { a: "1" })).toEqual({ ok: false, message: FORM_ERROR_MESSAGE });
  });

  it("ne confirme pas un HTTP 200 sans success:true", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response(JSON.stringify({ message: "?" }), { status: 200 })));
    expect((await deliverCorporateForm("Contact", { a: "2" })).ok).toBe(false);
  });

  it("ne confirme pas une réponse HTTP 200 avec success:false", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response(JSON.stringify({ success: false }), { status: 200 })));
    expect(await deliverCorporateForm("Contact", { a: "success-false" })).toEqual({
      ok: false,
      message: FORM_ERROR_MESSAGE,
    });
  });

  it("retourne une erreur lorsque le délai maximal est dépassé", async () => {
    vi.useFakeTimers();

    const fetchMock = vi.fn(
      (_url: RequestInfo | URL, init?: RequestInit) =>
        new Promise<Response>((_resolve, reject) => {
          init?.signal?.addEventListener(
            "abort",
            () => reject(new DOMException("Aborted", "AbortError")),
            { once: true },
          );
        }),
    );

    vi.stubGlobal("fetch", fetchMock);

    const pending = deliverCorporateForm("Contact", { a: "timeout" });
    await vi.advanceTimersByTimeAsync(WEB3FORMS_TIMEOUT_MS);

    await expect(pending).resolves.toEqual({
      ok: false,
      message: FORM_ERROR_MESSAGE,
    });
    expect(fetchMock).toHaveBeenCalledOnce();
  });

  it("ne confirme pas une réponse qui n'est pas du JSON", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response("<html>502</html>", { status: 502 })));
    expect((await deliverCorporateForm("Contact", { a: "3" })).ok).toBe(false);
  });

  it("retourne une erreur après une panne réseau", async () => {
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("Offline")));
    expect(await deliverCorporateForm("Contact", { a: "4" })).toEqual({ ok: false, message: FORM_ERROR_MESSAGE });
  });

  it("n'envoie qu'une fois deux soumissions identiques simultanées", async () => {
    const fetchMock = vi.fn().mockResolvedValue(ok());
    vi.stubGlobal("fetch", fetchMock);
    const [a, b] = await Promise.all([
      deliverCorporateForm("Contact", { email: "x@y.fr" }),
      deliverCorporateForm("Contact", { email: "x@y.fr" }),
    ]);
    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(a.ok && b.ok).toBe(true);
  });
});
