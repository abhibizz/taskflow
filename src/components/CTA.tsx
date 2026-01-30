import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function CTA() {
    return (
        <section className="py-24 bg-primary text-primary-foreground relative overflow-hidden">
            {/* Abstract Background Design */}
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-white/10 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2 pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-black/10 rounded-full blur-[80px] translate-y-1/2 -translate-x-1/2 pointer-events-none" />

            <div className="container mx-auto px-6 text-center relative z-10">
                <h2 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight">
                    Ready to ship faster?
                </h2>
                <p className="text-xl md:text-2xl text-primary-foreground/80 mb-10 max-w-2xl mx-auto">
                    Join 10,000+ teams who have switched to TaskFlow for better focus and clarity.
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                    <Link
                        href="/signup"
                        className="h-14 px-8 rounded-full bg-background text-foreground font-bold text-lg flex items-center justify-center hover:bg-zinc-100 transition-all hover:scale-105 shadow-xl"
                    >
                        Get Started Free <ArrowRight className="ml-2 w-5 h-5" />
                    </Link>
                    <Link
                        href="/demo"
                        className="h-14 px-8 rounded-full border-2 border-primary-foreground text-primary-foreground font-bold text-lg flex items-center justify-center hover:bg-primary-foreground/10 transition-all"
                    >
                        Talk to Sales
                    </Link>
                </div>

                <p className="mt-8 text-sm text-primary-foreground/60">
                    No credit card required. Free 14-day trial on Pro plans.
                </p>
            </div>
        </section>
    );
}
