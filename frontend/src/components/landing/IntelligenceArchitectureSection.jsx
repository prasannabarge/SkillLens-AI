import React, { useState } from 'react'
import { motion } from 'framer-motion'
import {
    ShieldCheck,
    Scale,
    FileSearch,
    Compass,
    CheckCircle2,
    GitBranch,
    BookOpen,
    Video,
    ArrowUpRight
} from 'lucide-react'
import { VERIFICATION_LAYERS } from '../../data/landingData'

const WEIGHT_TIERS = [
    {
        tier: 'Critical Competencies',
        weight: '1.2x – 1.3x',
        fillPercent: 92,
        examples: 'Core languages, primary runtimes, cloud control planes',
        barClass: 'from-cyan-400 to-sky-400',
        badgeClass: 'bg-cyan-500/15 text-cyan-300 border-cyan-500/30',
    },
    {
        tier: 'Important Competencies',
        weight: '1.0x',
        fillPercent: 72,
        examples: 'Ecosystem frameworks, databases, IaC & testing tools',
        barClass: 'from-sky-400 to-blue-400',
        badgeClass: 'bg-sky-500/15 text-sky-300 border-sky-500/30',
    },
    {
        tier: 'Supporting Competencies',
        weight: '0.8x',
        fillPercent: 54,
        examples: 'Auxiliary utilities, secondary workflows, adjunct libraries',
        barClass: 'from-emerald-400 to-teal-400',
        badgeClass: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
    },
]

const RESUME_SECTIONS = [
    { section: 'Skills Block', status: 'Explicit Stack', confidence: '0.95+', active: true },
    { section: 'Work Experience', status: 'Production Context', confidence: '0.92+', active: true },
    { section: 'Projects', status: 'Applied Usage', confidence: '0.90+', active: true },
    { section: 'Certifications', status: 'Credential Signal', confidence: '0.88+', active: false },
]

const ROADMAP_PHASES = [
    { step: '01', name: 'Foundations', desc: 'Baseline syntax & setup', color: 'text-sky-300 border-sky-500/30 bg-sky-500/10' },
    { step: '02', name: 'Core Competencies', desc: 'High-weight gap skills', color: 'text-cyan-300 border-cyan-500/30 bg-cyan-500/10' },
    { step: '03', name: 'Specialization', desc: 'Advanced stack mastery', color: 'text-blue-300 border-blue-500/30 bg-blue-500/10' },
    { step: '04', name: 'Practical Application', desc: 'Role capstone & portfolio', color: 'text-emerald-300 border-emerald-500/30 bg-emerald-500/10' },
]

