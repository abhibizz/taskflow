"use client";

import ChatList from "@/components/org/widgets/ChatList";
import { MessageSquare, Search, Phone, Video, MoreVertical, Paperclip, Send, Mic } from "lucide-react";

export default function AdminMessages() {
    return (
        <div className="h-[calc(100vh-120px)] flex flex-col animate-in fade-in duration-700">
            <div className="mb-4">
                <h1 className="text-3xl font-bold tracking-tight text-white mb-2">Messages</h1>
                <p className="text-zinc-400">Secure internal communication.</p>
            </div>

            <div className="flex-1 grid grid-cols-1 lg:grid-cols-4 gap-6 min-h-0">
                {/* Sidebar */}
                <div className="hidden lg:flex flex-col rounded-2xl bg-zinc-900 border border-white/5 overflow-hidden shadow-xl">
                    <div className="p-4 border-b border-white/5 bg-zinc-900/50 backdrop-blur">
                        <div className="relative group">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500 group-focus-within:text-indigo-400 transition-colors" />
                            <input className="w-full bg-black/40 border border-white/5 rounded-xl pl-10 p-2.5 text-sm text-white placeholder-zinc-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 transition-all" placeholder="Search chats..." />
                        </div>
                    </div>
                    <div className="flex-1 overflow-y-auto">
                        <ChatList />
                    </div>
                </div>

                {/* Main Chat Area */}
                <div className="col-span-1 lg:col-span-3 rounded-2xl bg-zinc-900 border border-white/5 flex flex-col shadow-xl overflow-hidden relative">
                    {/* Chat Header */}
                    <div className="p-4 border-b border-white/5 flex justify-between items-center bg-zinc-900/90 backdrop-blur z-10">
                        <div className="flex items-center gap-3">
                            <div className="relative">
                                <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center text-sm font-bold text-white">AC</div>
                                <div className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 border-2 border-zinc-900 rounded-full"></div>
                            </div>
                            <div>
                                <h3 className="font-bold text-white text-sm">Alice Chen</h3>
                                <p className="text-xs text-emerald-400 flex items-center gap-1">Online</p>
                            </div>
                        </div>
                        <div className="flex gap-2">
                            <button className="p-2 hover:bg-white/5 rounded-full text-zinc-400 hover:text-white transition-colors"><Phone className="w-5 h-5" /></button>
                            <button className="p-2 hover:bg-white/5 rounded-full text-zinc-400 hover:text-white transition-colors"><Video className="w-5 h-5" /></button>
                            <button className="p-2 hover:bg-white/5 rounded-full text-zinc-400 hover:text-white transition-colors"><MoreVertical className="w-5 h-5" /></button>
                        </div>
                    </div>

                    {/* Messages Body */}
                    <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-gradient-to-b from-black/20 to-transparent">
                        <div className="flex justify-center">
                            <span className="text-xs font-bold text-zinc-500 bg-white/5 px-3 py-1 rounded-full">Today</span>
                        </div>

                        {/* Received */}
                        <div className="flex items-end gap-3">
                            <div className="w-8 h-8 rounded-full bg-zinc-800 flex-shrink-0 mb-1"></div>
                            <div className="space-y-1">
                                <div className="bg-zinc-800 px-4 py-2.5 rounded-2xl rounded-bl-sm text-zinc-200 text-sm max-w-md shadow-sm border border-white/5">
                                    Hey, have you reviewed the new designs for the Admin dashboard?
                                </div>
                                <div className="text-[10px] text-zinc-500 ml-1">10:42 AM</div>
                            </div>
                        </div>

                        {/* Sent */}
                        <div className="flex items-end gap-3 justify-end">
                            <div className="space-y-1 flex flex-col items-end">
                                <div className="bg-indigo-600 px-4 py-2.5 rounded-2xl rounded-br-sm text-white text-sm max-w-md shadow-lg shadow-indigo-600/10">
                                    Yes! I just pushed the updates. The glassmorphism cards look great.
                                </div>
                                <div className="text-[10px] text-zinc-500 mr-1 flex items-center gap-1">10:45 AM • Read</div>
                            </div>
                            <div className="w-8 h-8 rounded-full bg-zinc-700 flex-shrink-0 mb-1"></div>
                        </div>

                        {/* Received */}
                        <div className="flex items-end gap-3">
                            <div className="w-8 h-8 rounded-full bg-zinc-800 flex-shrink-0 mb-1"></div>
                            <div className="space-y-1">
                                <div className="bg-zinc-800 px-4 py-2.5 rounded-2xl rounded-bl-sm text-zinc-200 text-sm max-w-md shadow-sm border border-white/5">
                                    Awesome! I&apos;ll check the staging environment in a bit. 🚀
                                </div>
                                <div className="text-[10px] text-zinc-500 ml-1">10:46 AM</div>
                            </div>
                        </div>
                    </div>

                    {/* Input Area */}
                    <div className="p-4 border-t border-white/5 bg-zinc-900/90 backdrop-blur">
                        <div className="flex items-center gap-2 bg-black/40 border border-white/10 rounded-xl p-2 focus-within:ring-1 focus-within:ring-indigo-500/50 focus-within:border-indigo-500/50 transition-all">
                            <button className="p-2 hover:bg-white/10 rounded-lg text-zinc-400 hover:text-white transition-colors transform hover:rotate-12"><Paperclip className="w-5 h-5" /></button>
                            <input className="flex-1 bg-transparent border-none text-sm text-white placeholder-zinc-500 focus:outline-none px-2" placeholder="Type a message..." />
                            <button className="p-2 hover:bg-white/10 rounded-lg text-zinc-400 hover:text-white transition-colors"><Mic className="w-5 h-5" /></button>
                            <button className="p-2 bg-indigo-600 hover:bg-indigo-500 rounded-lg text-white shadow-lg shadow-indigo-600/20 transition-all transform hover:scale-105 active:scale-95"><Send className="w-4 h-4" /></button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
