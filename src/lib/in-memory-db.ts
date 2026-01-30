
// State storage
interface DBState {
    organizations: any[];
    users: any[];
    projects: any[];
    subscriptions: any[]; // { orgId, status, ... }
    activityLogs: any[];
    systemSettings: any[];
    featureFlags: any[];
}

// Initial Data
const initialState: DBState = {
    organizations: [
        { id: '1', name: "Acme Corp", slug: "acme-corp", plan: { name: "Enterprise", priceMonthly: 99900 }, createdAt: new Date(), storageUsed: 42000000 },
        { id: '2', name: "Stark Industries", slug: "stark-ind", plan: { name: "Pro", priceMonthly: 2900 }, createdAt: new Date(), storageUsed: 12000000 },
        { id: '3', name: "Wayne Enterprises", slug: "wayne-ent", plan: { name: "Enterprise", priceMonthly: 99900 }, createdAt: new Date(), storageUsed: 89000000 },
    ],
    projects: [
        { id: 'p1', name: "Website Redesign", status: "ACTIVE", priority: "HIGH", progress: 65, budget: 15000, spent: 8500, owner: "Alice Chen", team: "Design", dueDate: new Date(Date.now() + 86400000 * 14) },
        { id: 'p2', name: "Mobile App V2", status: "ON_HOLD", priority: "MEDIUM", progress: 30, budget: 25000, spent: 5000, owner: "Bob Jones", team: "Mobile", dueDate: new Date(Date.now() + 86400000 * 45) },
        { id: 'p3', name: "Q3 Marketing Campaign", status: "LATE", priority: "CRITICAL", progress: 90, budget: 10000, spent: 11000, owner: "Diana Prince", team: "Marketing", dueDate: new Date(Date.now() - 86400000 * 2) },
        { id: 'p4', name: "Internal Tools", status: "COMPLETED", priority: "LOW", progress: 100, budget: 5000, spent: 4800, owner: "Charlie Day", team: "DevOps", dueDate: new Date(Date.now() - 86400000 * 10) },
        { id: 'p5', name: "Cloud Migration", status: "ACTIVE", priority: "HIGH", progress: 45, budget: 50000, spent: 22000, owner: "Sarah Connor", team: "Infra", dueDate: new Date(Date.now() + 86400000 * 60) },
    ],
    users: [
        { id: '1', email: "alice@acme.com", name: "Alice Johnson", isSuperAdmin: false, createdAt: new Date() },
        { id: '2', email: "bob@stark.com", name: "Bob Smith", isSuperAdmin: false, createdAt: new Date() },
        { id: 'admin', email: "super@admin.com", name: "Super Admin", isSuperAdmin: true, createdAt: new Date() },
    ],
    subscriptions: [
        { id: '1', orgId: '1', status: 'ACTIVE' },
        { id: '2', orgId: '2', status: 'ACTIVE' },
        { id: '3', orgId: '3', status: 'PAST_DUE' },
    ],
    activityLogs: [
        { id: '1', action: "LOGIN_SUCCESS", createdAt: new Date() },
    ],
    systemSettings: [],
    featureFlags: [
        { id: '1', key: 'ai_copilot_beta', description: 'Enable AI helper in editor', isEnabled: true, scope: 'GLOBAL', rolloutPercent: 100, createdAt: new Date() },
        { id: '2', key: 'new_billing_ui', description: 'New dashboard layout v2', isEnabled: true, scope: 'PER_ORG', rolloutPercent: 25, createdAt: new Date() },
        { id: '3', key: 'advanced_analytics', description: 'Deep dive reports', isEnabled: false, scope: 'GLOBAL', rolloutPercent: 0, createdAt: new Date() },
    ]
};

// Global singleton for state persistence across hot reloads in dev (mostly)
const globalState = (globalThis as any).__dbState || initialState;
(globalThis as any).__dbState = globalState;

// Helper to simulate delay
const delay = () => new Promise(resolve => setTimeout(resolve, 100));

