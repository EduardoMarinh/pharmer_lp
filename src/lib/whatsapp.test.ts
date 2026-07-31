import { describe, it, expect } from "vitest";
import { buildWhatsAppUrl, buildContactMessage } from "./whatsapp";

describe("buildWhatsAppUrl", () => {
  it("builds wa.me link with encoded text", () => {
    const url = buildWhatsAppUrl("5596991788432", "Olá Pharmer");
    expect(url).toBe(
      "https://wa.me/5596991788432?text=" + encodeURIComponent("Olá Pharmer")
    );
  });
});

describe("buildContactMessage", () => {
  it("includes required fields and optional ones when present", () => {
    const msg = buildContactMessage({
      name: "Ana",
      email: "ana@clinic.com",
      phone: "96991788432",
      company: "Clínica X",
      message: "Preciso de OPMEs",
    });
    expect(msg).toContain("Ana");
    expect(msg).toContain("ana@clinic.com");
    expect(msg).toContain("96991788432");
    expect(msg).toContain("Clínica X");
    expect(msg).toContain("Preciso de OPMEs");
  });

  it("omits empty optional fields", () => {
    const msg = buildContactMessage({
      name: "Ana",
      email: "ana@clinic.com",
      message: "Oi",
    });
    expect(msg).not.toMatch(/Telefone:/);
    expect(msg).not.toMatch(/Empresa:/);
  });
});
