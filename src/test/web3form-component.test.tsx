import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { Web3Form } from "@/components/forms/Web3Form";
import { FORM_ERROR_MESSAGE, FORM_SUCCESS_MESSAGE } from "@/lib/web3forms";

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

function setup() {
  const view = render(
    <Web3Form
      subject="Test"
      submitLabel="Envoyer le message"
      fields={[
        { name: "nom", label: "Nom complet", required: true },
        { name: "email", label: "Email", type: "email", required: true },
      ]}
    />,
  );
  const form = view.container.querySelector("form") as HTMLFormElement;
  const fill = (nom: string, email: string, consent = true) => {
    fireEvent.change(screen.getByLabelText(/Nom complet/), { target: { value: nom } });
    fireEvent.change(screen.getByLabelText(/Email/), { target: { value: email } });
    const box = screen.getByRole("checkbox") as HTMLInputElement;
    if (box.checked !== consent) fireEvent.click(box);
  };
  return { form, fill };
}

describe("Formulaire Web3Form", () => {
  it("n'envoie rien quand le formulaire est vide", () => {
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);
    const { form } = setup();
    fireEvent.submit(form);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("n'envoie rien avec un e-mail invalide", () => {
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);
    const { form, fill } = setup();
    fill("Awa", "pas-un-email");
    fireEvent.submit(form);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("affiche le chargement, bloque le double envoi, puis confirme le succès", async () => {
    let resolve: (r: Response) => void = () => {};
    const fetchMock = vi.fn().mockReturnValue(new Promise<Response>((r) => (resolve = r)));
    vi.stubGlobal("fetch", fetchMock);
    const { form, fill } = setup();
    fill("Awa", "awa@example.com");
    fireEvent.submit(form);
    fireEvent.submit(form); // double soumission
    const button = await screen.findByRole("button", { name: /Envoi en cours/ });
    expect(button).toBeDisabled();
    expect(fetchMock).toHaveBeenCalledTimes(1);
    resolve(new Response(JSON.stringify({ success: true }), { status: 200 }));
    expect(await screen.findByText("Demande envoyée !")).toBeInTheDocument();
    expect(screen.getByText(FORM_SUCCESS_MESSAGE)).toBeInTheDocument();
  });

  it("affiche une erreur, conserve la saisie et réactive le bouton après un échec réseau", async () => {
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("Offline")));
    const { form, fill } = setup();
    fill("Awa", "awa@example.com");
    fireEvent.submit(form);
    expect(await screen.findByText(FORM_ERROR_MESSAGE)).toBeInTheDocument();
    expect(screen.queryByText("Demande envoyée !")).not.toBeInTheDocument();
    expect((screen.getByLabelText(/Nom complet/) as HTMLInputElement).value).toBe("Awa");
    expect((screen.getByLabelText(/Email/) as HTMLInputElement).value).toBe("awa@example.com");
    await waitFor(() => expect(screen.getByRole("button", { name: /Envoyer le message/ })).toBeEnabled());
  });
});
