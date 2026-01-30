"use client";

import AdminSchedule from "@/app/org/dashboard/admin/schedule/page";

// Reuse component
export default function DoerCalendar() {
    return (
        <div className="animate-in fade-in duration-700">
            {/* Override title if needed via props in future, for now standard schedule view */}
            <AdminSchedule />
        </div>
    );
}
