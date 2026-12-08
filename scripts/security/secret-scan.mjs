#!/usr/bin/env node
/**
 * SkillLens AI — Local Secret & Sensitive-File Scanner
 * Scans Git-staged files (default) or all tracked files (--all) to prevent
 * accidental commits of credentials, private keys, or .env files.
 * Zero external dependencies.
 */

import { execFileSync } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'

const args = new Set(process.argv.slice(2))
const scanAll = args.has('--all')

const ALLOWED_TEMPLATE_SUFFIXES = ['.example', '.sample', '.template']

const FORBIDDEN_FILE_PATTERNS = [
    /(^|\/)\.env($|\.)/i,
    /\.(pem|key|p12|pfx|jks)$/i,
    /(^|\/)id_(rsa|ed25519|ecdsa|dsa)$/i,
    /(^|\/).*credentials.*\.json$/i,
    /(^|\/).*service[-_]?account.*\.json$/i,
]

const SECRET_RULES = [
    {
        name: 'Private Key Block',
        regex: /-----BEGIN [A-Z0-9 ]*PRIVATE KEY-----/,
    },
    {
        name: 'AWS Access Key ID',
        regex: /\bAKIA[0-9A-Z]{16}\b/,
    },
    {
        name: 'GitHub Personal Access Token',
        regex: /\b(ghp_[A-Za-z0-9]{36}|github_pat_[A-Za-z0-9_]{22,})\b/,
    },
    {
        name: 'Stripe Live Secret Key',
        regex: /\bsk_live_[0-9a-zA-Z]{24,}\b/,
    },
    {
        name: 'Google API Key',
        regex: /\bAIza[0-9A-Za-z\-_]{35}\b/,
    },
    {
        name: 'Slack Token',
        regex: /\bxox[baprs]-[0-9a-zA-Z-]{10,}\b/,
    },
    {
        name: 'Database URI with Embedded Password',
        regex: /mongodb(?:\+srv)?:\/\/[^:\s/"']+:[^@\s/"']+@[^\s/"']+/i,
        ignoreIf: (match) =>
            /localhost|127\.0\.0\.1|<password>|REPLACE_|YOUR_/i.test(match),
    },
    {
        name: 'Hardcoded Secret Assignment',
        regex: /\b(?:JWT_SECRET|NLP_SERVICE_TOKEN|API_SECRET|PRIVATE_KEY)\s*[:=]\s*['"]?([A-Za-z0-9+/=_-]{20,})['"]?/,
        ignoreIf: (match) =>
            /REPLACE_|YOUR_|EXAMPLE|CHANGEME|DUMMY|TEST_SECRET/i.test(match),
    },
]

function getFilesToScan() {
    const gitArgs = scanAll
        ? ['ls-files', '-z']
        : ['diff', '--cached', '--name-only', '--diff-filter=ACM', '-z']

    const raw = execFileSync('git', gitArgs, { encoding: 'utf8' })
    return raw
        .split('\0')
        .map((f) => f.trim())
        .filter(Boolean)
}

function isAllowedTemplate(filePath) {
    const lower = filePath.toLowerCase()
    return ALLOWED_TEMPLATE_SUFFIXES.some((suffix) => lower.endsWith(suffix))
}

function isForbiddenFilename(filePath) {
    if (isAllowedTemplate(filePath)) return false
    const normalized = filePath.replace(/\\/g, '/')
    return FORBIDDEN_FILE_PATTERNS.some((pattern) => pattern.test(normalized))
}

function isBinaryContent(buffer) {
    const sample = buffer.subarray(0, 4096)
    return sample.includes(0)
}

function maskSecret(str) {
    if (str.length <= 10) return '***'
    return `${str.slice(0, 4)}...${str.slice(-4)}`
}

const files = getFilesToScan()
const findings = []

for (const file of files) {
    const normalized = file.replace(/\\/g, '/')

    if (normalized === 'scripts/security/secret-scan.mjs') continue

    if (isForbiddenFilename(normalized)) {
        findings.push({
            file: normalized,
            rule: 'Forbidden sensitive filename (must not be committed)',
            preview: path.basename(normalized),
        })
        continue
    }

    if (isAllowedTemplate(normalized)) continue
    if (!fs.existsSync(file)) continue

    const stat = fs.statSync(file)
    if (!stat.isFile() || stat.size > 1024 * 1024) continue

    const buf = fs.readFileSync(file)
    if (isBinaryContent(buf)) continue

    const text = buf.toString('utf8')
    const lines = text.split(/\r?\n/)

    lines.forEach((line, idx) => {
        for (const rule of SECRET_RULES) {
            const match = line.match(rule.regex)
            if (match) {
                if (rule.ignoreIf && rule.ignoreIf(match[0])) continue
                findings.push({
                    file: `${normalized}:${idx + 1}`,
                    rule: rule.name,
                    preview: maskSecret(match[0]),
                })
            }
        }
    })
}

if (findings.length > 0) {
    console.error('\n[SkillLens Security] Commit blocked — potential secret(s) detected:\n')
    for (const f of findings) {
        console.error(`  - ${f.file} | ${f.rule} (${f.preview})`)
    }
    console.error('\nRemove the secret or unstage the file before committing.\n')
    process.exit(1)
}

console.log(`[SkillLens Security] Scanned ${files.length} file(s): no secrets detected.`)
