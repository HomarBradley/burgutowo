import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, protectedProcedure, router } from "./_core/trpc";
import { z } from "zod";
import * as db from "./db";
import bcrypt from "bcryptjs";
import { TRPCError } from "@trpc/server";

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

  articles: router({
    list: publicProcedure.query(async () => {
      return await db.getAllArticles();
    }),
    
    getById: publicProcedure
      .input(z.object({ id: z.number() }))
      .query(async ({ input }) => {
        const article = await db.getArticleById(input.id);
        if (!article) {
          throw new TRPCError({ code: 'NOT_FOUND', message: 'Article not found' });
        }
        return article;
      }),
    
    create: publicProcedure
      .input(z.object({
        title: z.string().min(1),
        content: z.string().min(1),
        excerpt: z.string().optional(),
        authorId: z.number(),
        authorName: z.string(),
        authorRole: z.string(),
        authorRoleColor: z.string(),
        authorAvatar: z.string(),
      }))
      .mutation(async ({ input }) => {
        await db.insertArticle(input);
        return { success: true };
      }),
  }),

  boardMembers: router({
    list: publicProcedure.query(async () => {
      return await db.getAllBoardMembers();
    }),
    
    login: publicProcedure
      .input(z.object({
        username: z.string(),
        password: z.string(),
      }))
      .mutation(async ({ input }) => {
        const credential = await db.getBoardCredentialByUsername(input.username);
        
        if (!credential) {
          throw new TRPCError({ code: 'UNAUTHORIZED', message: 'Invalid credentials' });
        }
        
        const isValid = await bcrypt.compare(input.password, credential.passwordHash);
        
        if (!isValid) {
          throw new TRPCError({ code: 'UNAUTHORIZED', message: 'Invalid credentials' });
        }
        
        const member = await db.getBoardMemberById(credential.boardMemberId);
        
        if (!member) {
          throw new TRPCError({ code: 'NOT_FOUND', message: 'Board member not found' });
        }
        
        return {
          success: true,
          member: {
            id: member.id,
            name: member.name,
            role: member.role,
            roleColor: member.roleColor,
            avatarFilename: member.avatarFilename,
          },
        };
      }),
  }),
});

export type AppRouter = typeof appRouter;
