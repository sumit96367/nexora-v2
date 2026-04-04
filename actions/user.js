"use server";

import { auth } from "@clerk/nextjs/server";
import { db } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { generateAIInsights } from "./dashboard";
import { awardBonusCredits } from "./credits";

export async function updateUser(data) {
    const { userId } = await auth();
    if(!userId) {
        throw new Error('User not authenticated');
    }
    const user = await db.user.findUnique({
        where: { clerkUserId: userId },
    });

    if (!user) {
        throw new Error('User not found');
    }

    try {
        const wasOnboarded = !!user.industry;
        const wasProfileComplete = !!user.bio && Array.isArray(user.skills) && user.skills.length >= 3;

        const result = await db.$transaction(async (tx) => {
            //find if the industry exists
            let industryInsight = await tx.industryInsight.findUnique({
                where: { industry: data.industry },
            });
            
              // If industry doesn't exist, create it with default values
        if (!industryInsight) {
            const insights = await generateAIInsights(data.industry);

            industryInsight = await db.industryInsight.create({
                data: {
                    industry: data.industry,
                    ...insights,
                    nextUpdate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
                },
            });
        }
            
            // Now update the user
        const updatedUser = await tx.user.update({
          where: {
            id: user.id,
          },
          data: {
            industry: data.industry,
            experience: data.experience,
            bio: data.bio,
            skills: data.skills,
          },
        });
        return { updatedUser, industryInsight };

         }, {
            timeout: 10000,
        });
        revalidatePath('/');

        const isNowProfileComplete =
          !!result.updatedUser.bio &&
          Array.isArray(result.updatedUser.skills) &&
          result.updatedUser.skills.length >= 3;

        if (!wasOnboarded && !!result.updatedUser.industry) {
          await awardBonusCredits(
            "ONBOARDING_BONUS",
            20,
            "Bonus for completing onboarding"
          );
        }

        if (isNowProfileComplete && !wasProfileComplete) {
          await awardBonusCredits(
            "PROFILE_COMPLETE",
            15,
            "Bonus for completing your profile"
          );
        }

        return result.updatedUser;
    } catch (error) {
        console.error('Error updating user:', error.message);
        throw new Error('Failed to update user');
        
    }
}

export async function getUserOnboardingStatus() {
    const { userId } = await auth();
    if(!userId) {
        throw new Error('User not authenticated');
    }
    const user = await db.user.findUnique({
        where: { clerkUserId: userId },
    });

    if (!user) {
        throw new Error('User not found');
    }

    try {
        const user = await db.user.findUnique({
            where: { clerkUserId: userId },
            select: {
                industry: true,
            },
        });

        return {
            isOnboarded: !!user?.industry,
        };

    } catch (error) {
        console.error('Error fetching user onboarding status:', error.message);
        throw new Error('Failed to fetch user onboarding status');
    }
} 