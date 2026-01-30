"use client";

const CHATS = [
    { name: "Annette Black", msg: "Hey, have you seen the latest updates?", time: "06.00 pm", img: "https://i.pravatar.cc/150?u=1" },
    { name: "Courtney Henry", msg: "Definitely! And the color scheme is...", time: "09.00 pm", img: "https://i.pravatar.cc/150?u=2" },
    { name: "Robert Fox", msg: "I'll upload the files by tonight.", time: "11.00 am", img: "https://i.pravatar.cc/150?u=3" },
    { name: "Devon Lane", msg: "Can we reschedule the meeting?", time: "01.00 pm", img: "https://i.pravatar.cc/150?u=4" },
];

export default function ChatList() {
    return (
        <div className="bg-zinc-900 rounded-2xl p-6 border border-white/5">
            <h3 className="text-lg font-bold text-white mb-6">New Chat</h3>
            <div className="space-y-6">
                {CHATS.map((chat, i) => (
                    <div key={i} className="flex gap-3 items-start group cursor-pointer">
                        {/* Avatar Placeholder since external images might fail */}
                        <div className="w-10 h-10 rounded-xl bg-zinc-800 shrink-0 overflow-hidden relative">
                            {/* Fallback visual */}
                            <div className="absolute inset-0 flex items-center justify-center text-xs font-bold text-zinc-500">
                                {chat.name.charAt(0)}
                            </div>
                        </div>
                        <div className="flex-1 min-w-0">
                            <div className="flex justify-between items-baseline mb-0.5">
                                <h4 className="text-sm font-bold text-white truncate group-hover:text-indigo-400 transition-colors">{chat.name}</h4>
                                <span className="text-[10px] text-zinc-500 shrink-0">{chat.time}</span>
                            </div>
                            <p className="text-xs text-zinc-500 truncate">{chat.msg}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
