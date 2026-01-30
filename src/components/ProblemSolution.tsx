import { X, Check } from "lucide-react";
import { cn } from "@/lib/utils";

export default function ProblemSolution() {
    return (
        <section className="py-24 bg-secondary/5">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">
                        Stop Managing Work in Chaos
                    </h2>
                    <p className="text-xl text-muted-foreground mb-8">It&apos;s tedious, disconnected, and slow.</p>
                    <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                        Spreadsheets, endless email threads, and lost messages are killing your team&apos;s velocity.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
                    {/* Problem Side */}
                    <div className="p-8 rounded-3xl bg-background border border-red-200 dark:border-red-900/30 shadow-sm relative overflow-hidden group">
                        <div className="absolute inset-0 bg-red-500/5 group-hover:bg-red-500/10 transition-colors" />
                        <h3 className="text-xl font-bold mb-6 flex items-center text-red-600 dark:text-red-400">
                            <X className="w-6 h-6 mr-2" /> The Old Way
                        </h3>
                        <ul className="space-y-4">
                            <li className="flex items-start text-muted-foreground">
                                <span className="mr-3 text-red-400 mt-1">•</span>
                                <span>Context switching between 5+ apps just to update status.</span>
                            </li>
                            <li className="flex items-start text-muted-foreground">
                                <span className="mr-3 text-red-400 mt-1">•</span>
                                <span>No visibility into who is working on what.</span>
                            </li>
                            <li className="flex items-start text-muted-foreground">
                                <span className="mr-3 text-red-400 mt-1">•</span>
                                <span>Deadlines missed due to buried notifications.</span>
                            </li>
                        </ul>
                    </div>

                    {/* Solution Side */}
                    <div className="p-8 rounded-3xl bg-background border border-primary/20 shadow-xl relative overflow-hidden group">
                        <div className="absolute inset-0 bg-primary/5 group-hover:bg-primary/10 transition-colors" />
                        <div className="absolute top-0 right-0 p-4 opacity-10">
                            <Check className="w-32 h-32 text-primary" />
                        </div>
                        <h3 className="text-xl font-bold mb-6 flex items-center text-primary">
                            <Check className="w-6 h-6 mr-2" /> The TaskFlow Way
                        </h3>
                        <ul className="space-y-4 relative z-10">
                            <li className="flex items-start">
                                <div className="mr-3 mt-1 bg-primary/10 rounded-full p-1 text-primary">
                                    <Check className="w-3 h-3" />
                                </div>
                                <span>Centralized command center for all workflows.</span>
                            </li>
                            <li className="flex items-start">
                                <div className="mr-3 mt-1 bg-primary/10 rounded-full p-1 text-primary">
                                    <Check className="w-3 h-3" />
                                </div>
                                <span>Role-based dashboards that show only what matters.</span>
                            </li>
                            <li className="flex items-start">
                                <div className="mr-3 mt-1 bg-primary/10 rounded-full p-1 text-primary">
                                    <Check className="w-3 h-3" />
                                </div>
                                <span>Automated updates and smart deadline integrity.</span>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
}
