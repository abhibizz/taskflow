"use server";

import db from "@/lib/db";

export async function getOwnerStats(orgId: string = '1') {
    // In a real app, orgId would come from the session or context

    // Simulate delay
    await new Promise(resolve => setTimeout(resolve, 300));

    const [org, membersCount, projectsCount] = await Promise.all([
        db.organization.findUnique({ where: { id: orgId } }),
        db.user.count(), // Mocking: usage of global users for now as member relation is simple
        // In real app: db.member.count({ where: { orgId } })
        Promise.resolve(14) // Mock projects count
    ]);

    if (!org) {
        throw new Error("Organization not found");
    }

    return {
        activeStaff: {
            value: `${membersCount}/50`, // Mock limit
            subValue: "89% Attendance"
        },
        pendingApprovals: {
            value: "6",
            subValue: "Requires Review"
        },
        activeProjects: {
            value: projectsCount.toString(),
            subValue: "On Track"
        },
        lateDeliverables: {
            value: "3",
            subValue: "Critical Priority"
        },
        orgName: org.name
    };
}

export async function getOpsStats(orgId: string = '1') {
    // Simulate delay
    await new Promise(resolve => setTimeout(resolve, 300));

    // In real app, these would utilize args to filter by role/status
    const [activeStaff, pendingApprovals, activeProjects] = await Promise.all([
        db.user.count(),
        Promise.resolve(5), // Mock
        Promise.resolve(8)  // Mock
    ]);

    return {
        activeStaff: { value: `${activeStaff}/15`, subValue: "80% Attendance" },
        pendingApprovals: { value: pendingApprovals.toString(), subValue: "Requires Review" },
        activeProjects: { value: activeProjects.toString(), subValue: "On Schedule" },
        lateDeliverables: { value: "2", subValue: "Critical Priority" }
    };
}

export async function getManagerStats(orgId: string = '1') {
    await new Promise(resolve => setTimeout(resolve, 300));
    const teamMembers = await db.user.count(); // Mock filtering by team

    return {
        teamMembers: { value: teamMembers.toString(), label: "Team Members" },
        pendingReviews: { value: "3", label: "Pending Reviews" },
        atRisk: { value: "1", label: "At Risk" }
    };
}

export async function getDoerStats(userId: string = '1') {
    await new Promise(resolve => setTimeout(resolve, 300));

    return {
        dailyGoal: { current: 4, total: 6 },
        timeLogged: "5h 30m",
        pendingTasks: 2,
        efficiency: "94%"
    };
}

export async function getOwnerProjects(orgId: string = '1') {
    await new Promise(resolve => setTimeout(resolve, 300));

    // Fetch projects from in-memory DB or fallback to default list
    const projects = await db.project.findMany();

    // Calculate KPIs
    const total = projects.length;
    const active = projects.filter((p: any) => p.status === 'ACTIVE').length;
    const completed = projects.filter((p: any) => p.status === 'COMPLETED').length;
    const delayed = projects.filter((p: any) => p.status === 'LATE').length;

    const totalBudget = projects.reduce((acc: number, p: any) => acc + (p.budget || 0), 0);
    const totalSpent = projects.reduce((acc: number, p: any) => acc + (p.spent || 0), 0);

    return {
        projects,
        kpis: {
            total,
            active,
            completed,
            delayed,
            budgetUsage: Math.round((totalSpent / totalBudget) * 100) || 0,
            totalBudget,
            totalSpent
        }
    };
}