export function IntelligenceArchitectureSection() {
    const [hoveredLayer, setHoveredLayer] = useState(4) // Highlight ontological inference by default

    return (
        <section className="relative py-20 sm:py-24 lg:py-28 border-b border-white/[0.06] bg-background overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                {/* Editorial Section Header */}
                <div className="max-w-3xl space-y-3.5 mb-12 lg:mb-14">
                    <div className="sl-eyebrow">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                        <span>Verification & Scoring Engine</span>
                    </div>
                    <h2 className="sl-display-heading">
                        Engineered for evidence, not keyword guesswork
                    </h2>
                    <p className="sl-section-lead">
                        SkillLens evaluates extracted competencies across five verification layers, weights gaps by career impact, and synthesizes structured learning milestones.
                    </p>
                </div>

                {/* Asymmetric Engineering Bento Composition */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                    {/* Bento 1 (Wide 7 cols): 5-Layer Skill Verification Pipeline */}
                    <motion.div
                        initial={{ opacity: 0, y: 18 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.15 }}
                        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                        className="lg:col-span-7 rounded-2xl sl-panel p-6 sm:p-7 flex flex-col justify-between gap-6"
                    >
                        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                            <div className="space-y-2 max-w-lg">
                                <div className="inline-flex items-center gap-2 text-xs font-mono text-cyan-300">
                                    <ShieldCheck className="w-4 h-4" />
                                    <span>5-Layer Skill Verification</span>
                                </div>
                                <h3 className="text-xl font-semibold text-white tracking-tight">
                                    Conservative gap detection with ontological inference
                                </h3>
                                <p className="text-sm text-slate-400 leading-relaxed">
                                    Demonstrated tools and aliases are verified across five ordered checks before any competency is classified as a gap.
                                </p>
                            </div>
                            <span className="px-2.5 py-1 rounded-lg bg-emerald-500/10 border border-emerald-500/25 text-[11px] font-mono text-emerald-300 shrink-0 w-fit">
                                Evidence-First
                            </span>
                        </div>

                        <div className="space-y-2">
                            {VERIFICATION_LAYERS.map((item, idx) => {
                                const active = hoveredLayer === idx
                                return (
                                    <button
                                        key={item.layer}
                                        type="button"
                                        onMouseEnter={() => setHoveredLayer(idx)}
                                        onFocus={() => setHoveredLayer(idx)}
                                        onClick={() => setHoveredLayer(idx)}
                                        className={`w-full text-left px-4 py-3 rounded-xl border transition-all duration-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                                            active
                                                ? 'bg-cyan-500/[0.08] border-cyan-400/35'
                                                : 'bg-[#080d18]/80 border-white/[0.06] hover:border-white/15'
                                        }`}
                                    >
                                        <div className="flex items-start sm:items-center gap-3">
                                            <span
                                                className={`font-mono text-[11px] font-semibold px-2 py-0.5 rounded border shrink-0 ${
                                                    active
                                                        ? 'bg-cyan-500/20 text-cyan-200 border-cyan-400/40'
                                                        : 'bg-white/[0.04] text-slate-400 border-white/[0.08]'
                                                }`}
                                            >
                                                L{item.layer}
                                            </span>
                                            <div>
                                                <div className="text-xs sm:text-sm font-medium text-white">
                                                    {item.title}
                                                </div>
                                                {active && (
                                                    <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                                                        {item.detail}
                                                    </p>
                                                )}
                                            </div>
                                        </div>
                                        <span className="text-[11px] font-mono text-slate-400 shrink-0 self-end sm:self-center">
                                            {item.tag}
                                        </span>
                                    </button>
                                )
                            })}
                        </div>
                    </motion.div>

                    {/* Bento 2 (5 cols): Role-Weighted Competency Scoring */}
                    <motion.div
                        initial={{ opacity: 0, y: 18 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.15 }}
                        transition={{ duration: 0.45, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                        className="lg:col-span-5 rounded-2xl sl-panel p-6 sm:p-7 flex flex-col justify-between gap-6"
                    >
                        <div className="space-y-2">
                            <div className="inline-flex items-center gap-2 text-xs font-mono text-sky-300">
                                <Scale className="w-4 h-4" />
                                <span>Role-Weighted Match Scoring</span>
                            </div>
                            <h3 className="text-xl font-semibold text-white tracking-tight">
                                Priorities weighted by role criticality
                            </h3>
                            <p className="text-sm text-slate-400 leading-relaxed">
                                Not all missing skills carry equal urgency. Match scores weight each requirement by its operational impact in the target role.
                            </p>
                        </div>

                        <div className="space-y-4">
                            {WEIGHT_TIERS.map((item) => (
                                <div key={item.tier} className="space-y-2">
                                    <div className="flex items-center justify-between gap-2">
                                        <span className="text-xs font-medium text-slate-200">{item.tier}</span>
                                        <span className={`text-[11px] font-mono px-2 py-0.5 rounded border ${item.badgeClass}`}>
                                            {item.weight}
                                        </span>
                                    </div>
                                    <div className="h-2 rounded-full bg-[#080d18] border border-white/[0.06] overflow-hidden">
                                        <div
                                            className={`h-full rounded-full bg-gradient-to-r ${item.barClass}`}
                                            style={{ width: `${item.fillPercent}%` }}
                                        />
                                    </div>
                                    <p className="text-[11px] text-slate-400 leading-relaxed">{item.examples}</p>
                                </div>
                            ))}
                        </div>

                        <div className="px-3.5 py-2.5 rounded-xl bg-[#080d18]/90 border border-white/[0.06] font-mono text-[11px] text-slate-300 flex items-center justify-between gap-2">
                            <span className="text-slate-400">Formula</span>
                            <span className="text-cyan-300 truncate">matched_weight / total_weight × 100</span>
                        </div>
                    </motion.div>

                    {/* Bento 3 (5 cols): Section-Aware Extraction */}
                    <motion.div
                        initial={{ opacity: 0, y: 18 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.15 }}
                        transition={{ duration: 0.45, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
                        className="lg:col-span-5 rounded-2xl sl-panel p-6 sm:p-7 flex flex-col justify-between gap-6"
                    >
                        <div className="space-y-2">
                            <div className="inline-flex items-center gap-2 text-xs font-mono text-cyan-300">
                                <FileSearch className="w-4 h-4" />
                                <span>Contextual Evidence Capture</span>
                            </div>
                            <h3 className="text-xl font-semibold text-white tracking-tight">
                                Section-aware confidence & snippets
                            </h3>
                            <p className="text-sm text-slate-400 leading-relaxed">
                                Skills mentioned across experience and project blocks carry contextual evidence lines and estimated proficiency levels.
                            </p>
                        </div>

                        <div className="space-y-2">
                            {RESUME_SECTIONS.map((sec) => (
                                <div
                                    key={sec.section}
                                    className="px-3.5 py-2.5 rounded-xl bg-[#080d18]/85 border border-white/[0.06] flex items-center justify-between gap-3"
                                >
                                    <div className="flex items-center gap-2.5">
                                        <CheckCircle2
                                            className={`w-4 h-4 shrink-0 ${
                                                sec.active ? 'text-emerald-400' : 'text-slate-500'
                                            }`}
                                        />
                                        <div>
                                            <div className="text-xs font-medium text-white">{sec.section}</div>
                                            <div className="text-[11px] text-slate-400">{sec.status}</div>
                                        </div>
                                    </div>
                                    <span className="font-mono text-xs text-cyan-300 font-numbers">
                                        {sec.confidence}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Bento 4 (Wide 7 cols): Phased Learning Roadmap & Curated Video Synthesis */}
                    <motion.div
                        initial={{ opacity: 0, y: 18 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.15 }}
                        transition={{ duration: 0.45, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
                        className="lg:col-span-7 rounded-2xl sl-panel p-6 sm:p-7 flex flex-col justify-between gap-6"
                    >
                        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                            <div className="space-y-2 max-w-lg">
                                <div className="inline-flex items-center gap-2 text-xs font-mono text-emerald-300">
                                    <Compass className="w-4 h-4" />
                                    <span>Curriculum Synthesis</span>
                                </div>
                                <h3 className="text-xl font-semibold text-white tracking-tight">
                                    Phased roadmaps paired with vetted resources
                                </h3>
                                <p className="text-sm text-slate-400 leading-relaxed">
                                    Identified skill gaps are sequenced by difficulty into actionable milestones with official documentation, capstone ideas, and curated video tutorials.
                                </p>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                            {ROADMAP_PHASES.map((phase) => (
                                <div
                                    key={phase.step}
                                    className="p-3.5 rounded-xl bg-[#080d18]/90 border border-white/[0.06] flex flex-col justify-between gap-3"
                                >
                                    <span className={`inline-flex w-fit text-[11px] font-mono font-semibold px-2 py-0.5 rounded border ${phase.color}`}>
                                        Phase {phase.step}
                                    </span>
                                    <div>
                                        <div className="text-xs font-semibold text-white">{phase.name}</div>
                                        <div className="text-[11px] text-slate-400 mt-1 leading-relaxed">{phase.desc}</div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="pt-3 border-t border-white/[0.06] flex flex-wrap items-center justify-between gap-3 text-xs text-slate-400">
                            <div className="flex flex-wrap items-center gap-4">
                                <span className="inline-flex items-center gap-1.5 text-slate-300">
                                    <BookOpen className="w-3.5 h-3.5 text-cyan-400" />
                                    Official Documentation
                                </span>
                                <span className="inline-flex items-center gap-1.5 text-slate-300">
                                    <Video className="w-3.5 h-3.5 text-emerald-400" />
                                    Curated Video Tutorials
                                </span>
                                <span className="inline-flex items-center gap-1.5 text-slate-300">
                                    <GitBranch className="w-3.5 h-3.5 text-sky-400" />
                                    Milestone Progress Tracking
                                </span>
                            </div>
                            <span className="inline-flex items-center gap-1 font-mono text-[11px] text-cyan-300">
                                Persistent Roadmap Library
                                <ArrowUpRight className="w-3.5 h-3.5" />
                            </span>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    )
}

export default IntelligenceArchitectureSection
