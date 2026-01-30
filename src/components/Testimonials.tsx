import Image from "next/image";

const testimonials = [
    {
        quote: "TaskFlow completely changed how we ship product. It's the only tool that actually keeps up with our velocity.",
        author: "Sarah Jen",
        role: "CTO at TechStart",
        handle: "@sarahjen_cto"
    },
    {
        quote: "Finally, a PM tool that doesn't feel like a chore. The automation features alone saved us 20 hours a week.",
        author: "Mike Ross",
        role: "Product Lead at FlowCore",
        handle: "@mikeross_pm"
    },
    {
        quote: "The role-based dashboards are a game changer. Clients see what they need, devs see what they need. Zero confusion.",
        author: "Elena Fisher",
        role: "Director of Ops at AgencyOne",
        handle: "@elenafisher_ops"
    }
];

export default function Testimonials() {
    return (
        <section className="py-24 bg-background">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-6">
                        Loved by builders
                    </h2>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {testimonials.map((t, i) => (
                        <div key={i} className="p-8 rounded-3xl bg-card border border-border shadow-sm hover:shadow-md transition-shadow">
                            <div className="flex items-center gap-1 mb-6 text-yellow-500">
                                {"★★★★★"}
                            </div>
                            <p className="text-lg font-medium leading-relaxed mb-8 text-foreground">
                                &quot;{t.quote}&quot;
                            </p>
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center font-bold text-primary">
                                    {t.author[0]}
                                </div>
                                <div>
                                    <div className="font-bold text-sm">{t.author}</div>
                                    <div className="text-xs text-muted-foreground">{t.role}</div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
