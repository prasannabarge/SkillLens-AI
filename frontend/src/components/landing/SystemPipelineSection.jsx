import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
    FileText,
    Cpu,
    ScanSearch,
    Map,
    ArrowRight,
    CheckCircle2,
    Terminal,
    Layers,
    Clock
} from 'lucide-react'
import { PIPELINE_STAGES } from '../../data/landingData'

const STAGE_ICONS = {
    ingestion: FileText,
    extraction: Cpu,
    benchmarking: ScanSearch,
    roadmap: Map,
}

const ACCENT_STYLES = {
    cyan: {
        badge: 'bg-cyan-500/15 text-cyan-300 border-cyan-500/30',
        iconActive: 'bg-cyan-500/15 text-cyan-300 border-cyan-400/40 shadow-[0_0_24px_-6px_rgba(34,211,238,0.45)]',
        iconIdle: 'bg-surface-overlay/90 text-cyan-400 border-white/10',
        borderActive: 'border-cyan-400/45 shadow-[0_18px_40px_-20px_rgba(34,211,238,0.3)]',
        dot: 'bg-cyan-400',
        bar: 'from-cyan-400 to-sky-400',
    },
    sky: {
        badge: 'bg-sky-500/15 text-sky-300 border-sky-500/30',
        iconActive: 'bg-sky-500/15 text-sky-300 border-sky-400/40 shadow-[0_0_24px_-6px_rgba(56,189,248,0.45)]',
        iconIdle: 'bg-surface-overlay/90 text-sky-400 border-white/10',
        borderActive: 'border-sky-400/45 shadow-[0_18px_40px_-20px_rgba(56,189,248,0.3)]',
        dot: 'bg-sky-400',
        bar: 'from-sky-400 to-cyan-400',
    },
    indigo: {
        badge: 'bg-blue-500/15 text-blue-300 border-blue-500/30',
        iconActive: 'bg-blue-500/15 text-blue-300 border-blue-400/40 shadow-[0_0_24px_-6px_rgba(59,130,246,0.45)]',
        iconIdle: 'bg-surface-overlay/90 text-blue-400 border-white/10',
        borderActive: 'border-blue-400/45 shadow-[0_18px_40px_-20px_rgba(59,130,246,0.3)]',
        dot: 'bg-blue-400',
        bar: 'from-blue-400 to-cyan-400',
    },
    emerald: {
        badge: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
        iconActive: 'bg-emerald-500/15 text-emerald-300 border-emerald-400/40 shadow-[0_0_24px_-6px_rgba(52,211,153,0.45)]',
        iconIdle: 'bg-surface-overlay/90 text-emerald-400 border-white/10',
        borderActive: 'border-emerald-400/45 shadow-[0_18px_40px_-20px_rgba(52,211,153,0.3)]',
        dot: 'bg-emerald-400',
        bar: 'from-emerald-400 to-cyan-400',
    },
}

