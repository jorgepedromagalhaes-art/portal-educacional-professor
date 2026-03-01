import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router, protectedProcedure } from "./_core/trpc";
import { sendWelcomeEmail, sendNewMaterialNotification } from "./sendgrid";
import { z } from "zod";
import { updateProfessorProfile, getProfessorProfile, createCategory, getCategories, createMaterial, getAllMaterials, deleteMaterial } from "./db";
import { storagePut } from "./storage";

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
  }),

  professor: router({
    // Get profile
    getProfile: protectedProcedure.query(async ({ ctx }) => {
      if (!ctx.user?.id) throw new Error("User not authenticated");
      return await getProfessorProfile(ctx.user.id);
    }),

    // Update profile
    updateProfile: protectedProcedure
      .input(
        z.object({
          name: z.string().optional(),
          bio: z.string().optional(),
          instagramUrl: z.string().url().optional().or(z.literal("")),
          youtubeUrl: z.string().url().optional().or(z.literal("")),
          whatsappUrl: z.string().url().optional().or(z.literal("")),
          telegramUrl: z.string().url().optional().or(z.literal("")),
          tiktokUrl: z.string().url().optional().or(z.literal("")),
          kwaiUrl: z.string().url().optional().or(z.literal("")),
          blogUrl: z.string().url().optional().or(z.literal("")),
        })
      )
      .mutation(async ({ input, ctx }) => {
        if (!ctx.user?.id) throw new Error("User not authenticated");
        await updateProfessorProfile(ctx.user.id, input);
        return { success: true };
      }),

    // Get all materials
    getMaterials: publicProcedure.query(async () => {
      return await getAllMaterials();
    }),

    // Get categories
    getCategories: publicProcedure.query(async () => {
      return await getCategories();
    }),

    // Create new material
    createMaterial: protectedProcedure
      .input(
        z.object({
          title: z.string().min(1),
          description: z.string().optional(),
          categoryId: z.number(),
          fileBuffer: z.any(),
          fileName: z.string(),
          fileSize: z.number(),
        })
      )
      .mutation(async ({ input }) => {
        // Upload file to S3
        const fileKey = `materials/${Date.now()}-${input.fileName}`;
        const { url: fileUrl } = await storagePut(
          fileKey,
          input.fileBuffer,
          "application/pdf"
        );

        await createMaterial({
          title: input.title,
          description: input.description,
          categoryId: input.categoryId,
          fileUrl,
          fileKey,
          fileName: input.fileName,
          fileSize: input.fileSize,
          publishedAt: new Date(),
          createdAt: new Date(),
          updatedAt: new Date(),
        });
        return { success: true };
      }),

    // Delete material
    deleteMaterial: protectedProcedure
      .input(z.object({ id: z.number() }))
      .mutation(async ({ input }) => {
        await deleteMaterial(input.id);
        return { success: true };
      }),
  }),
});

export type AppRouter = typeof appRouter;
