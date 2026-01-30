import { Layers, Users, TrendingUp } from "lucide-react";

export default function HowItWorks() {
    const steps = [
        {
            icon: Layers,
            title: "1. Create Workspace",
            description: "Set up your organization's hierarchy and define project spaces in seconds.",
        },
        {
            icon: Users,
            title: "2. Assign & Collaborate",
            description: "Delegate tasks to specific roles (Manager, Doer) with clear context and constraints.",
        },
        {
            icon: TrendingUp,
            title: "3. Track Velocity",
            description: "Watch projects move across the board with real-time analytics and automated reports.",
        },
    ];

    return (
        <section className="py-24 bg-background">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">
                        Workflow in 3 Simple Steps
                    </h2>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {steps.map((step, index) => (
                        <div key={index} className="relative flex flex-col items-center text-center p-6 group cursor-default">
                            {index !== steps.length - 1 && (
                                <div className="hidden md:block absolute top-12 left-1/2 w-full h-px bg-gradient-to-r from-primary/50 to-transparent -z-10" />
                            )}
                            <div className="w-16 h-16 rounded-2xl bg-secondary flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg group-hover:shadow-primary/20 bg-gradient-to-br from-secondary to-background border border-border">
                                <step.icon className="w-8 h-8 text-primary" />
                            </div>
                            <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                            <p className="text-muted-foreground leading-relaxed max-w-xs">{step.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
