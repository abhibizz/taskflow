"use client";

import { Heart, LayoutTemplate, Search, FileText } from "lucide-react";

const PROJECTS = [
    { name: "Website design", category: "Design project", desc: "Discover a seamless blend of creativity and efficiency", icon: LayoutTemplate, color: "text-zinc-400" },
    { name: "SEO project 2024", category: "Business Project", desc: "Discover a seamless blend of creativity and efficiency", icon: Search, color: "text-emerald-400" },
    { name: "Plan in 2024", category: "Personal Project", desc: "Discover a seamless blend of creativity and efficiency", icon: FileText, color: "text-pink-400" },
];

export default function RecentProjects() {
    return (
        <div className="mb-8">
            <div className="flex justify-between items-center mb-4 px-1">
                <h3 className="text-lg font-bold text-white">Recently Visit</h3>
                <button className="text-sm text-zinc-500 hover:text-white transition-colors">See board</button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {PROJECTS.map((project, i) => (
                    <div key={i} className="bg-zinc-900 rounded-2xl p-4 border border-white/5 hover:border-white/10 transition-colors group">
                        {/* Mock Thumbnail Area */}
                        <div className="h-32 bg-black/40 rounded-xl mb-4 relative overflow-hidden flex items-center justify-center">
                            <div className={`w-12 h-12 rounded-full bg-white/5 flex items-center justify-center ${project.color}`}>
                                <project.icon className="w-6 h-6" />
                            </div>
                            <button className="absolute top-3 right-3 p-1.5 rounded-full bg-black/20 text-zinc-500 hover:text-red-500 transition-colors">
                                <Heart className="w-4 h-4" />
                            </button>
                        </div>

                        <div className={`text-[10px] font-bold uppercase tracking-wider mb-2 inline-block px-2 py-1 rounded ${i === 0 ? "bg-zinc-800 text-zinc-400" :
                                i === 1 ? "bg-emerald-500/10 text-emerald-400" :
                                    "bg-pink-500/10 text-pink-400"
                            }`}>
                            {project.category}
                        </div>

                        <h4 className="font-bold text-white mb-1">{project.name}</h4>
                        <p className="text-xs text-zinc-500 leading-relaxed mb-4">
                            {project.desc}
                        </p>
                    </div>
                ))}
            </div>
        </div>
    );
}