export const db = {
    organization: {
        count: async () => { await delay(); return globalState.organizations.length; },
        findMany: async (args: any = {}) => {
            await delay();
            let res = [...globalState.organizations];
            // Basic search filter simulation
            if (args.where?.OR) {
                const query = args.where.OR[0].name.contains?.toLowerCase();
                if (query) {
                    res = res.filter(o => o.name.toLowerCase().includes(query) || o.slug.toLowerCase().includes(query));
                }
            }

            // Join subscription and plan helper
            return res.map(o => ({
                ...o,
                subscription: globalState.subscriptions.find((s: any) => s.orgId === o.id) || null,
                plan: o.plan, // Stored directly in simulated object
                _count: { members: 5 } // Mock count
            }));
        },
        create: async (args: any) => {
            await delay();
            const newOrg = {
                id: `org_${Date.now()}`,
                ...args.data,
                createdAt: new Date(),
                storageUsed: 0,
                plan: { name: "Free", priceMonthly: 0 }
            };
            if (args.data.plan?.connect) {
                // Mock connecting plan
            }
            globalState.organizations.unshift(newOrg);
            return newOrg;
        },
        findUnique: async (args: any) => {
            await delay();
            const org = globalState.organizations.find((o: any) => o.id === args.where.id);
            if (!org) return null;
            // Join relations
            return {
                ...org,
                subscription: globalState.subscriptions.find((s: any) => s.orgId === org.id) || null,
                members: globalState.users.slice(0, 3).map((u: any) => ({
                    id: `mem_${u.id}`,
                    user: u,
                    role: 'ORG_MEMBER',
                    joinedAt: new Date()
                })),
                apiKeys: [],
                webhooks: []
            };
        },
        update: async (args: any) => {
            await delay();
            const idx = globalState.organizations.findIndex((o: any) => o.id === args.where.id);
            if (idx === -1) throw new Error("Not found");
            globalState.organizations[idx] = { ...globalState.organizations[idx], ...args.data };
            return globalState.organizations[idx];
        },
        delete: async (args: any) => {
            await delay();
            globalState.organizations = globalState.organizations.filter((o: any) => o.id !== args.where.id);
            return { success: true };
        }
    },
    user: {
        count: async () => { await delay(); return globalState.users.length; },
        findMany: async (args: any = {}) => {
            await delay();
            let res = [...globalState.users];
            if (args.where?.OR) {
                const query = args.where.OR[0].name.contains?.toLowerCase();
                if (query) {
                    res = res.filter(u => u.name.toLowerCase().includes(query) || u.email.toLowerCase().includes(query));
                }
            }
            // Mock join memberships
            return res.map(u => ({
                ...u,
                memberships: [{ role: 'ORG_ADMIN', organization: { name: "Acme Corp" } }]
            }));
        },
        update: async (args: any) => {
            await delay();
            const idx = globalState.users.findIndex((u: any) => u.id === args.where.id);
            if (idx === -1) throw new Error("User not found");
            globalState.users[idx] = { ...globalState.users[idx], ...args.data };
            return globalState.users[idx];
        }
    },
    project: {
        findMany: async (args: any = {}) => {
            await delay();
            let res = [...globalState.projects];
            // Simple mocks for filter
            if (args.where?.status) {
                res = res.filter(p => p.status === args.where.status);
            }
            return res;
        },
        count: async () => { await delay(); return globalState.projects.length; }
    },
    subscription: {
        count: async (args: any) => {
            await delay();
            if (args?.where?.status) {
                return globalState.subscriptions.filter((s: any) => s.status === args.where.status).length;
            }
            return globalState.subscriptions.length;
        },
        upsert: async (args: any) => {
            await delay();
            const existingIdx = globalState.subscriptions.findIndex((s: any) => s.orgId === args.where.orgId);
            if (existingIdx > -1) {
                globalState.subscriptions[existingIdx] = { ...globalState.subscriptions[existingIdx], ...args.update };
                return globalState.subscriptions[existingIdx];
            } else {
                const newSub = { id: `sub_${Date.now()}`, ...args.create, createdAt: new Date() };
                globalState.subscriptions.push(newSub);
                return newSub;
            }
        }
    },
    activityLog: {
        findMany: async (args: any) => {
            await delay();
            return globalState.activityLogs.map((l: any) => ({ ...l, user: { email: 'admin@test.com' } }));
        }
    },
    featureFlag: {
        findMany: async (args: any) => { await delay(); return globalState.featureFlags; }
    },
    systemSetting: {
        upsert: async (args: any) => {
            await delay();
            const idx = globalState.systemSettings.findIndex((s: any) => s.key === args.where.key);
            if (idx > -1) {
                globalState.systemSettings[idx] = { ...globalState.systemSettings[idx], ...args.update };
            } else {
                globalState.systemSettings.push({ key: args.where.key, ...args.create });
            }
            return { success: true };
        }
    }
};

export default db;