function StageArtifactPreview({ stage }) {
    if (stage.id === 'ingestion') {
        return (
            <div className="space-y-2.5 font-mono text-xs">
                {stage.artifact.lines.map((entry, idx) => (
                    <div
                        key={idx}
                        className="flex flex-col sm:flex-row sm:items-center gap-2 px-3.5 py-2.5 rounded-xl bg-[#080d18]/90 border border-white/[0.06]"
                    >
                        <span className="inline-flex items-center justify-center px-2 py-0.5 rounded text-[10px] font-semibold tracking-wider bg-cyan-500/15 text-cyan-300 border border-cyan-500/25 w-fit shrink-0">
                            {entry.tag}
                        </span>
                        <span className="text-slate-300 leading-relaxed break-words">{entry.text}</span>
                    </div>
                ))}
            </div>
        )
    }

    if (stage.id === 'extraction') {
        return (
            <div className="space-y-2.5">
                <div className="hidden sm:grid grid-cols-12 gap-2 px-3 py-1.5 text-[11px] font-mono uppercase tracking-wider text-slate-500">
                    <span className="col-span-4">Detected Token</span>
                    <span className="col-span-3">Canonical</span>
                    <span className="col-span-3">Evidence Scope</span>
                    <span className="col-span-2 text-right">Conf.</span>
                </div>
                {stage.artifact.tokens.map((tok) => (
                    <div
                        key={tok.canonical}
                        className="grid grid-cols-1 sm:grid-cols-12 gap-2 sm:items-center px-3.5 py-2.5 rounded-xl bg-[#080d18]/90 border border-white/[0.06] text-xs"
                    >
                        <div className="sm:col-span-4 font-mono text-slate-300 truncate">{tok.raw}</div>
                        <div className="sm:col-span-3 flex items-center gap-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-sky-400 shrink-0" />
                            <span className="font-semibold text-white">{tok.canonical}</span>
                        </div>
                        <div className="sm:col-span-3 text-slate-400 text-[11px]">{tok.evidence}</div>
                        <div className="sm:col-span-2 sm:text-right font-mono font-semibold text-emerald-400 font-numbers">
                            {tok.confidence}
                        </div>
                    </div>
                ))}
            </div>
        )
    }

    if (stage.id === 'benchmarking') {
        return (
            <div className="space-y-2">
                {stage.artifact.layers.map((item) => (
                    <div
                        key={item.layer}
                        className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl bg-[#080d18]/90 border border-white/[0.06]"
                    >
                        <div className="flex items-center gap-2.5">
                            <span className="px-2 py-0.5 rounded-md bg-blue-500/15 border border-blue-500/30 font-mono text-[11px] font-semibold text-blue-300 shrink-0">
                                {item.layer}
                            </span>
                            <span className="text-xs font-medium text-slate-200">{item.name}</span>
                        </div>
                        <span className="text-[11px] font-mono text-cyan-300/90 sm:text-right">{item.status}</span>
                    </div>
                ))}
            </div>
        )
    }

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {stage.artifact.phases.map((p, idx) => (
                <div
                    key={p.phase}
                    className="p-3.5 rounded-xl bg-[#080d18]/90 border border-white/[0.06] flex flex-col justify-between gap-2"
                >
                    <div className="flex items-center justify-between">
                        <span className="text-[11px] font-mono font-semibold uppercase tracking-wider text-emerald-400">
                            {p.phase}
                        </span>
                        <span className="inline-flex items-center gap-1 text-[11px] font-mono text-slate-400">
                            <Clock className="w-3 h-3 text-slate-500" />
                            {p.duration}
                        </span>
                    </div>
                    <div>
                        <div className="text-xs font-semibold text-white">{p.title}</div>
                        <p className="text-[11px] text-slate-400 mt-0.5 leading-relaxed">{p.focus}</p>
                    </div>
                    <div className="h-1 w-full rounded-full bg-white/[0.05] overflow-hidden">
                        <div
                            className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400"
                            style={{ width: `${(idx + 1) * 25}%` }}
                        />
                    </div>
                </div>
            ))}
        </div>
    )
}

