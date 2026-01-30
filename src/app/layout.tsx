import type { Metadata } from "next";
import "./globals.css";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
    title: "TaskFlow | The Smartest Way to Manage Work",
    description: "TaskFlow is the all-in-one workspace for your tasks, notes, and projects. Manage your team's work in one place.",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" className="dark">
            <body className={cn("font-sans antialiased min-h-screen bg-background")}>
                {children}
            </body>
        </html>
    );
}
