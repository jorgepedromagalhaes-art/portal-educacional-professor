import crypto from "crypto";
import { nanoid } from "nanoid";

/**
 * Hash password using PBKDF2
 */
export function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString("hex");
  const hash = crypto
    .pbkdf2Sync(password, salt, 100000, 64, "sha512")
    .toString("hex");
  return `${salt}:${hash}`;
}

/**
 * Verify password against hash
 */
export function verifyPassword(password: string, hash: string): boolean {
  const [salt, storedHash] = hash.split(":");
  if (!salt || !storedHash) return false;

  const computedHash = crypto
    .pbkdf2Sync(password, salt, 100000, 64, "sha512")
    .toString("hex");

  return computedHash === storedHash;
}

/**
 * Generate random password
 */
export function generatePassword(): string {
  return nanoid(12);
}

/**
 * Generate password reset token
 */
export function generateResetToken(): string {
  return crypto.randomBytes(32).toString("hex");
}

/**
 * Generate welcome email HTML
 */
export function generateWelcomeEmail(
  studentName: string,
  email: string,
  password: string,
  loginUrl: string
): string {
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background: linear-gradient(135deg, #0066cc 0%, #0052a3 100%); color: white; padding: 20px; border-radius: 8px 8px 0 0; }
        .content { background: #f9f9f9; padding: 20px; border-radius: 0 0 8px 8px; }
        .credentials { background: white; padding: 15px; border-left: 4px solid #ffc107; margin: 15px 0; }
        .button { display: inline-block; background: #0066cc; color: white; padding: 12px 30px; text-decoration: none; border-radius: 5px; margin: 15px 0; }
        .footer { text-align: center; color: #666; font-size: 12px; margin-top: 20px; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>Bem-vindo ao Portal Educacional!</h1>
        </div>
        <div class="content">
          <p>Olá <strong>${studentName}</strong>,</p>
          <p>Sua conta foi criada com sucesso! Agora você tem acesso a todos os materiais de estudo.</p>
          
          <div class="credentials">
            <p><strong>Dados de Acesso:</strong></p>
            <p>Email: <strong>${email}</strong></p>
            <p>Senha: <strong>${password}</strong></p>
            <p style="color: #d32f2f; font-size: 12px; margin-top: 10px;">⚠️ Por segurança, altere sua senha no primeiro acesso.</p>
          </div>
          
          <p>
            <a href="${loginUrl}" class="button">Acessar Portal</a>
          </p>
          
          <p>Se tiver dúvidas, entre em contato conosco.</p>
          <p>Bom estudo! 📚</p>
        </div>
        <div class="footer">
          <p>Este é um email automático. Não responda diretamente.</p>
        </div>
      </div>
    </body>
    </html>
  `;
}

/**
 * Generate material notification email HTML
 */
export function generateMaterialNotificationEmail(
  studentName: string,
  materialTitle: string,
  materialDescription: string,
  portalUrl: string
): string {
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background: linear-gradient(135deg, #0066cc 0%, #0052a3 100%); color: white; padding: 20px; border-radius: 8px 8px 0 0; }
        .content { background: #f9f9f9; padding: 20px; border-radius: 0 0 8px 8px; }
        .material-info { background: white; padding: 15px; border-left: 4px solid #ffc107; margin: 15px 0; }
        .button { display: inline-block; background: #ffc107; color: #333; padding: 12px 30px; text-decoration: none; border-radius: 5px; margin: 15px 0; font-weight: bold; }
        .footer { text-align: center; color: #666; font-size: 12px; margin-top: 20px; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>📚 Novo Material Disponível!</h1>
        </div>
        <div class="content">
          <p>Olá <strong>${studentName}</strong>,</p>
          <p>Um novo material foi publicado no portal. Confira:</p>
          
          <div class="material-info">
            <h3 style="margin-top: 0; color: #0066cc;">${materialTitle}</h3>
            <p>${materialDescription}</p>
          </div>
          
          <p>
            <a href="${portalUrl}" class="button">Acessar Material</a>
          </p>
          
          <p>Não perca nenhuma atualização!</p>
        </div>
        <div class="footer">
          <p>Este é um email automático. Não responda diretamente.</p>
        </div>
      </div>
    </body>
    </html>
  `;
}

/**
 * Generate announcement email HTML
 */
export function generateAnnouncementEmail(
  studentName: string,
  announcementTitle: string,
  announcementContent: string,
  portalUrl: string
): string {
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background: linear-gradient(135deg, #0066cc 0%, #0052a3 100%); color: white; padding: 20px; border-radius: 8px 8px 0 0; }
        .content { background: #f9f9f9; padding: 20px; border-radius: 0 0 8px 8px; }
        .announcement { background: white; padding: 15px; border-left: 4px solid #ffc107; margin: 15px 0; }
        .button { display: inline-block; background: #0066cc; color: white; padding: 12px 30px; text-decoration: none; border-radius: 5px; margin: 15px 0; }
        .footer { text-align: center; color: #666; font-size: 12px; margin-top: 20px; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>📢 Comunicado Importante</h1>
        </div>
        <div class="content">
          <p>Olá <strong>${studentName}</strong>,</p>
          
          <div class="announcement">
            <h3 style="margin-top: 0; color: #0066cc;">${announcementTitle}</h3>
            <p>${announcementContent}</p>
          </div>
          
          <p>
            <a href="${portalUrl}" class="button">Acessar Portal</a>
          </p>
        </div>
        <div class="footer">
          <p>Este é um email automático. Não responda diretamente.</p>
        </div>
      </div>
    </body>
    </html>
  `;
}
