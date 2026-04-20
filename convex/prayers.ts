import { v } from "convex/values";
import { mutation, query } from "./_generated/server";
import { getAuthUserId } from "@convex-dev/auth/server";
export const getDailyStatus = query({
  args: { date: v.string() },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      return { fajr: false, dhuhr: false, asr: false, maghrib: false, isha: false };
    }
    const record = await ctx.db
      .query("dailyPrayers")
      .withIndex("by_userId_date", (q) => q.eq("userId", userId).eq("date", args.date))
      .first();
    if (!record) {
      return { fajr: false, dhuhr: false, asr: false, maghrib: false, isha: false };
    }
    return {
      fajr: record.fajr,
      dhuhr: record.dhuhr,
      asr: record.asr,
      maghrib: record.maghrib,
      isha: record.isha,
    };
  },
});
export const togglePrayer = mutation({
  args: {
    date: v.string(),
    prayer: v.union(v.literal("fajr"), v.literal("dhuhr"), v.literal("asr"), v.literal("maghrib"), v.literal("isha")),
    status: v.boolean(),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) return null;
    const existing = await ctx.db
      .query("dailyPrayers")
      .withIndex("by_userId_date", (q) => q.eq("userId", userId).eq("date", args.date))
      .first();
    if (existing) {
      await ctx.db.patch(existing._id, { [args.prayer]: args.status });
    } else {
      await ctx.db.insert("dailyPrayers", {
        userId,
        date: args.date,
        fajr: args.prayer === "fajr" ? args.status : false,
        dhuhr: args.prayer === "dhuhr" ? args.status : false,
        asr: args.prayer === "asr" ? args.status : false,
        maghrib: args.prayer === "maghrib" ? args.status : false,
        isha: args.prayer === "isha" ? args.status : false,
      });
    }
  },
});