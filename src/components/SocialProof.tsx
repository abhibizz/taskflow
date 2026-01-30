export default function SocialProof() {
    return (
        <section className="py-12 border-y border-white/5 bg-white/5">
            <div className="container mx-auto px-6 text-center">
                <p className="text-sm font-medium text-muted-foreground mb-8 uppercase tracking-widest">
                    Trusted by innovative teams
                </p>
                <div className="flex flex-wrap items-center justify-center gap-12 md:gap-20 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
                    {/* Acme Corp */}
                    <svg className="h-8 text-foreground" viewBox="0 0 100 30" fill="currentColor">
                        <path d="M10,25 L15,5 L20,25 M5,15 L25,15" stroke="currentColor" strokeWidth="3" fill="none" />
                        <text x="35" y="22" fontFamily="sans-serif" fontWeight="bold" fontSize="20">ACME</text>
                    </svg>

                    {/* Global Tech */}
                    <svg className="h-8 text-foreground" viewBox="0 0 120 30" fill="currentColor">
                        <circle cx="15" cy="15" r="10" stroke="currentColor" strokeWidth="3" fill="none" />
                        <text x="35" y="22" fontFamily="sans-serif" fontWeight="bold" fontSize="18">Global</text>
                    </svg>

                    {/* Nebula */}
                    <svg className="h-8 text-foreground" viewBox="0 0 110 30" fill="currentColor">
                        <path d="M10,15 Q20,5 30,15 T50,15" stroke="currentColor" strokeWidth="3" fill="none" />
                        <text x="60" y="22" fontFamily="sans-serif" fontWeight="bold" fontSize="18">Nebula</text>
                    </svg>

                    {/* Vertex */}
                    <svg className="h-8 text-foreground" viewBox="0 0 100 30" fill="currentColor">
                        <path d="M5,25 L15,5 L25,25" stroke="currentColor" strokeWidth="3" fill="none" />
                        <text x="35" y="22" fontFamily="sans-serif" fontWeight="bold" fontSize="18">Vertex</text>
                    </svg>

                    {/* Trie */}
                    <svg className="h-9 text-foreground" viewBox="0 0 100 30" fill="currentColor">
                        <rect x="5" y="5" width="20" height="20" rx="5" stroke="currentColor" strokeWidth="3" fill="none" />
                        <text x="35" y="22" fontFamily="sans-serif" fontWeight="bold" fontSize="18">Trie</text>
                    </svg>

                </div>
            </div>
        </section>
    );
}
