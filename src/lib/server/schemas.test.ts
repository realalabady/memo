import { describe, expect, it } from "vitest";
import { merchantApplyInput } from "./schemas";

const bank = { accountHolder: "Test Est.", bankName: "SNB", iban: "sa03 8000 0000 6080 1016 7519" };
const base = { storeName: "Test", city: "Khobar", phone: "0511567408", bank, acceptTerms: true };

describe("merchantApplyInput business type", () => {
  it("needs a 10-digit CR number starting with 7", () => {
    expect(merchantApplyInput.safeParse({ ...base, businessType: "cr", crNumber: "7012345678" }).success).toBe(true);
    expect(merchantApplyInput.safeParse({ ...base, businessType: "cr", crNumber: "1012345678" }).success).toBe(false);
    expect(merchantApplyInput.safeParse({ ...base, businessType: "cr", crNumber: "701234567" }).success).toBe(false);
  });

  it("defaults to CR for older clients that send no type", () => {
    expect(merchantApplyInput.safeParse({ ...base, crNumber: "7012345678" }).success).toBe(true);
    expect(merchantApplyInput.safeParse({ ...base, crNumber: "" }).success).toBe(false);
  });

  it("needs an FL- freelance document number (any case, dash optional)", () => {
    expect(merchantApplyInput.safeParse({ ...base, businessType: "freelance", freelanceNumber: "FL-123456789" }).success).toBe(true);
    expect(merchantApplyInput.safeParse({ ...base, businessType: "freelance", freelanceNumber: "fl123456789" }).success).toBe(true);
    expect(merchantApplyInput.safeParse({ ...base, businessType: "freelance", freelanceNumber: "123456789" }).success).toBe(false);
  });

  it("rejects sellers with neither a CR nor a freelance document", () => {
    expect(merchantApplyInput.safeParse({ ...base, businessType: "none" }).success).toBe(false);
    expect(merchantApplyInput.safeParse({ ...base, businessType: "freelance" }).success).toBe(false);
  });
});

describe("merchantApplyInput payout account", () => {
  const ok = { ...base, crNumber: "7012345678" };
  it("requires a Saudi IBAN and normalises it", () => {
    const parsed = merchantApplyInput.safeParse(ok);
    expect(parsed.success && parsed.data.bank.iban).toBe("SA0380000000608010167519");
    expect(merchantApplyInput.safeParse({ ...ok, bank: undefined }).success).toBe(false);
    expect(merchantApplyInput.safeParse({ ...ok, bank: { ...bank, iban: "GB33BUKB20201555555555" } }).success).toBe(false);
    expect(merchantApplyInput.safeParse({ ...ok, bank: { ...bank, accountHolder: "" } }).success).toBe(false);
  });
});
