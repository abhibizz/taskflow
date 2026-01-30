import { Rocket, Building2, Briefcase, Code2, Megaphone, PenTool } from "lucide-react";

const useCases = [
    { title: "Startups", icon: Rocket, users: "Linear, Raycast" },
    { title: "Enterprise", icon: Building2, users: "Boeing, Toyota" },
    { title: "Agencies", icon: Briefcase, users: "Ogilvy, Dept" },
    { title: "Engineering", icon: Code2, users: "DevOps, QA" },
    { title: "Marketing", icon: Megaphone, users: "Growth, Social" },
    { title: "Product", icon: PenTool, users: "Roadmaps, Specs" }
];

export default function UseCases() {
    return (
        <section className="py-24 border-b border-border">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-bold tracking-tight mb-4">
                        Powering teams of all sizes
                    </h2>
                    <p className="text-muted-foreground">
                        From Day 1 startups to Fortune 500 enterprises.
                    </p>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                    {useCases.map((useCase) => (
                        <div key={useCase.title} className="p-6 rounded-2xl bg-secondary/30 hover:bg-secondary/60 transition-colors border border-transparent hover:border-border text-center group cursor-default">
                            <useCase.icon className="w-8 h-8 mx-auto mb-4 text-primary opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all" />
                            <h3 className="font-semibold text-foreground mb-1">{useCase.title}</h3>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
