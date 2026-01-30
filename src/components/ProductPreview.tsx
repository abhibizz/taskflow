import { Play } from "lucide-react";

export default function ProductPreview() {
    return (
        <section className="py-24 bg-zinc-950 text-white overflow-hidden relative">
            {/* Background rays */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-[1200px] bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/20 via-zinc-950/0 to-zinc-950 pointer-events-none" />

            <div className="container mx-auto px-6 text-center relative z-10">
                <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-8">
                    See TaskFlow in Action
                </h2>

                <div className="relative max-w-5xl mx-auto rounded-2xl overflow-hidden shadow-2xl border border-white/10 group cursor-pointer bg-zinc-900/50">
                    {/* Fake video player UI */}
                    <div className="aspect-[16/9] flex items-center justify-center bg-zinc-900 relative">
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-60" />

                        {/* Play Button */}
                        <div className="w-20 h-20 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center border border-white/20 group-hover:scale-110 transition-transform duration-300 z-20">
                            <Play className="w-8 h-8 text-white fill-white ml-1" />
                        </div>

                        <p className="absolute bottom-8 left-8 text-lg font-medium text-white z-20">
                            Walkthrough: Automating a Marketing Sprint (2:14)
                        </p>
                    </div>
                </div>

                <div className="mt-12 flex justify-center">
                    <button className="text-muted-foreground hover:text-white transition-colors flex items-center text-sm">
                        Watch full product tour <span className="ml-1">→</span>
                    </button>
                </div>
            </div>
        </section>
    );
}
