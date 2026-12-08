import React, { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
    Code2,
    Server,
    Layers,
    BrainCircuit,
    BarChart3,
    Terminal,
    Cpu,
    Cloud,
    Compass,
    PenTool,
    Briefcase,
    LineChart,
    ArrowRight,
    Eye,
    CheckCircle2,
    ScanSearch
} from 'lucide-react'
import Button from '../ui/Button'
import { JOB_ROLES } from '../../utils/constants'
import { ROLE_CATEGORIES, ROLE_BLUEPRINTS } from '../../data/landingData'

const ROLE_ICONS = {
    'frontend-developer': Code2,
    'backend-developer': Server,
    'fullstack-developer': Layers,
    'data-scientist': BrainCircuit,
    'data-analyst': BarChart3,
    'devops-engineer': Terminal,
    'ml-engineer': Cpu,
    'cloud-architect': Cloud,
    'product-manager': Compass,
    'ui-ux-designer': PenTool,
    'business-analyst': Briefcase,
    'product-analyst': LineChart,
}

export function CareerRolesSection({ isAuthenticated }) {
    const [activeCategory, setActiveCategory] = useState('all')
    const [inspectedRoleId, setInspectedRoleId] = useState('fullstack-developer')

    const filteredRoles = useMemo(() => {
        if (activeCategory === 'all') return JOB_ROLES
        return JOB_ROLES.filter((role) => ROLE_BLUEPRINTS[role.id]?.category === activeCategory)
    }, [activeCategory])

    const handleCategoryChange = (catId) => {
        setActiveCategory(catId)
        const nextList = catId === 'all'
            ? JOB_ROLES
            : JOB_ROLES.filter((role) => ROLE_BLUEPRINTS[role.id]?.category === catId)
        if (nextList.length > 0 && !nextList.some((r) => r.id === inspectedRoleId)) {
            setInspectedRoleId(nextList[0].id)
        }
    }

    const handleInspectRole = (roleId) => {
        setInspectedRoleId(roleId)
        if (typeof window !== 'undefined' && window.innerWidth < 1024) {
            const inspector = document.getElementById('role-blueprint-inspector')
            if (inspector) {
                inspector.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
            }
        }
    }

    const inspectedRole = JOB_ROLES.find((r) => r.id === inspectedRoleId) || JOB_ROLES[0]
    const inspectedBlueprint = ROLE_BLUEPRINTS[inspectedRole.id] || ROLE_BLUEPRINTS['fullstack-developer']
    const InspectedIcon = ROLE_ICONS[inspectedRole.id] || Layers
    const totalSkillsCount =
        inspectedBlueprint.critical.length +
        inspectedBlueprint.important.length +
        inspectedBlueprint.supporting.length

    return (
        <section
            id="roles"
            className="scroll-mt-20 relative py-20 sm:py-24 lg:py-28 border-b border-white/[0.06] bg-[#0a0f1b]"
        >
            <div className="absolute inset-0 sl-band-dots opacity-30 pointer-events-none" />
            <div className="absolute inset-x-0 top-0 sl-hairline-divider pointer-events-none" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                {/* Editorial Header + Domain Filter Controls */}
                <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 lg:mb-12">
                    <div className="max-w-2xl space-y-3.5">
                        <div className="sl-eyebrow">
                            <span className="w-1.5 h-1.5 rounded-full bg-sky-400" />
                            <span>Competency Taxonomies</span>
                        </div>
                        <h2 className="sl-display-heading">
                            Supported Career Roles
                        </h2>
                        <p className="sl-section-lead">
                            Pre-configured competency taxonomies updated for modern engineering requirements.
                        </p>
                    </div>

                    {/* Category Filter Bar */}
                    <div
                        role="group"
                        aria-label="Filter career roles by discipline"
                        className="flex flex-wrap gap-2"
                    >
                        {ROLE_CATEGORIES.map((cat) => {
                            const count = cat.id === 'all'
                                ? JOB_ROLES.length
                                : JOB_ROLES.filter((r) => ROLE_BLUEPRINTS[r.id]?.category === cat.id).length
                            const isSelected = activeCategory === cat.id

                            return (
                                <button
                                    key={cat.id}
                                    type="button"
                                    onClick={() => handleCategoryChange(cat.id)}
                                    aria-pressed={isSelected}
                                    className={`px-3.5 py-2 rounded-xl text-xs font-medium border transition-all duration-150 inline-flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                                        isSelected
                                            ? 'bg-cyan-500/15 text-cyan-200 border-cyan-400/40 shadow-[0_0_20px_-8px_rgba(34,211,238,0.45)]'
                                            : 'bg-[#0e1526]/90 text-slate-300 border-white/[0.08] hover:border-white/20 hover:text-white'
                                    }`}
                                >
                                    <span>{cat.label}</span>
                                    <span
                                        className={`font-mono text-[10px] px-1.5 py-0.5 rounded ${
                                            isSelected ? 'bg-cyan-500/20 text-cyan-200' : 'bg-white/[0.05] text-slate-400'
                                        }`}
                                    >
                                        {count}
                                    </span>
                                </button>
                            )
                        })}
                    </div>
                </div>

                {/* Split Discovery Grid + Sticky Benchmark Blueprint */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
                    {/* Left: Interactive Role Discovery Grid */}
                    <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                        {filteredRoles.map((role) => {
                            const blueprint = ROLE_BLUEPRINTS[role.id]
                            const Icon = ROLE_ICONS[role.id] || Layers
                            const isInspected = role.id === inspectedRole.id
                            const roleDestination = isAuthenticated ? `/upload?role=${role.id}` : '/register'
                            const skillTotal = blueprint
                                ? blueprint.critical.length + blueprint.important.length + blueprint.supporting.length
                                : 0

                            return (
                                <div
                                    key={role.id}
                                    className={`group rounded-2xl p-4 sm:p-5 transition-all duration-200 flex flex-col justify-between gap-4 ${
                                        isInspected
                                            ? 'bg-[#121d33] border border-cyan-400/45 shadow-[0_14px_32px_-18px_rgba(34,211,238,0.35)]'
                                            : 'sl-panel-interactive'
                                    }`}
                                >
                                    {/* Top Row: Icon + Domain + Inspect Action */}
                                    <div className="flex items-center justify-between gap-2">
                                        <div className="flex items-center gap-2.5 min-w-0">
                                            <div
                                                className={`w-9 h-9 rounded-xl border flex items-center justify-center shrink-0 transition-colors ${
                                                    isInspected
                                                        ? 'bg-cyan-500/15 text-cyan-300 border-cyan-400/35'
                                                        : 'bg-surface-overlay/80 text-slate-300 border-white/[0.07] group-hover:text-cyan-300 group-hover:border-cyan-500/25'
                                                }`}
                                            >
                                                <Icon className="w-4 h-4" />
                                            </div>
                                            <span className="text-[11px] font-mono text-slate-400 truncate">
                                                {blueprint?.categoryLabel}
                                            </span>
                                        </div>

                                        <button
                                            type="button"
                                            onClick={() => handleInspectRole(role.id)}
                                            aria-label={`Preview ${role.label} skill requirements`}
                                            aria-pressed={isInspected}
                                            className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-medium border transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                                                isInspected
                                                    ? 'bg-cyan-500/15 text-cyan-300 border-cyan-500/30'
                                                    : 'bg-white/[0.03] text-slate-400 border-white/[0.07] hover:text-slate-200 hover:border-white/20'
                                            }`}
                                        >
                                            <Eye className="w-3 h-3" />
                                            <span>{isInspected ? 'Viewing' : 'Inspect'}</span>
                                        </button>
                                    </div>

                                    {/* Main Role Link (preserves original click-to-benchmark navigation) */}
                                    <Link
                                        to={roleDestination}
                                        onMouseEnter={() => setInspectedRoleId(role.id)}
                                        onFocus={() => setInspectedRoleId(role.id)}
                                        className="block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded-lg"
                                    >
                                        <div className="flex items-center justify-between gap-2 mb-2">
                                            <h3 className="text-base font-semibold text-white group-hover:text-cyan-200 transition-colors">
                                                {role.label}
                                            </h3>
                                            <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-cyan-300 group-hover:translate-x-0.5 transition-all shrink-0" />
                                        </div>

                                        {/* Preview top 3 critical skills */}
                                        <div className="flex flex-wrap gap-1.5 mb-3">
                                            {blueprint?.critical.slice(0, 3).map((skill) => (
                                                <span
                                                    key={skill}
                                                    className="text-[11px] px-2 py-0.5 rounded-md bg-white/[0.04] border border-white/[0.07] text-slate-300"
                                                >
                                                    {skill}
                                                </span>
                                            ))}
                                        </div>

                                        <div className="flex items-center justify-between text-[11px] text-slate-400 pt-2.5 border-t border-white/[0.05]">
                                            <span className="font-mono font-numbers">
                                                {skillTotal} benchmarked skills
                                            </span>
                                            <span className="text-cyan-400/90 font-medium group-hover:text-cyan-300">
                                                Benchmark →
                                            </span>
                                        </div>
                                    </Link>
                                </div>
                            )
                        })}
                    </div>

                    {/* Right: Sticky Competency Blueprint Inspector */}
                    <div id="role-blueprint-inspector" className="lg:col-span-5 lg:sticky lg:top-24 scroll-mt-24">
                        <div className="rounded-2xl sl-panel overflow-hidden">
                            {/* Blueprint Header */}
                            <div className="px-5 sm:px-6 py-4 border-b border-white/[0.07] bg-white/[0.02] flex items-center justify-between gap-3">
                                <div className="flex items-center gap-2 text-xs font-mono text-cyan-300">
                                    <span className="w-2 h-2 rounded-full bg-cyan-400" />
                                    <span>Role Competency Blueprint</span>
                                </div>
                                <span className="font-mono text-[11px] text-slate-400 font-numbers">
                                    {totalSkillsCount} Skills
                                </span>
                            </div>

                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={inspectedRole.id}
                                    initial={{ opacity: 0, y: 6 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -6 }}
                                    transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                                    className="p-5 sm:p-6 space-y-5"
                                >
                                    <div className="flex items-start gap-3.5">
                                        <div className="w-11 h-11 rounded-xl bg-cyan-500/15 border border-cyan-400/35 text-cyan-300 flex items-center justify-center shrink-0">
                                            <InspectedIcon className="w-5 h-5" />
                                        </div>
                                        <div className="space-y-1">
                                            <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
                                                {inspectedBlueprint.categoryLabel}
                                            </div>
                                            <h3 className="text-xl font-bold text-white tracking-tight">
                                                {inspectedRole.label}
                                            </h3>
                                        </div>
                                    </div>

                                    <p className="text-sm text-slate-300 leading-relaxed">
                                        {inspectedBlueprint.summary}
                                    </p>

                                    {/* Grouped Weight Tiers */}
                                    <div className="space-y-4">
                                        <div>
                                            <div className="flex items-center justify-between text-xs mb-2">
                                                <span className="font-semibold text-cyan-300 flex items-center gap-1.5">
                                                    <CheckCircle2 className="w-3.5 h-3.5" />
                                                    Critical Core
                                                </span>
                                                <span className="font-mono text-[11px] text-slate-400">1.2x – 1.3x weight</span>
                                            </div>
                                            <div className="flex flex-wrap gap-1.5">
                                                {inspectedBlueprint.critical.map((skill) => (
                                                    <span
                                                        key={skill}
                                                        className="px-2.5 py-1 rounded-lg text-xs font-medium bg-cyan-500/10 text-cyan-200 border border-cyan-500/25"
                                                    >
                                                        {skill}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>

                                        <div>
                                            <div className="flex items-center justify-between text-xs mb-2">
                                                <span className="font-semibold text-slate-200">
                                                    Important Stack
                                                </span>
                                                <span className="font-mono text-[11px] text-slate-400">1.0x weight</span>
                                            </div>
                                            <div className="flex flex-wrap gap-1.5">
                                                {inspectedBlueprint.important.map((skill) => (
                                                    <span
                                                        key={skill}
                                                        className="px-2.5 py-1 rounded-lg text-xs font-medium bg-white/[0.04] text-slate-200 border border-white/[0.09]"
                                                    >
                                                        {skill}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>

                                        <div>
                                            <div className="flex items-center justify-between text-xs mb-2">
                                                <span className="font-semibold text-slate-300">
                                                    Supporting Tooling
                                                </span>
                                                <span className="font-mono text-[11px] text-slate-400">0.8x weight</span>
                                            </div>
                                            <div className="flex flex-wrap gap-1.5">
                                                {inspectedBlueprint.supporting.map((skill) => (
                                                    <span
                                                        key={skill}
                                                        className="px-2.5 py-1 rounded-lg text-xs font-medium bg-emerald-500/10 text-emerald-300 border border-emerald-500/20"
                                                    >
                                                        {skill}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                    </div>

                                    <div className="pt-4 border-t border-white/[0.07]">
                                        <Link
                                            to={isAuthenticated ? `/upload?role=${inspectedRole.id}` : '/register'}
                                            className="block"
                                        >
                                            <Button
                                                size="md"
                                                icon={ScanSearch}
                                                className="w-full justify-center"
                                            >
                                                Benchmark for {inspectedRole.label}
                                            </Button>
                                        </Link>
                                    </div>
                                </motion.div>
                            </AnimatePresence>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default CareerRolesSection