export function SystemPipelineSection() {
    const [activeStageIndex, setActiveStageIndex] = useState(0)
    const activeStage = PIPELINE_STAGES[activeStageIndex] || PIPELINE_STAGES[0]
    const activeAccent = ACCENT_STYLES[activeStage.accent] || ACCENT_STYLES.cyan

    const handleKeyDown = (e, idx) => {
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
            e.preventDefault()
            setActiveStageIndex((idx + 1) % PIPELINE_STAGES.length)
        } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
            e.preventDefault()
            setActiveStageIndex((idx - 1 + PIPELINE_STAGES.length) % PIPELINE_STAGES.length)
        }
    }

    return (
        <section
            id="pipeline"
            className="scroll-mt-20 relative py-20 sm:py-24 lg:py-28 border-b border-white/[0.06] bg-[#0a0f1b]"
        >
            {/* Subtle architectural backdrop grid */}
            <div className="absolute inset-0 sl-band-grid opacity-45 pointer-events-none" />
            <div className="absolute inset-x-0 top-0 sl-hairline-divider pointer-events-none" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                {/* Editorial Split Header */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end mb-12 lg:mb-14">
                    <div className="lg:col-span-7 space-y-3.5">
                        <div className="sl-eyebrow">
                            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                            <span>System Pipeline</span>
                        </div>
                        <h2 className="sl-display-heading">
                            From raw resume to verifiable mastery
                        </h2>
                    </div>
                    <div className="lg:col-span-5 space-y-2">
                        <p className="sl-section-lead">
                            Our architecture decomposes career transitions into four deterministic, transparent stages.
                        </p>
                        <p className="text-xs font-mono text-slate-400">
                            Select any stage below to inspect its engine pipeline output.
                        </p>
                    </div>
                </div>

                {/* Connected 4-Stage Pipeline Flow */}
                <div
                    role="tablist"
                    aria-label="SkillLens AI Pipeline Stages"
                    className="relative"
                >
                    {/* Desktop horizontal conduit rail connecting nodes */}
                    <div
                        aria-hidden="true"
                        className="hidden lg:block absolute top-[44px] left-[12%] right-[12%] h-[2px] bg-white/[0.07] overflow-hidden rounded-full pointer-events-none"
                    >
                        <div
                            className="h-full bg-gradient-to-r from-cyan-400/70 via-sky-400/70 to-emerald-400/70 transition-all duration-500 ease-out"
                            style={{ width: `${(activeStageIndex / (PIPELINE_STAGES.length - 1)) * 100}%` }}
                        />
                        <div className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-cyan-300/70 to-transparent sl-conduit-pulse" />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5 relative z-10">
                        {PIPELINE_STAGES.map((stage, index) => {
                            const Icon = STAGE_ICONS[stage.id] || FileText
                            const isActive = index === activeStageIndex
                            const accent = ACCENT_STYLES[stage.accent] || ACCENT_STYLES.cyan

                            return (
                                <motion.button
                                    key={stage.id}
                                    type="button"
                                    role="tab"
                                    aria-selected={isActive}
                                    aria-controls="pipeline-stage-panel"
                                    id={`pipeline-tab-${stage.id}`}
                                    onClick={() => setActiveStageIndex(index)}
                                    onKeyDown={(e) => handleKeyDown(e, index)}
                                    initial={{ opacity: 0, y: 16 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true, amount: 0.2 }}
                                    transition={{ duration: 0.4, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
                                    className={`group text-left p-5 sm:p-6 rounded-2xl transition-all duration-200 flex flex-col justify-between relative focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0a0f1b] ${
                                        isActive
                                            ? `bg-[#121c31] border ${accent.borderActive}`
                                            : 'sl-panel-interactive hover:bg-[#10192b]'
                                    }`}
                                >
                                    {/* Top Connector Node + Index */}
                                    <div>
                                        <div className="flex items-center justify-between mb-5">
                                            <div
                                                className={`w-11 h-11 rounded-xl border flex items-center justify-center transition-all duration-200 ${
                                                    isActive ? accent.iconActive : `${accent.iconIdle} group-hover:scale-105`
                                                }`}
                                            >
                                                <Icon className="w-5 h-5" />
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <span
                                                    className={`text-[11px] font-mono font-semibold px-2 py-0.5 rounded-md border transition-colors ${
                                                        isActive
                                                            ? accent.badge
                                                            : 'bg-white/[0.04] text-slate-400 border-white/[0.08]'
                                                    }`}
                                                >
                                                    {stage.number}
                                                </span>
                                            </div>
                                        </div>

                                        <h3 className="text-base font-semibold text-white tracking-tight mb-2 flex items-center justify-between gap-2">
                                            <span>{stage.title}</span>
                                            <ArrowRight
                                                className={`w-4 h-4 shrink-0 transition-all duration-200 ${
                                                    isActive
                                                        ? 'text-cyan-300 translate-x-0 opacity-100'
                                                        : 'text-slate-500 -translate-x-1 opacity-0 group-hover:opacity-100 group-hover:translate-x-0'
                                                }`}
                                            />
                                        </h3>

                                        <p className="text-xs sm:text-[13px] text-slate-300/90 leading-relaxed mb-4">
                                            {stage.description}
                                        </p>
                                    </div>

                                    <div className="pt-3.5 border-t border-white/[0.06] flex items-center justify-between gap-2">
                                        <span className="text-[11px] text-slate-400 leading-snug">
                                            {stage.detail}
                                        </span>
                                    </div>

                                    {/* Bottom Active Progress Indicator */}
                                    <div
                                        className={`mt-4 h-0.5 rounded-full bg-gradient-to-r ${accent.bar} transition-all duration-300 ${
                                            isActive ? 'w-full opacity-100' : 'w-0 opacity-0 group-hover:w-1/3 group-hover:opacity-50'
                                        }`}
                                    />
                                </motion.button>
                            )
                        })}
                    </div>
                </div>

                {/* Live Stage Artifact Workbench */}
                <div
                    id="pipeline-stage-panel"
                    role="tabpanel"
                    aria-labelledby={`pipeline-tab-${activeStage.id}`}
                    className="mt-6 rounded-2xl sl-panel overflow-hidden"
                >
                    {/* Console Top Bar */}
                    <div className="px-5 py-3.5 border-b border-white/[0.07] bg-white/[0.02] flex flex-wrap items-center justify-between gap-3">
                        <div className="flex items-center gap-2.5 min-w-0">
                            <Terminal className="w-4 h-4 text-cyan-400 shrink-0" />
                            <span className="font-mono text-xs text-slate-200 font-medium truncate">
                                {activeStage.artifact.header}
                            </span>
                        </div>
                        <div className="flex flex-wrap items-center gap-3">
                            <div className="hidden sm:flex items-center gap-2 text-[11px] font-mono text-slate-400">
                                <span className="px-2 py-0.5 rounded bg-white/[0.04] border border-white/[0.07] text-slate-300">
                                    {activeStage.inputSpec}
                                </span>
                                <ArrowRight className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                                <span className={`px-2 py-0.5 rounded border ${activeAccent.badge}`}>
                                    {activeStage.outputSpec}
                                </span>
                            </div>
                            {/* Compact stage stepper for quick cycling on tablet/mobile */}
                            <div className="flex lg:hidden items-center gap-1" aria-label="Cycle pipeline stage">
                                {PIPELINE_STAGES.map((st, i) => (
                                    <button
                                        key={st.id}
                                        type="button"
                                        onClick={() => setActiveStageIndex(i)}
                                        className={`px-2 py-0.5 rounded text-[11px] font-mono border transition-colors ${
                                            i === activeStageIndex
                                                ? activeAccent.badge
                                                : 'bg-white/[0.03] text-slate-400 border-white/[0.08] hover:text-white'
                                        }`}
                                    >
                                        {st.number}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>

                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activeStage.id}
                            initial={{ opacity: 0, y: 6 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -6 }}
                            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                            className="p-5 sm:p-7 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start"
                        >
                            {/* Left: Stage Specs */}
                            <div className="lg:col-span-5 space-y-5">
                                <div className="space-y-2">
                                    <div className="flex items-center gap-2">
                                        <span className={`w-2 h-2 rounded-full ${activeAccent.dot}`} />
                                        <span className="text-xs font-mono uppercase tracking-wider text-slate-400">
                                            Stage {activeStage.number} Architecture
                                        </span>
                                    </div>
                                    <h3 className="text-xl font-semibold text-white tracking-tight">
                                        {activeStage.title}
                                    </h3>
                                    <p className="text-sm text-slate-300 leading-relaxed">
                                        {activeStage.detail}
                                    </p>
                                </div>

                                <div className="space-y-2.5">
                                    {activeStage.stageMetrics.map((metric) => (
                                        <div
                                            key={metric.label}
                                            className="px-3.5 py-2.5 rounded-xl bg-white/[0.025] border border-white/[0.06] flex items-center justify-between gap-4"
                                        >
                                            <span className="text-xs text-slate-400">{metric.label}</span>
                                            <span className="text-xs font-medium text-slate-100 text-right">
                                                {metric.value}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Right: Live Engine Artifact Output */}
                            <div className="lg:col-span-7">
                                <div className="p-4 sm:p-5 rounded-xl bg-[#070b14]/90 border border-white/[0.07]">
                                    <div className="flex items-center justify-between mb-3.5 pb-2.5 border-b border-white/[0.06]">
                                        <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                                            <Layers className="w-3.5 h-3.5 text-cyan-400" />
                                            Deterministic Output Trace
                                        </span>
                                        <span className="inline-flex items-center gap-1 text-[11px] font-medium text-emerald-400">
                                            <CheckCircle2 className="w-3.5 h-3.5" />
                                            Verified Schema
                                        </span>
                                    </div>
                                    <StageArtifactPreview stage={activeStage} />
                                </div>
                            </div>
                        </motion.div>
                    </AnimatePresence>
                </div>
            </div>
        </section>
    )
}

export default SystemPipelineSection
