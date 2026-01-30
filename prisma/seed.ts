import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
    console.log('🌱 Seeding database...')

    // 1. Create Plans
    const starterPlan = await prisma.plan.create({
        data: {
            name: 'Starter',
            priceMonthly: 0,
            priceYearly: 0,
            limits: { maxUsers: 5, maxProjects: 2 },
            features: ['Basic Analytics', 'Community Support']
        }
    })

    const proPlan = await prisma.plan.create({
        data: {
            name: 'Pro',
            priceMonthly: 2900,
            priceYearly: 29000,
            limits: { maxUsers: 100, maxProjects: 50 },
            features: ['Unlimited users', 'Advanced Workflows', 'Priority Support', 'SSO']
        }
    })

    const enterprisePlan = await prisma.plan.create({
        data: {
            name: 'Enterprise',
            priceMonthly: 9900,
            priceYearly: 99000,
            limits: { maxUsers: 999999, maxProjects: 999999 },
            features: ['Unlimited everything', 'Dedicated Success Manager', 'SLA', 'Custom Integrations', 'Audit Logs']
        }
    })

    // 2. Create Super Admin
    const superAdmin = await prisma.user.create({
        data: {
            email: 'admin@taskflow.com',
            name: 'Super Admin',
            isSuperAdmin: true,
            passwordHash: 'hashed_password_here' // In real app, hash this
        }
    })

    // 3. Create Organizations
    const acme = await prisma.organization.create({
        data: {
            name: 'Acme Corp',
            slug: 'acme-corp',
            planId: enterprisePlan.id,
            storageUsed: 450000000, // 450MB
            subscription: {
                create: {
                    status: 'ACTIVE',
                    currentPeriodEnd: new Date(new Date().setFullYear(new Date().getFullYear() + 1))
                }
            }
        }
    })

    console.log('✅ Seeding finished.')
}

main()
    .then(async () => {
        await prisma.$disconnect()
    })
    .catch(async (e) => {
        console.error(e)
        await prisma.$disconnect()
        process.exit(1)
    })
