import { describe, it, expect } from "vitest";
import {
  hashPassword,
  verifyPassword,
  generatePassword,
  generateResetToken,
} from "./auth";

describe("Authentication Utilities", () => {
  describe("Password Hashing", () => {
    it("should hash a password", () => {
      const password = "test123";
      const hash = hashPassword(password);

      expect(hash).toBeDefined();
      expect(hash).toContain(":");
      expect(hash.split(":")).toHaveLength(2);
    });

    it("should verify a correct password", () => {
      const password = "test123";
      const hash = hashPassword(password);

      const isValid = verifyPassword(password, hash);
      expect(isValid).toBe(true);
    });

    it("should reject an incorrect password", () => {
      const password = "test123";
      const wrongPassword = "wrong123";
      const hash = hashPassword(password);

      const isValid = verifyPassword(wrongPassword, hash);
      expect(isValid).toBe(false);
    });

    it("should generate different hashes for the same password", () => {
      const password = "test123";
      const hash1 = hashPassword(password);
      const hash2 = hashPassword(password);

      expect(hash1).not.toBe(hash2);
    });
  });

  describe("Password Generation", () => {
    it("should generate a random password", () => {
      const password = generatePassword();

      expect(password).toBeDefined();
      expect(password.length).toBeGreaterThan(0);
    });

    it("should generate different passwords on each call", () => {
      const password1 = generatePassword();
      const password2 = generatePassword();

      expect(password1).not.toBe(password2);
    });
  });

  describe("Reset Token Generation", () => {
    it("should generate a reset token", () => {
      const token = generateResetToken();

      expect(token).toBeDefined();
      expect(token.length).toBeGreaterThan(0);
    });

    it("should generate different tokens on each call", () => {
      const token1 = generateResetToken();
      const token2 = generateResetToken();

      expect(token1).not.toBe(token2);
    });
  });
});
