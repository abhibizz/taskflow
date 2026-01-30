"use client"

import { useState } from "react"
import Image from "next/image"
import { toggleMaintenanceMode, updateSystemSettings } from "@/actions/superadmin"

export default function SettingsPage() {

    const [settings, setSettings] = useState({
        platformName: "TaskFlow",
        supportEmail: "support@taskflow.com",
        maintenanceMode: false,
        allowRegistrations: true,
        require2FA: false,
        logoUrl: "",
        smtpHost: "",
        smtpPort: 587,
        apiKey: "sk_live_xxxxxxxxx",
        stripeEnabled: true,
    })

    function updateSetting(key: string, value: any) {
        setSettings(prev => ({ ...prev, [key]: value }))
    }

    async function saveSettings() {
        // Toggle Maintenance Mode
        await toggleMaintenanceMode(settings.maintenanceMode);

        // Save other settings
        await updateSystemSettings({
            platformName: settings.platformName,
            supportEmail: settings.supportEmail,
            allowRegistrations: settings.allowRegistrations,
            require2FA: settings.require2FA,
            logoUrl: settings.logoUrl,
            smtpHost: settings.smtpHost,
            smtpPort: settings.smtpPort,
            apiKey: settings.apiKey,
            stripeEnabled: settings.stripeEnabled
        });

        alert("Settings Saved Successfully!")
    }

    async function handleLogoUpload(e: any) {
        const file = e.target.files?.[0]
        if (!file) return

        // Fake upload demo — replace with Supabase / S3 / Cloudinary later
        const previewUrl = URL.createObjectURL(file)

        setSettings(prev => ({
            ...prev,
            logoUrl: previewUrl
        }))
    }

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold tracking-tight mb-2">Platform Settings</h1>
                <p className="text-zinc-400">Manage global system configuration, security, and integrations.</p>
            </div>

            {/* GENERAL SETTINGS */}
            <section className="bg-zinc-900 p-6 rounded-xl border border-white/5">
                <h2 className="text-lg font-semibold mb-4 text-white">General</h2>

                <div className="space-y-4">
                    <div>
                        <label className="text-sm text-zinc-400 mb-1 block">Platform Name</label>
                        <input
                            value={settings.platformName}
                            onChange={(e) => updateSetting("platformName", e.target.value)}
                            className="w-full px-3 py-2 rounded-lg bg-black/50 border border-white/10 text-white focus:outline-none focus:border-indigo-500 transition-colors"
                        />
                    </div>

                    <div>
                        <label className="text-sm text-zinc-400 mb-1 block">Support Email</label>
                        <input
                            value={settings.supportEmail}
                            onChange={(e) => updateSetting("supportEmail", e.target.value)}
                            className="w-full px-3 py-2 rounded-lg bg-black/50 border border-white/10 text-white focus:outline-none focus:border-indigo-500 transition-colors"
                        />
                    </div>
                </div>
            </section>

            {/* BRANDING */}
            <section className="bg-zinc-900 p-6 rounded-xl border border-white/5">
                <h2 className="text-lg font-semibold mb-4 text-white">Branding</h2>

                <label className="text-sm text-zinc-400 mb-2 block">Platform Logo</label>

                <div className="flex items-center gap-6">

                    {/* Logo Preview */}
                    <div className="w-20 h-20 rounded-lg border border-zinc-700 bg-zinc-800 flex items-center justify-center overflow-hidden">
                        {settings.logoUrl ? (
                            <Image unoptimized src={settings.logoUrl} className="object-contain" fill alt="Logo Preview" />
                        ) : (
                            <span className="text-xs text-zinc-500">No Logo</span>
                        )}
                    </div>

                    {/* Upload */}
                    <div>
                        <input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            id="logoUpload"
                            onChange={handleLogoUpload}
                        />

                        <label
                            htmlFor="logoUpload"
                            className="cursor-pointer bg-indigo-600 hover:bg-indigo-500 px-4 py-2 rounded-lg text-sm font-medium text-white transition-colors inline-block"
                        >
                            Upload Logo
                        </label>

                        <p className="text-xs text-zinc-500 mt-2">
                            PNG, JPG, SVG — Max 2MB
                        </p>
                    </div>

                </div>
            </section>

            {/* SECURITY */}
            <section className="bg-zinc-900 p-6 rounded-xl border border-white/5">
                <h2 className="text-lg font-semibold mb-4 text-white">Security</h2>

                <div className="space-y-4">
                    <Toggle
                        label="Require 2FA for Admins"
                        value={settings.require2FA}
                        onChange={(v) => updateSetting("require2FA", v)}
                    />

                    <div className="h-px bg-white/5 my-4" />

                    <Toggle
                        label="Allow New Registrations"
                        value={settings.allowRegistrations}
                        onChange={(v) => updateSetting("allowRegistrations", v)}
                    />
                </div>
            </section>

            {/* EMAIL / SMTP */}
            <section className="bg-zinc-900 p-6 rounded-xl border border-white/5">
                <h2 className="text-lg font-semibold mb-4 text-white">Email (SMTP)</h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label className="text-sm text-zinc-400 mb-1 block">SMTP Host</label>
                        <input
                            value={settings.smtpHost}
                            onChange={(e) => updateSetting("smtpHost", e.target.value)}
                            placeholder="smtp.example.com"
                            className="w-full px-3 py-2 rounded-lg bg-black/50 border border-white/10 text-white focus:outline-none focus:border-indigo-500 transition-colors"
                        />
                    </div>

                    <div>
                        <label className="text-sm text-zinc-400 mb-1 block">SMTP Port</label>
                        <input
                            type="number"
                            value={settings.smtpPort}
                            onChange={(e) => updateSetting("smtpPort", Number(e.target.value))}
                            className="w-full px-3 py-2 rounded-lg bg-black/50 border border-white/10 text-white focus:outline-none focus:border-indigo-500 transition-colors"
                        />
                    </div>
                </div>
            </section>

            {/* API & INTEGRATIONS */}
            <section className="bg-zinc-900 p-6 rounded-xl border border-white/5">
                <h2 className="text-lg font-semibold mb-4 text-white">API & Integrations</h2>

                <div className="space-y-4">
                    <div>
                        <label className="text-sm text-zinc-400 mb-1 block">Stripe API Key</label>
                        <input
                            value={settings.apiKey}
                            onChange={(e) => updateSetting("apiKey", e.target.value)}
                            type="password"
                            className="w-full px-3 py-2 rounded-lg bg-black/50 border border-white/10 text-white focus:outline-none focus:border-indigo-500 transition-colors font-mono text-sm"
                        />
                    </div>

                    <Toggle
                        label="Stripe Billing Integration Enabled"
                        value={settings.stripeEnabled}
                        onChange={(v) => updateSetting("stripeEnabled", v)}
                    />
                </div>
            </section>

            {/* MAINTENANCE */}
            <section className="bg-zinc-900 p-6 rounded-xl border border-red-500/20">
                <h2 className="text-lg font-semibold mb-4 text-red-400">Danger Zone</h2>

                <div className="flex items-center justify-between">
                    <div>
                        <div className="text-white font-medium">Maintenance Mode</div>
                        <p className="text-xs text-zinc-500 mt-1">
                            When enabled, only Super Admins can access the platform.
                        </p>
                    </div>
                    <Toggle
                        label=""
                        value={settings.maintenanceMode}
                        onChange={(v) => updateSetting("maintenanceMode", v)}
                        danger
                    />
                </div>
            </section>

            {/* SAVE BUTTON */}
            <div className="flex justify-end pt-4">
                <button
                    onClick={saveSettings}
                    className="bg-indigo-600 hover:bg-indigo-500 px-8 py-3 rounded-lg text-white font-bold shadow-lg shadow-indigo-500/20 transition-all hover:scale-105"
                >
                    Save Settings
                </button>
            </div>

        </div>
    )
}

/* Toggle Component */
function Toggle({ label, value, onChange, danger = false }: { label: string, value: boolean, onChange: (v: boolean) => void, danger?: boolean }) {
    return (
        <div className="flex justify-between items-center w-full">
            {label && <span className="text-zinc-300 text-sm">{label}</span>}
            <button
                onClick={() => onChange(!value)}
                className={`w-12 h-6 rounded-full transition-colors relative ${value ? (danger ? "bg-red-500" : "bg-indigo-600") : "bg-zinc-700"}`}
            >
                <div className={`absolute top-1 left-1 h-4 w-4 bg-white rounded-full transition-transform ${value ? "translate-x-6" : "translate-x-0"}`} />
            </button>
        </div>
    )
}
