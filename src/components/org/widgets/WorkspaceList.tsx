"use client";

const SPACES = [
    { name: "Dstudio space", letter: "D" },
    { name: "Team Space", letter: "T" },
    { name: "CO Space", letter: "C" },
];

export default function WorkspaceList() {
    return (
        <div>
            <h3 className="text-lg font-bold text-white mb-4 px-1">Workspace</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {SPACES.map((space, i) => (
                    <div key={i} className="flex items-center gap-3 p-4 rounded-xl bg-zinc-900 border border-white/5 hover:border-white/10 transition-colors cursor-pointer">
                        <div className="w-10 h-10 rounded-lg bg-zinc-800 flex items-center justify-center text-lg font-bold text-zinc-400">
                            {space.letter}
                        </div>
                        <div>
                            <div className="text-[10px] text-zinc-500 uppercase tracking-wider font-bold mb-0.5">Workspace</div>
                            <div className="font-bold text-white text-sm">{space.name}</div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
