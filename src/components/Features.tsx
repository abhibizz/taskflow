import { cn } from "@/lib/utils";
import { Kanban, Zap, Shield, BarChart3, Users2, Workflow } from "lucide-react";

const features = [
    {
        title: "Smart Task Management",
        description: "Tasks that understand context. Auto-prioritization based on deadlines and team load.",
        icon: Kanban,
        className: "md:col-span-2",
    },
    {
        title: "Workflow Automation",
        description: "Connect triggers to actions. When status changes, notify stakeholders instantly.",
        icon: Workflow,
        className: "md:col-span-1",
    },
    {
        title: "Real-time Collaboration",
        description: "Comment, mention, and attach files directly on tasks. No more email threads.",
        icon: Users2,
        className: "md:col-span-1",
    },
    {
        title: "Deep Analytics",
        description: "Visualize team velocity, burndown charts, and individual performance metrics.",
        icon: BarChart3,
        className: "md:col-span-2",
    },
    {
        title: "Role-Based Access",
        description: "Granular control for Admins, Managers, and Doers. Everyone sees exactly what they need.",
        icon: Shield,
        className: "md:col-span-3",
    },
];

export default function Features() {
    return (
        <section id="features" className="py-24 bg-secondary/5">
            <div className="container mx-auto px-6">
                <div className="mb-16 max-w-2xl">
                    <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-6">
                        Everything you need to <span className="text-gradient">ship faster</span>.
                    </h2>
                    <p className="text-muted-foreground text-lg">
                        Purpose-built for high-performance teams. Simple on the surface, powerful underneath.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {features.map((feature, i) => (
                        <div
                            key={i}
                            className={cn(
                                "p-8 rounded-3xl bg-background border border-white/5 hover:border-primary/20 transition-all duration-300 hover:shadow-xl group",
                                feature.className
                            )}
                        >
                            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-6 text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                                <feature.icon className="w-6 h-6" />
                            </div>
                            <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                            <p className="text-muted-foreground">{feature.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
