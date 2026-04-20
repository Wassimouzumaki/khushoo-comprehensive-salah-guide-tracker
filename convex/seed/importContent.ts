import { action } from "../_generated/server";
import { v } from "convex/values";
import { internal } from "../_generated/api";
export const insertTextConfig = action({
	args: {
		textName: v.string(),
		language: v.optional(v.string()),
		structureType: v.optional(v.string()),
		rtlLanguage: v.optional(v.boolean()),
		version: v.optional(v.string()),
	},
	handler: async (ctx, args) => {
		await ctx.runMutation(internal.content.insertTextConfigInternal, {
			textName: args.textName,
			language: args.language ?? "ar",
			structureType: args.structureType ?? "book-chapter-verse",
			rtlLanguage: args.rtlLanguage ?? true,
			version: args.version,
		});
	},
});
export const seedBible = action({
	args: {},
	handler: async (ctx) => {
		const existing = await ctx.runQuery(internal.content.getBookInternal, { bookId: "arkaan" });
		if (existing) return;
		await ctx.runMutation(internal.content.insertTextConfigInternal, {
			textName: "موسوعة الصلاة",
			language: "ar",
			structureType: "category-topic",
			rtlLanguage: true,
			version: "v1",
		});
		const bookId = "arkaan";
		await ctx.runMutation(internal.content.insertBookInternal, {
			bookId,
			name: "أركان الصلاة",
			shortName: "الأركان",
			orderIndex: 1,
			chapterCount: 1,
		});
		await ctx.runMutation(internal.content.insertChapterInternal, {
			bookId,
			chapterNumber: 1,
			verseCount: 5,
			title: "الأركان الأساسية",
		});
		const verses = [
			{ bookId, chapterNumber: 1, verseNumber: 1, text: "النية: وهي قصد الصلاة تعييناً بالقلب." },
			{ bookId, chapterNumber: 1, verseNumber: 2, text: "تكبيرة الإحرام: وهي قول 'الله أكبر' في افتتاح الصلاة." },
			{ bookId, chapterNumber: 1, verseNumber: 3, text: "قراءة الفاتحة: في كل ركعة من ركعات الصلاة." },
			{ bookId, chapterNumber: 1, verseNumber: 4, text: "الركوع: وهو الانحناء حتى تصل اليدان إلى الركبتين." },
			{ bookId, chapterNumber: 1, verseNumber: 5, text: "السجود: وهو تمكين الأعضاء السبعة من الأرض." },
		];
		await ctx.runMutation(internal.content.insertVersesInternal, { verses });
    // Seed Daily Verse for today
    await ctx.runMutation(internal.content.insertDailyVerseInternal, {
      date: new Date().toISOString().slice(0, 10),
      bookId,
      chapterNumber: 1,
      verseNumber: 1,
      verseText: "النية هي أساس العمل، ومحلها القلب، ولا تصح الصلاة بدونها.",
    });
	},
});
export const seedReadingPlans = action({
	args: {},
	handler: async (ctx) => {
		const hasPlan = await ctx.runQuery(internal.readingPlans.hasAnyPlanInternal, {});
		if (hasPlan) return;
		const planId = "salah-foundations";
		await ctx.runMutation(internal.readingPlans.insertReadingPlanInternal, {
			planId,
			name: "أساسيات الصلاة في ٧ أيام",
			description: "تعرف على الأركان والواجبات وكيفية الخشوع في أسبوع واحد.",
			durationDays: 7,
			category: "تعليم",
			isActive: true,
		});
		await ctx.runMutation(internal.readingPlans.insertPlanDayInternal, {
			planId,
			dayNumber: 1,
			title: "اليوم الأول: الأركان",
			readings: [{ bookId: "arkaan", chapterNumber: 1 }],
      reflection: "ابدأ رحلتك بالتعرف على ما لا تصح الصلاة بدونه."
		});
	},
});