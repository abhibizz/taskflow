import { Check } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

const tiers = [
    {
        name: "Starter",
        price: "$0",
        description: "For individuals and small teams.",
        features: ["Up to 5 users", "Unlimited tasks", "Basic analytics", "1 Workspace"],
        cta: "Start Free",
        popular: false
    },
    {
        name: "Pro",
        price: "$12",
        description: "For growing teams that need power.",
        features: ["Unlimited users", "Advanced automation", " Role-based access", "Timeline view", "Priority support"],
        cta: "Start Trial",
        popular: true
    },
    {
        name: "Enterprise",
        price: "Custom",
        description: "For large organizations requiring control.",
        features: ["SSO & Security", "Dedicated success manager", "Custom contracts", "Audit logs", "Uptime SLA"],
        cta: "Contact Sales",
        popular: false
    }
];

export default function Pricing() {
    return (
        <section id="pricing" className="py-24 bg-secondary/10">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-6">
                        Simple, transparent pricing
                    </h2>
                    <p className="text-muted-foreground text-lg">
                        Start for free, scale when you need to.
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                    {tiers.map((tier) => (
                        <div
                            key={tier.name}
                            className={cn(
                                "relative p-8 rounded-3xl border bg-background flex flex-col",
                                tier.popular ? "border-primary shadow-2xl scale-105 z-10" : "border-border shadow-sm"
                            )}
                        >
                            {tier.popular && (
                                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary text-primary-foreground text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                                    Most Popular
                                </div>
                            )}
                            <h3 className="text-xl font-bold mb-2">{tier.name}</h3>
                            <div className="text-4xl font-bold mb-2">{tier.price}<span className="text-lg text-muted-foreground font-normal">/mo</span></div>
                            <p className="text-muted-foreground mb-8 text-sm">{tier.description}</p>

                            <ul className="space-y-4 mb-8 flex-1">
                                {tier.features.map((f) => (
                                    <li key={f} className="flex items-start text-sm">
                                        <Check className="w-4 h-4 text-primary mr-2 mt-0.5" />
                                        {f}
                                    </li>
                                ))}
                            </ul>

                            <Link
                                href="#"
                                className={cn(
                                    "w-full py-3 rounded-lg text-sm font-medium text-center transition-colors",
                                    tier.popular
                                        ? "bg-primary text-primary-foreground hover:bg-primary/90"
                                        : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                                )}
                            >
                                {tier.cta}
                            </Link>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
