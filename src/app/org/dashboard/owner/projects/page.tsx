import { getOwnerProjects } from "@/actions/organization";
import ProjectKPICards from "@/components/org/owner/projects/ProjectKPICards";
import ProjectList from "@/components/org/owner/projects/ProjectList";
import ProjectAnalytics from "@/components/org/owner/projects/ProjectAnalytics";
import { Plus } from "lucide-react";

export default async function OwnerProjectsPage() {
    const { projects, kpis } = await getOwnerProjects();

    return (
        <div className="space-y-8 animate-in fade-in duration-700 pb-10">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-white mb-2">Projects</h1>
                    <p className="text-zinc-400">Manage all company projects, budgets, and timelines.</p>
                </div>
                <div className="flex gap-3">
                    <button className="px-4 py-2 rounded-lg bg-zinc-800 text-white font-medium border border-white/5 hover:bg-zinc-700 transition-colors">
                        Export Report
                    </button>
                    <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-indigo-600 text-white font-medium hover:bg-indigo-500 transition-colors shadow-lg shadow-indigo-500/20">
                        <Plus className="w-5 h-5" /> Create Project
                    </button>
                </div>
            </div>

            {/* KPI Cards */}
            <ProjectKPICards kpis={kpis} />

            {/* Analytics Overview */}
            <ProjectAnalytics />

            {/* Project List */}
            <div className="space-y-4">
                <h2 className="text-xl font-bold text-white">All Projects</h2>
                <ProjectList projects={projects} />
            </div>
        </div>
    );
}
