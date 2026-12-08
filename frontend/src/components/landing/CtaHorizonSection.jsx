import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ScanSearch, ArrowRight, FileCheck2, ShieldCheck, Map } from 'lucide-react'
import Button from '../ui/Button'

const READINESS_SPECS = [
    {
        icon: FileCheck2,
        label: 'Supported Formats',
        value: 'PDF · DOCX · DOC · TXT (<= 5 MB)',
    },
    {
        icon: ShieldCheck,
        label: 'Matching Engine',
        value: '5-Layer Evidence Verification',
    },
    {
        icon: Map,
        label: 'Roadmap Output',
        value: '4-Phase Curated Curriculum',
    },
]

export function CtaHorizonSection({ isAuthenticated }) {
    return (
        <section className="relative py-24 sm:py-28 lg:py-32 overflow-hidden bg-background">
            {/* Top precision hairline */}
            <div className="absolute inset-x-0 top-0 sl-hairline-divider pointer-events-none" />

            {/* Subtle architectural horizon illumination (controlled, engineered) */}
            <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-full pointer-events-none overflow-hidden"
            >
                <div className="absolute inset-0 sl-band-grid opacity-30" />
                <div
                    className="absolute -top-32 left-1/2 -translate-x-1/2 w-[min(920px,95vw)] h-[260px] rounded-full opacity-35 blur-[110px]"
                    style={{
                        background:
                            'radial-gradient(ellipse at center, rgba(34, 211, 238, 0.28) 0%, rgba(14, 165, 233, 0.14) 55%, transparent 100%)',
                    }}
                />
            </div>

            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    className="text-center space-y-8"
                >
                    <div className="space-y-4 max-w-2xl mx-auto">
                        <div className="sl-eyebrow justify-center">
                            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                            <span>Start Benchmarking</span>
                        </div>

                        <h2 className="sl-display-heading">
                            Ready to assess your career competency?
                        </h2>

                        <p className="sl-section-lead max-w-xl mx-auto">
                            Upload your resume for immediate parsing, benchmark against top-tier roles, and start your tailored roadmap today.
                        </p>
                    </div>

                    {/* Primary & Secondary Actions */}
                    <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3.5">
                        <Link to={isAuthenticated ? '/upload' : '/register'} className="w-full sm:w-auto">
                            <Button
                                size="lg"
                                icon={ScanSearch}
                                className="w-full sm:w-auto px-7"
                            >
                                Start Resume Analysis
                            </Button>
                        </Link>
                        {!isAuthenticated && (
                            <Link to="/login" className="w-full sm:w-auto">
                                <Button
                                    variant="secondary"
                                    size="lg"
                                    icon={ArrowRight}
                                    iconPosition="right"
                                    className="w-full sm:w-auto px-6"
                                >
                                    Sign In to Existing Account
                                </Button>
                            </Link>
                        )}
                    </div>

                    {/* Factual Platform Baseline Strip */}
                    <div className="pt-8 mt-4 border-t border-white/[0.07] grid grid-cols-1 sm:grid-cols-3 gap-4 text-left">
                        {READINESS_SPECS.map((spec) => {
                            const Icon = spec.icon
                            return (
                                <div
                                    key={spec.label}
                                    className="px-4 py-3.5 rounded-xl bg-[#0d1424]/85 border border-white/[0.06] flex items-center gap-3"
                                >
                                    <div className="w-9 h-9 rounded-lg bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 flex items-center justify-center shrink-0">
                                        <Icon className="w-4 h-4" />
                                    </div>
                                    <div className="min-w-0">
                                        <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
                                            {spec.label}
                                        </div>
                                        <div className="text-xs font-medium text-slate-200 truncate">
                                            {spec.value}
                                        </div>
                                    </div>
                                </div>
                            )
                        })}
                    </div>
                </motion.div>
            </div>
        </section>
    )
}

export default CtaHorizonSection
