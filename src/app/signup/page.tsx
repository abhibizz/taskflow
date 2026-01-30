"use client";

import Link from "next/link";
import { ArrowRight, User, Mail, Lock, Building2 } from "lucide-react";

export default function SignupPage() {
    return (
        <div className="min-h-screen bg-black flex items-center justify-center p-4">
            {/* Background Effects */}
            <div className="fixed inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-0 right-1/2 translate-x-1/2 w-[800px] h-[500px] bg-purple-500/20 blur-[120px] rounded-full" />
                <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-indigo-500/10 blur-[100px] rounded-full" />
            </div>

            <div className="relative w-full max-w-xl z-10">
                <div className="mb-8 text-center">
                    <div className="w-12 h-12 bg-indigo-600 rounded-xl flex items-center justify-center mx-auto mb-4 shadow-xl shadow-indigo-600/20">
                        <span className="text-white font-bold text-xl">TF</span>
                    </div>
                    <h1 className="text-3xl font-bold text-white mb-2">Start Your Free Trial</h1>
                    <p className="text-zinc-400">Join thousands of high-performing teams.</p>
                </div>

                <div className="bg-zinc-900/50 backdrop-blur-xl border border-white/10 p-8 rounded-2xl shadow-2xl">
                    <form className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <label className="text-xs font-bold text-zinc-500 uppercase">First Name</label>
                                <div className="relative">
                                    <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                                    <input type="text" className="w-full bg-black/40 border border-white/10 rounded-lg pl-10 pr-4 py-3 text-white focus:outline-none focus:border-indigo-500 transition-colors placeholder-zinc-600" placeholder="John" />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs font-bold text-zinc-500 uppercase">Last Name</label>
                                <div className="relative">
                                    <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                                    <input type="text" className="w-full bg-black/40 border border-white/10 rounded-lg pl-10 pr-4 py-3 text-white focus:outline-none focus:border-indigo-500 transition-colors placeholder-zinc-600" placeholder="Doe" />
                                </div>
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-xs font-bold text-zinc-500 uppercase">Work Email</label>
                            <div className="relative">
                                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                                <input type="email" className="w-full bg-black/40 border border-white/10 rounded-lg pl-10 pr-4 py-3 text-white focus:outline-none focus:border-indigo-500 transition-colors placeholder-zinc-600" placeholder="name@company.com" />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-xs font-bold text-zinc-500 uppercase">Organization Name</label>
                            <div className="relative">
                                <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                                <input type="text" className="w-full bg-black/40 border border-white/10 rounded-lg pl-10 pr-4 py-3 text-white focus:outline-none focus:border-indigo-500 transition-colors placeholder-zinc-600" placeholder="Acme Inc." />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-xs font-bold text-zinc-500 uppercase">Password</label>
                            <div className="relative">
                                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                                <input type="password" className="w-full bg-black/40 border border-white/10 rounded-lg pl-10 pr-4 py-3 text-white focus:outline-none focus:border-indigo-500 transition-colors placeholder-zinc-600" placeholder="Create a strong password" />
                            </div>
                        </div>

                        <div className="pt-2">
                            <Link href="/org/dashboard/owner" className="block w-full">
                                <button type="button" className="w-full bg-white hover:bg-zinc-200 text-black font-bold py-3 rounded-lg transition-all transform hover:scale-[1.02] active:scale-[0.98] shadow-lg flex items-center justify-center gap-2">
                                    Create Account <ArrowRight className="w-4 h-4" />
                                </button>
                            </Link>
                        </div>
                    </form>
                    <p className="mt-6 text-xs text-zinc-500 text-center px-8">
                        By clicking &quot;Create Account&quot;, you agree to our Terms of Service and Privacy Policy.
                    </p>
                    <div className="mt-6 pt-6 border-t border-white/5 text-center">
                        <p className="text-sm text-zinc-400">
                            Already have an account?{" "}
                            <Link href="/login" className="text-white font-bold hover:text-indigo-400 transition-colors">
                                Sign In
                            </Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
