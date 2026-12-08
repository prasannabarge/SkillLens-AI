import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ScanSearch, X, ShieldCheck, FileText, Command as CommandIcon } from 'lucide-react'
import { useAuth } from '../../hooks/useAuth'
import { useShell } from '../../App'

const LEGAL_CONTENT = {
    privacy: {
        title: 'Privacy & Resume Handling',
        subtitle: 'How SkillLens AI processes uploaded resume files and user profiles',
        points: [
            'Uploaded PDF, DOCX, DOC, and TXT resumes are parsed solely to extract technical competencies and generate role benchmarks.',
            'Extracted skill vectors, analysis reports, and saved roadmaps are scoped strictly to your authenticated user account.',
            'You can delete individual analysis reports and saved learning roadmaps directly from your Career Dashboard at any time.',
        ],
    },
    terms: {
        title: 'Terms of Service',
        subtitle: 'Platform usage guidelines for SkillLens AI Career Intelligence',
        points: [
            'SkillLens AI provides automated skill extraction, weighted role benchmarking, and learning roadmaps for career guidance.',
            'Match scores reflect alignment against SkillLens competency taxonomies and do not constitute formal hiring guarantees.',
            'Users retain ownership of uploaded resume documents and generated personal learning plans.',
        ],
    },
}

export function Footer() {
    const currentYear = new Date().getFullYear()
    const auth = useAuth()
    const shell = useShell()
    const isAuthenticated = !!auth?.isAuthenticated
    const [activePolicy, setActivePolicy] = useState(null)

    useEffect(() => {
        if (!activePolicy) return undefined
        const onKeyDown = (e) => {
            if (e.key === 'Escape') {
                setActivePolicy(null)
            }
        }
        document.addEventListener('keydown', onKeyDown)
        return () => document.removeEventListener('keydown', onKeyDown)
    }, [activePolicy])

    const roleHref = (roleId) => (isAuthenticated ? `/upload?role=${roleId}` : '/register')

    return (
        <footer className="border-t border-white/[0.08] bg-[#060a12]/95 backdrop-blur-md text-slate-400 text-xs relative">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-14">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10 mb-12">
                    {/* Col 1: Brand */}
                    <div className="space-y-4 lg:col-span-4">
                        <Link to="/" className="inline-flex items-center gap-2.5 group">
                            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center text-white shadow-glow-cyan-sm group-hover:scale-105 transition-transform">
                                <ScanSearch className="w-4 h-4" />
                            </div>
                            <span className="text-base font-bold text-white tracking-tight">
                                SkillLens <span className="text-cyan-400">AI</span>
                            </span>
                        </Link>
                        <p className="text-slate-400 text-xs leading-relaxed max-w-xs">
                            AI-powered career intelligence platform designed to extract skills, benchmark against industry roles, and generate precision learning roadmaps.
                        </p>
                        <div className="flex flex-wrap items-center gap-2.5">
                            <div className="flex items-center gap-2 text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1 rounded-full w-fit">
                                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                                <span className="text-[11px] font-medium">All systems operational</span>
                            </div>
                            {shell?.openCommandPalette && (
                                <button
                                    type="button"
                                    onClick={shell.openCommandPalette}
                                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] text-[11px] text-slate-300 transition-colors"
                                >
                                    <CommandIcon className="w-3 h-3 text-cyan-400" />
                                    <span>Quick search</span>
                                </button>
                            )}
                        </div>
                    </div>

                    {/* Col 2: Product */}
                    <div className="space-y-3 lg:col-span-2">
                        <h4 className="text-[11px] font-mono font-semibold uppercase tracking-wider text-slate-300">Product</h4>
                        <ul className="space-y-2.5">
                            <li>
                                <Link to="/upload" className="hover:text-white transition-colors">Resume Analyzer</Link>
                            </li>
                            <li>
                                <Link to="/dashboard" className="hover:text-white transition-colors">Career Dashboard</Link>
                            </li>
                            <li>
                                <Link to="/upload" className="hover:text-white transition-colors">Skill Gap Benchmark</Link>
                            </li>
                            <li>
                                <Link to="/dashboard" className="hover:text-white transition-colors">Curated Roadmaps</Link>
                            </li>
                        </ul>
                    </div>

                    {/* Col 3: Analysis Roles */}
                    <div className="space-y-3 lg:col-span-3">
                        <h4 className="text-[11px] font-mono font-semibold uppercase tracking-wider text-slate-300">Analysis Roles</h4>
                        <ul className="space-y-2.5">
                            <li>
                                <Link to={roleHref('fullstack-developer')} className="hover:text-white transition-colors">
                                    Full Stack Developer
                                </Link>
                            </li>
                            <li>
                                <Link to={roleHref('devops-engineer')} className="hover:text-white transition-colors">
                                    DevOps &amp; Cloud Architect
                                </Link>
                            </li>
                            <li>
                                <Link to={roleHref('data-scientist')} className="hover:text-white transition-colors">
                                    Data Scientist &amp; ML Engineer
                                </Link>
                            </li>
                            <li>
                                <Link to={roleHref('frontend-developer')} className="hover:text-white transition-colors">
                                    Frontend &amp; Backend Specialist
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Col 4: Trust & Legal */}
                    <div className="space-y-3 lg:col-span-3">
                        <h4 className="text-[11px] font-mono font-semibold uppercase tracking-wider text-slate-300">Security &amp; Privacy</h4>
                        <ul className="space-y-2.5">
                            <li>
                                <button
                                    type="button"
                                    onClick={() => setActivePolicy('privacy')}
                                    className="hover:text-white transition-colors text-left"
                                >
                                    Privacy Policy
                                </button>
                            </li>
                            <li>
                                <button
                                    type="button"
                                    onClick={() => setActivePolicy('terms')}
                                    className="hover:text-white transition-colors text-left"
                                >
                                    Terms of Service
                                </button>
                            </li>
                            <li>
                                <span className="text-slate-400">Scoped Account Persistence</span>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="pt-8 border-t border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-4">
                    <p className="text-slate-400 text-xs">
                        © {currentYear} SkillLens AI. Precision Career Intelligence.
                    </p>
                    <div className="flex items-center gap-4 text-slate-400 text-[11px] font-mono">
                        <span>WCAG 2.2 AA Compliant</span>
                        <span className="text-slate-600">•</span>
                        <span>Enterprise Grade Security</span>
                    </div>
                </div>
            </div>

            {/* Lightweight Privacy / Terms Disclosure Dialog */}
            {activePolicy && LEGAL_CONTENT[activePolicy] && (
                <div
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby="footer-policy-title"
                    className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
                >
                    <div
                        className="fixed inset-0"
                        onClick={() => setActivePolicy(null)}
                    />
                    <div className="relative w-full max-w-lg rounded-2xl bg-[#0f172a] border border-white/10 shadow-2xl p-6 space-y-4 z-10">
                        <div className="flex items-start justify-between gap-4 border-b border-white/[0.07] pb-4">
                            <div className="flex items-center gap-2.5">
                                <div className="w-8 h-8 rounded-lg bg-cyan-500/15 border border-cyan-500/30 flex items-center justify-center text-cyan-300">
                                    {activePolicy === 'privacy' ? <ShieldCheck className="w-4 h-4" /> : <FileText className="w-4 h-4" />}
                                </div>
                                <div>
                                    <h3 id="footer-policy-title" className="text-sm font-semibold text-white">
                                        {LEGAL_CONTENT[activePolicy].title}
                                    </h3>
                                    <p className="text-[11px] text-slate-400">
                                        {LEGAL_CONTENT[activePolicy].subtitle}
                                    </p>
                                </div>
                            </div>
                            <button
                                type="button"
                                onClick={() => setActivePolicy(null)}
                                aria-label="Close dialog"
                                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 transition-colors"
                            >
                                <X className="w-4 h-4" />
                            </button>
                        </div>
                        <ul className="space-y-3 text-xs text-slate-300 leading-relaxed">
                            {LEGAL_CONTENT[activePolicy].points.map((point, idx) => (
                                <li key={idx} className="flex items-start gap-2.5">
                                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-1.5 shrink-0" />
                                    <span>{point}</span>
                                </li>
                            ))}
                        </ul>
                        <div className="pt-2 flex justify-end">
                            <button
                                type="button"
                                onClick={() => setActivePolicy(null)}
                                className="px-4 py-2 rounded-xl bg-surface-elevated hover:bg-surface-hover border border-white/10 text-xs font-medium text-white transition-colors"
                            >
                                Close
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </footer>
    )
}

export default Footer
