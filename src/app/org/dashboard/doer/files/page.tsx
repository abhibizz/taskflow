"use client";

import { FileText, Download, MoreVertical, Folder } from "lucide-react";

export default function DoerFiles() {
    const files = [
        { name: "Project_Specs.pdf", type: "PDF", size: "2.4 MB", date: "Oct 24, 2024" },
        { name: "Design_Assets.zip", type: "ZIP", size: "156 MB", date: "Oct 23, 2024" },
        { name: "Meeting_Notes.docx", type: "DOC", size: "15 KB", date: "Oct 22, 2024" },
        { name: "Logo_Final.png", type: "IMG", size: "1.2 MB", date: "Oct 20, 2024" },
    ];

    return (
        <div className="space-y-6 animate-in fade-in duration-700">
            <div>
                <h1 className="text-3xl font-bold tracking-tight text-white mb-2">Files</h1>
                <p className="text-zinc-400">Access shared resources and documents.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="p-4 rounded-xl bg-indigo-600/10 border border-indigo-600/20 flex flex-col items-center justify-center text-center hover:bg-indigo-600/20 transition-colors cursor-pointer h-32">
                    <Folder className="w-8 h-8 text-indigo-400 mb-2" />
                    <span className="font-bold text-white text-sm">Shared Drive</span>
                </div>
                <div className="p-4 rounded-xl bg-zinc-900 border border-white/5 flex flex-col items-center justify-center text-center hover:bg-zinc-800 transition-colors cursor-pointer h-32">
                    <Folder className="w-8 h-8 text-zinc-500 mb-2" />
                    <span className="font-bold text-zinc-300 text-sm">Personal</span>
                </div>
            </div>

            <div className="rounded-xl border border-white/5 bg-zinc-900 overflow-hidden">
                <table className="w-full text-left text-sm">
                    <thead className="bg-white/5 text-zinc-400">
                        <tr>
                            <th className="px-6 py-4 font-medium">Name</th>
                            <th className="px-6 py-4 font-medium">Type</th>
                            <th className="px-6 py-4 font-medium">Date</th>
                            <th className="px-6 py-4 font-medium text-right">Size</th>
                            <th className="px-6 py-4 font-medium text-right">Action</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5 text-zinc-300">
                        {files.map((file, i) => (
                            <tr key={i} className="hover:bg-white/5 transition-colors">
                                <td className="px-6 py-4 flex items-center gap-3 font-medium text-white">
                                    <FileText className="w-4 h-4 text-zinc-500" />
                                    {file.name}
                                </td>
                                <td className="px-6 py-4"><span className="text-xs bg-zinc-800 px-2 py-1 rounded text-zinc-400">{file.type}</span></td>
                                <td className="px-6 py-4 text-zinc-500">{file.date}</td>
                                <td className="px-6 py-4 text-right font-mono text-zinc-500">{file.size}</td>
                                <td className="px-6 py-4 text-right">
                                    <div className="flex justify-end gap-2">
                                        <button className="p-1 hover:text-white text-zinc-500"><Download className="w-4 h-4" /></button>
                                        <button className="p-1 hover:text-white text-zinc-500"><MoreVertical className="w-4 h-4" /></button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
