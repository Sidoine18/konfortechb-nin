import { describe, it, expect } from "vitest";
import { events, isPastEvent, filterEvents } from "@/data/events";
import { contactInput } from "@/lib/contact-validation";
import { mebSpeakers, mebProgramme } from "@/data/meb";
const now = new Date("2026-11-24T11:55:00Z");
describe("MEB archive rules", () => {
  it("preserves the four panelists from the official programme", () => {
    expect(mebSpeakers.map((s) => s.name)).toEqual([
      "Keaden Osee BAMIDELE", "Herbert Quévin DEGUENON", "Fritzell GBENOUKPO", "AVADRA Martial",
    ]);
  });
  it("keeps the official chronological programme and published hours", () => {
    expect(mebProgramme).toHaveLength(9);
    expect(mebProgramme[0]?.horaire).toBe("09h00");
    expect(mebProgramme[8]?.horaire).toBe("14h00");
    expect(events[0]?.programme).toEqual(mebProgramme);
  });
  it("archives the event dated 21 November 2026", () => {
    expect(events[0]?.date).toBe("2026-11-21T09:00:00+01:00");
    expect(isPastEvent("2026-11-21T09:00:00+01:00", now)).toBe(true);
  });
  it("separates organized events from participated events", () => {
    expect(filterEvents("organized", "past", now).map((e) => e.slug)).toContain(
      "business-summit-meb-2026",
    );
    expect(filterEvents("participated", "all", now)).toHaveLength(0);
  });
  it("does not treat archived MEB as upcoming", () => {
    expect(filterEvents("all", "upcoming", now)).toHaveLength(0);
  });
});
describe("Corporate form access rules", () => {
  const valid = {
    subject: "Demande de devis",
    fields: { nom: "Client test", email: "test@example.com", consentement: "on" },
    elapsed: 3000,
  };
  it("requires explicit consent", () => {
    expect(contactInput.safeParse(valid).success).toBe(true);
    expect(
      contactInput.safeParse({ ...valid, fields: { ...valid.fields, consentement: "" } }).success,
    ).toBe(false);
  });
  it("rejects automated submissions", () => {
    expect(
      contactInput.safeParse({ ...valid, fields: { ...valid.fields, botcheck: "robot" } }).success,
    ).toBe(false);
  });
  it("requires at least three seconds before sending", () => {
    expect(contactInput.safeParse({ ...valid, elapsed: 2999 }).success).toBe(false);
    expect(contactInput.safeParse(valid).success).toBe(true);
  });
});
