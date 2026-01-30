"use server";

import db from "@/lib/db";
import { revalidatePath } from "next/cache";

// Real Database Actions

export async function getDashboardStats() {
    const [totalOrgs, totalUsers, activeSubs] = await Promise.all([
        db.organization.count(),
        db.user.count(),
        db.subscription.count({ where: { status: 'ACTIVE' } })
    ]);

    // Mock MRR for now as we don't have transaction history in schema yet
    const totalMRR = 124500;

    return {
        totalOrgs,
        totalUsers,
        activeSubs,
        totalMRR
    };
}


export async function getRecentActivity() {
    return db.activityLog.findMany({
        take: 5,
        orderBy: { createdAt: 'desc' },
        include: { user: true }
    });
}

export async function getOrganizations(query: string = '') {
    const where = query ? {
        OR: [
            { name: { contains: query, mode: 'insensitive' as const } },
            { slug: { contains: query, mode: 'insensitive' as const } }
        ]
    } : {};

    const orgs = await db.organization.findMany({
        where,
        include: {
            plan: true,
            subscription: true,
            _count: { select: { members: true } }
        },
        orderBy: { createdAt: 'desc' }
    });

    return orgs.map((org: any) => ({
        id: org.id,
        name: org.name,
        slug: org.slug,
        plan: org.plan || { name: "Free" },
        members: [], // Only returning count for list
        _count: org._count,
        status: org.subscription?.status || "TRIALING",
        createdAt: org.createdAt
    }));
}

export async function createOrganization(data: any) {
    try {
        const org = await db.organization.create({
            data: {
                name: data.name,
                slug: data.slug,
                // Default plan hardcoded for now, ideal to fetch from DB
                plan: { connect: { id: "default_plan_id" } }
            }
        });
        revalidatePath('/superadmin/organizations');
        return { success: true, id: org.id };
    } catch (error) {
        console.error("Failed to create org:", error);
        return { success: false, error: "Failed to create organization" };
    }
}

export async function suspendOrganization(orgId: string) {
    try {
        await db.organization.update({
            where: { id: orgId },
            data: { status: 'SUSPENDED' }
        });
        revalidatePath(`/superadmin/organizations/${orgId}`);
        return { success: true };
    } catch (e) {
        return { success: false };
    }
}

export async function deleteOrganization(orgId: string) {
    try {
        await db.organization.delete({ where: { id: orgId } });
        revalidatePath('/superadmin/organizations');
        return { success: true };
    } catch (e) {
        return { success: false };
    }
}

export async function getOrganizationById(orgId: string) {
    const org = await db.organization.findUnique({
        where: { id: orgId },
        include: {
            plan: true,
            subscription: true,
            members: {
                include: { user: true }
            },
            apiKeys: true,
            webhooks: true
        }
    });

    if (!org) throw new Error("Organization not found");

    return {
        id: org.id,
        name: org.name,
        slug: org.slug,
        status: org.subscription?.status || "TRIALING",
        plan: org.plan ? { name: org.plan.name, price: org.plan.priceMonthly / 100 } : { name: "Free", price: 0 },
        createdAt: org.createdAt,
        storageUsed: org.storageUsed,
        storageLimit: 100000000000,
        apiCalls: 843292, // Mock metric
        apiLimit: 1000000,
        members: org.members.map((m: any) => ({
            id: m.id,
            name: m.user.name || "Unknown",
            email: m.user.email,
            role: m.role,
            joinedAt: m.joinedAt
        })),
        invoices: [] // Mock invoices for now
    };
}

export async function getGlobalUsers(query: string = '') {
    const users = await db.user.findMany({
        where: query ? {
            OR: [
                { name: { contains: query, mode: 'insensitive' } },
                { email: { contains: query, mode: 'insensitive' } }
            ]
        } : {},
        include: {
            memberships: {
                include: { organization: true }
            }
        },
        take: 50
    });

    return users.map((u: any) => ({
        id: u.id,
        name: u.name || "Unknown",
        email: u.email,
        role: u.isSuperAdmin ? "Super Admin" : (u.memberships[0]?.role || "User"),
        org: u.memberships[0]?.organization.name || "None",
        status: "Active", // User model doesn't have status yet, default to Active
        lastLogin: "Recently"
    }));
}

export async function getFeatureFlags() {
    return db.featureFlag.findMany({
        orderBy: { createdAt: 'desc' }
    });
}

export async function toggleMaintenanceMode(enabled: boolean) {
    // Upsert a system setting
    await db.systemSetting.upsert({
        where: { key: 'maintenance_mode' },
        create: { key: 'maintenance_mode', value: enabled, description: 'Maintenance Mode' },
        update: { value: enabled }
    });
    return { success: true, mode: enabled ? 'MAINTENANCE' : 'LIVE' };
}

export async function updateSystemSettings(settings: any) {
    await db.systemSetting.upsert({
        where: { key: 'global_settings' },
        create: { key: 'global_settings', value: settings },
        update: { value: settings }
    });
    return { success: true };
}

export async function updateOrganization(orgId: string, data: any) {
    await db.organization.update({
        where: { id: orgId },
        data: {
            name: data.name,
            slug: data.slug
        }
    });
    revalidatePath(`/superadmin/organizations/${orgId}`);
    return { success: true };
}

export async function impersonateOrganization(orgId: string) {
    // In a real implementation (NextAuth/Clerk), you would create a session token here.
    return { success: true, redirectUrl: `/org/dashboard/owner?impersonate=${orgId}` };
}

export async function updateUser(userId: string, data: any) {
    try {
        await db.user.update({
            where: { id: userId },
            data: {
                name: data.name,
                email: data.email,
                // Handle role updates carefully in real app (Member table)
            }
        });
        revalidatePath('/superadmin/users');
        return { success: true };
    } catch (e) {
        return { success: false };
    }
}

export async function resetUserPassword(userId: string) {
    // In real app, generate token and email it. 
    // For demo, we just return a string, but logically we could update a 'passwordResetToken' if schema had it.
    return { success: true, tempPassword: "temporary-password-123" };
}

export async function suspendUser(userId: string) {
    try {
        await db.user.update({
            where: { id: userId },
            data: { status: 'SUSPENDED' }
        });
        revalidatePath('/superadmin/users');
        return { success: true };
    } catch (e) {
        return { success: false };
    }
}

export async function overrideSubscriptionStatus(orgId: string, status: any) {
    await db.subscription.upsert({
        where: { orgId },
        create: { orgId, status: status },
        update: { status: status }
    });
    revalidatePath(`/superadmin/organizations/${orgId}`);
    return { success: true, newStatus: status };
}
