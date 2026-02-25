import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router } from "./_core/trpc";
import { sendWelcomeEmail, sendNewMaterialNotification } from "./sendgrid";
import { z } from "zod";

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  student: router({
    register: publicProcedure
      .input(
        z.object({
          name: z.string().min(1),
          email: z.string().email(),
          whatsapp: z.string().min(1),
          series: z.string().min(1),
          school: z.string().min(1),
          city: z.string().min(1),
        })
      )
      .mutation(async ({ input }) => {
        const loginEmail = input.email;
        const tempPassword = Math.random().toString(36).substring(2, 10).toUpperCase();

        const emailSent = await sendWelcomeEmail(
          input.name,
          input.email,
          loginEmail,
          tempPassword
        );

        return {
          success: true,
          message: "Cadastro realizado com sucesso!",
          emailSent,
          tempPassword: emailSent ? "Enviado por email" : tempPassword,
        };
      }),
    login: publicProcedure.mutation(async () => {
      return { success: true, message: "Login endpoint" };
    }),
    notifyNewMaterial: publicProcedure
      .input(
        z.object({
          materialTitle: z.string(),
          materialCategory: z.string(),
          materialDescription: z.string().optional(),
          studentEmails: z.array(z.string().email()),
        })
      )
      .mutation(async ({ input }) => {
        const emailSent = await sendNewMaterialNotification(
          input.studentEmails,
          input.materialTitle,
          input.materialCategory,
          input.materialDescription || ""
        );

        return {
          success: emailSent,
          message: emailSent
            ? `Notificacao enviada para ${input.studentEmails.length} alunos`
            : "Erro ao enviar notificacoes",
        };
      }),
  }),
});

export type AppRouter = typeof appRouter;
