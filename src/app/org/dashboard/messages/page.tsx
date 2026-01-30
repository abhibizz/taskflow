"use client";

import {
    Search,
    Plus,
    Hash,
    MoreVertical,
    Phone,
    Video,
    Smile,
    Paperclip,
    Send
} from "lucide-react";

export default function MessagesPage() {
    return (
        <div className="flex h-[calc(100vh-8rem)] rounded-xl border border-white/5 bg-zinc-900 overflow-hidden">
            {/* Sidebar */}
            <div className="w-80 border-r border-white/5 flex flex-col">
                <div className="p-4 border-b border-white/5">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                        <input type="text" placeholder="Search messages..." className="w-full bg-black/20 border border-white/5 rounded-lg pl-9 pr-4 py-2 text-sm text-white focus:outline-none focus:border-indigo-500/50" />
                    </div>
                </div>

                <div className="flex-1 overflow-y-auto p-2 space-y-6">
                    {/* Channels */}
                    <div>
                        <div className="px-3 mb-2 flex justify-between items-center text-xs font-bold text-zinc-500 uppercase tracking-wider">
                            <span>Channels</span>
                            <Plus className="w-3 h-3 cursor-pointer hover:text-white" />
                        </div>
                        <div className="space-y-0.5">
                            {["general", "design-team", "marketing", "random"].map(channel => (
                                <button key={channel} className={`w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm ${channel === "design-team" ? "bg-indigo-500/10 text-indigo-400" : "text-zinc-400 hover:bg-white/5 hover:text-white"}`}>
                                    <Hash className="w-4 h-4 opacity-50" /> {channel}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* DMs */}
                    <div>
                        <div className="px-3 mb-2 flex justify-between items-center text-xs font-bold text-zinc-500 uppercase tracking-wider">
                            <span>Direct Messages</span>
                            <Plus className="w-3 h-3 cursor-pointer hover:text-white" />
                        </div>
                        <div className="space-y-0.5">
                            {[
                                { name: "Sarah Connor", status: "online" },
                                { name: "John Wick", status: "busy" },
                                { name: "Ellen Ripley", status: "offline" }
                            ].map((user, i) => (
                                <button key={i} className="w-full flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-white/5 transition-colors group">
                                    <div className="relative">
                                        <div className="w-2 h-2 rounded-full bg-indigo-500"></div>
                                        <div className={`absolute top-0 right-0 w-2 h-2 rounded-full border-2 border-zinc-900 ${user.status === "online" ? "bg-emerald-500" : user.status === "busy" ? "bg-red-500" : "bg-zinc-500"
                                            }`}></div>
                                    </div>
                                    <span className="text-sm text-zinc-400 group-hover:text-white">{user.name}</span>
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Chat Area */}
            <div className="flex-1 flex flex-col bg-black/20">
                {/* Header */}
                <div className="h-16 border-b border-white/5 flex items-center justify-between px-6">
                    <div className="flex items-center gap-2">
                        <Hash className="w-5 h-5 text-zinc-400" />
                        <h3 className="font-bold text-white">design-team</h3>
                        <span className="text-sm text-zinc-500 ml-2">Topic: Mobile App Revamp</span>
                    </div>
                    <div className="flex items-center gap-4 text-zinc-400">
                        <Phone className="w-5 h-5 cursor-pointer hover:text-white" />
                        <Video className="w-5 h-5 cursor-pointer hover:text-white" />
                        <MoreVertical className="w-5 h-5 cursor-pointer hover:text-white" />
                    </div>
                </div>

                {/* Messages */}
                <div className="flex-1 overflow-y-auto p-6 space-y-6">
                    {[1, 2, 3].map((i) => (
                        <div key={i} className="flex gap-4 group">
                            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 shrink-0"></div>
                            <div>
                                <div className="flex items-baseline gap-2 mb-1">
                                    <span className="font-bold text-white text-sm">Sarah Connor</span>
                                    <span className="text-xs text-zinc-500">10:4{i} AM</span>
                                </div>
                                <p className="text-zinc-300 text-sm leading-relaxed">
                                    Hey team, I just pushed the new figma designs for the dashboard. Let me know what you think about the new gradient cards! 🎨
                                </p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Input */}
                <div className="p-4 border-t border-white/5">
                    <div className="bg-zinc-900 border border-white/5 rounded-xl p-2 flex items-end gap-2">
                        <button className="p-2 text-zinc-400 hover:text-white hover:bg-white/5 rounded-lg transition-colors">
                            <Plus className="w-5 h-5" />
                        </button>
                        <textarea
                            placeholder="Message #design-team"
                            className="flex-1 bg-transparent border-none focus:ring-0 text-white placeholder:text-zinc-600 resize-none h-10 py-2 max-h-32 text-sm"
                        />
                        <div className="flex gap-1 pb-1">
                            <button className="p-2 text-zinc-400 hover:text-white hover:bg-white/5 rounded-lg transition-colors">
                                <Smile className="w-5 h-5" />
                            </button>
                            <button className="p-2 text-zinc-400 hover:text-white hover:bg-white/5 rounded-lg transition-colors">
                                <Paperclip className="w-5 h-5" />
                            </button>
                            <button className="p-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg transition-colors ml-1">
                                <Send className="w-4 h-4" />
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
