import Link from "next/link";
import { ArrowRight, Play } from "lucide-react";

export default function Hero() {
    return (
        <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
            {/* Background Gradient Blob */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-primary/20 rounded-full blur-[120px] -z-10 opacity-50 pointer-events-none" />

            <div className="container mx-auto px-6 text-center">
                <div className="inline-flex items-center rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-sm font-medium text-primary mb-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                    <span className="flex h-2 w-2 rounded-full bg-primary mr-2"></span>
                    New: AI-Powered Workflows
                </div>

                <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-foreground mb-6 max-w-4xl mx-auto leading-tight animate-in fade-in slide-in-from-bottom-8 duration-700 delay-100">
                    The Smartest Way to Manage <br className="hidden md:block" />
                    <span className="text-gradient">Work, Teams, and Deadlines.</span>
                </h1>

                <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 animate-in fade-in slide-in-from-bottom-8 duration-700 delay-200">
                    TaskFlow unifies your tasks, verify workflows, and team collaboration in one powerful platform. Stop juggling tools and start shipping.
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-in fade-in slide-in-from-bottom-8 duration-700 delay-300">
                    <Link
                        href="/signup"
                        className="h-12 px-8 rounded-full bg-primary text-primary-foreground font-medium flex items-center justify-center hover:bg-primary/90 transition-all hover:scale-105 shadow-lg shadow-primary/25"
                    >
                        Start for Free <ArrowRight className="ml-2 w-4 h-4" />
                    </Link>
                    <Link
                        href="/demo"
                        className="h-12 px-8 rounded-full border border-border bg-background text-foreground font-medium flex items-center justify-center hover:bg-accent/50 transition-all hover:border-primary/50 group"
                    >
                        <Play className="mr-2 w-4 h-4 fill-foreground group-hover:text-primary transition-colors" /> View Demo
                    </Link>
                </div>
            </div>
        </section>
    );
}
