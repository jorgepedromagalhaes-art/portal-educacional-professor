import sgMail from '@sendgrid/mail';

// Inicializar SendGrid com a chave de API
const SENDGRID_API_KEY = process.env.SENDGRID_API_KEY;
const SENDER_EMAIL = process.env.SENDER_EMAIL || 'noreply@portalEducacional.com';

if (SENDGRID_API_KEY) {
  sgMail.setApiKey(SENDGRID_API_KEY);
}

interface EmailParams {
  to: string;
  subject: string;
  html: string;
  text?: string;
}

/**
 * Enviar email de boas-vindas para novo aluno
 */
export async function sendWelcomeEmail(
  studentName: string,
  studentEmail: string,
  loginEmail: string,
  tempPassword: string
): Promise<boolean> {
  if (!SENDGRID_API_KEY) {
    console.warn('[Email] SendGrid API key not configured. Email not sent.');
    return false;
  }

  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h2 style="color: #0066cc;">Bem-vindo ao Portal Educacional!</h2>
      
      <p>Olá <strong>${studentName}</strong>,</p>
      
      <p>Sua conta foi criada com sucesso! Aqui estão seus dados de acesso:</p>
      
      <div style="background-color: #f0f0f0; padding: 15px; border-radius: 5px; margin: 20px 0;">
        <p><strong>Email:</strong> ${loginEmail}</p>
        <p><strong>Senha Temporária:</strong> ${tempPassword}</p>
      </div>
      
      <p style="color: #666;">
        <strong>⚠️ Importante:</strong> Recomendamos que você altere sua senha após o primeiro acesso.
      </p>
      
      <p>Agora você pode acessar todos os materiais de estudo organizados por categorias:</p>
      <ul>
        <li>Matemática</li>
        <li>Português</li>
        <li>Simulados</li>
        <li>Provas</li>
        <li>Física</li>
        <li>Química</li>
        <li>Biologia</li>
        <li>Inglês</li>
        <li>Inteligência Artificial</li>
      </ul>
      
      <p>
        <a href="https://portal-educacional.com/login" style="background-color: #ffc107; color: #000; padding: 10px 20px; text-decoration: none; border-radius: 5px; display: inline-block;">
          Acessar Portal
        </a>
      </p>
      
      <p style="margin-top: 30px; color: #999; font-size: 12px;">
        Este é um email automático. Por favor, não responda.
      </p>
    </div>
  `;

  const text = `
Bem-vindo ao Portal Educacional!

Olá ${studentName},

Sua conta foi criada com sucesso! Aqui estão seus dados de acesso:

Email: ${loginEmail}
Senha Temporária: ${tempPassword}

⚠️ Importante: Recomendamos que você altere sua senha após o primeiro acesso.

Agora você pode acessar todos os materiais de estudo.

Visite: https://portal-educacional.com/login
  `;

  try {
    await sgMail.send({
      to: studentEmail,
      from: SENDER_EMAIL,
      subject: '🎓 Bem-vindo ao Portal Educacional - Suas Credenciais de Acesso',
      html,
      text,
    });
    console.log(`[Email] Welcome email sent to ${studentEmail}`);
    return true;
  } catch (error) {
    console.error('[Email] Error sending welcome email:', error);
    return false;
  }
}

/**
 * Enviar notificação de novo material para todos os alunos
 */
export async function sendNewMaterialNotification(
  studentEmails: string[],
  materialTitle: string,
  materialCategory: string,
  materialDescription: string
): Promise<boolean> {
  if (!SENDGRID_API_KEY) {
    console.warn('[Email] SendGrid API key not configured. Email not sent.');
    return false;
  }

  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h2 style="color: #0066cc;">📚 Novo Material Disponível!</h2>
      
      <p>Um novo material foi publicado no Portal Educacional:</p>
      
      <div style="background-color: #f0f0f0; padding: 15px; border-radius: 5px; margin: 20px 0;">
        <p><strong>Título:</strong> ${materialTitle}</p>
        <p><strong>Categoria:</strong> ${materialCategory}</p>
        <p><strong>Descrição:</strong> ${materialDescription || 'N/A'}</p>
      </div>
      
      <p>Acesse o portal para fazer o download do material:</p>
      
      <p>
        <a href="https://portal-educacional.com/dashboard" style="background-color: #ffc107; color: #000; padding: 10px 20px; text-decoration: none; border-radius: 5px; display: inline-block;">
          Acessar Materiais
        </a>
      </p>
      
      <p style="margin-top: 30px; color: #999; font-size: 12px;">
        Este é um email automático. Por favor, não responda.
      </p>
    </div>
  `;

  const text = `
Novo Material Disponível!

Um novo material foi publicado no Portal Educacional:

Título: ${materialTitle}
Categoria: ${materialCategory}
Descrição: ${materialDescription || 'N/A'}

Acesse o portal para fazer o download: https://portal-educacional.com/dashboard
  `;

  try {
    // Enviar para todos os alunos
    const promises = studentEmails.map((email) =>
      sgMail.send({
        to: email,
        from: SENDER_EMAIL,
        subject: `📚 Novo Material: ${materialTitle}`,
        html,
        text,
      })
    );

    await Promise.all(promises);
    console.log(`[Email] New material notification sent to ${studentEmails.length} students`);
    return true;
  } catch (error) {
    console.error('[Email] Error sending material notification:', error);
    return false;
  }
}

/**
 * Enviar comunicado geral para todos os alunos
 */
export async function sendGeneralAnnouncement(
  studentEmails: string[],
  subject: string,
  message: string
): Promise<boolean> {
  if (!SENDGRID_API_KEY) {
    console.warn('[Email] SendGrid API key not configured. Email not sent.');
    return false;
  }

  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h2 style="color: #0066cc;">📢 Comunicado Importante</h2>
      
      <div style="background-color: #f0f0f0; padding: 15px; border-radius: 5px; margin: 20px 0;">
        <p>${message}</p>
      </div>
      
      <p style="margin-top: 30px; color: #999; font-size: 12px;">
        Este é um email automático. Por favor, não responda.
      </p>
    </div>
  `;

  const text = `
Comunicado Importante

${message}
  `;

  try {
    const promises = studentEmails.map((email) =>
      sgMail.send({
        to: email,
        from: SENDER_EMAIL,
        subject: `📢 ${subject}`,
        html,
        text,
      })
    );

    await Promise.all(promises);
    console.log(`[Email] General announcement sent to ${studentEmails.length} students`);
    return true;
  } catch (error) {
    console.error('[Email] Error sending announcement:', error);
    return false;
  }
}
