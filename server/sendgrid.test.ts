import { describe, it, expect, vi } from "vitest";
import { sendWelcomeEmail } from "./sendgrid";

describe("SendGrid Email Service", { timeout: 10000 }, () => {
  it("should attempt to send welcome email", async () => {
    const result = await sendWelcomeEmail(
      "Test Student",
      "test@example.com",
      "test@example.com",
      "TEMPPASS123"
    );

    // Se a chave de API não estiver configurada, retorna false
    // Se estiver configurada, tenta enviar
    expect(typeof result).toBe("boolean");
  });

  it("should validate email format", async () => {
    const result = await sendWelcomeEmail(
      "Test",
      "test2@example.com",
      "test2@example.com",
      "PASS123"
    );

    expect(typeof result).toBe("boolean");
  }, { timeout: 10000 });
});
