/**
 * SkillLens AI — Landing Architecture & Role Taxonomy Data
 * Grounded directly in the existing NLP extraction, 5-layer matcher,
 * role taxonomy (job_roles.py), and roadmap synthesizer (roadmap.service.js).
 */

export const PIPELINE_STAGES = [
    {
        id: 'ingestion',
        number: '01',
        title: 'Resume Ingestion',
        shortLabel: 'Ingestion',
        description:
            'Extract raw text, employment history, and technical competencies across PDF, Word, and text formats.',
        detail: 'Multi-format document parsing with semantic text normalization.',
        accent: 'cyan',
        inputSpec: 'PDF / DOCX / DOC / TXT (<= 5 MB)',
        outputSpec: 'Normalized Sectioned Corpus',
        stageMetrics: [
            { label: 'Supported Formats', value: 'PDF · DOCX · DOC · TXT' },
            { label: 'Parser Strategy', value: 'pdfplumber + PyPDF2 fallback' },
            { label: 'Detected Blocks', value: 'Skills · Experience · Projects · Education' },
        ],
        artifact: {
            header: 'resume_parser.py :: section_segmentation',
            lines: [
                { tag: 'HEADER', text: 'ISO 32000-1 PDF signature verified (%PDF-1.7)' },
                { tag: 'SECTION', text: '[skills] React, TypeScript, Node.js, PostgreSQL, REST APIs' },
                { tag: 'SECTION', text: '[experience] Built microservice APIs with Express & Redis cache' },
                { tag: 'SECTION', text: '[projects] Deployed containerized React dashboard via Git' },
                { tag: 'CLEAN', text: 'Line-wrap tokens joined -> multi-word spans preserved' },
            ],
        },
    },
    {
        id: 'extraction',
        number: '02',
        title: 'Skill Extraction',
        shortLabel: 'Extraction',
        description:
            'Identify technical stacks, frameworks, libraries, cloud tools, and proficiencies with confidence scoring.',
        detail: 'Identifies both explicitly named technologies and implicit competencies.',
        accent: 'sky',
        inputSpec: 'Sectioned Resume Lines',
        outputSpec: 'Canonical Skills + Evidence + Levels',
        stageMetrics: [
            { label: 'Taxonomy Mapping', value: 'Aliases & Version Normalization' },
            { label: 'Context Awareness', value: 'Section & Mention Confidence' },
            { label: 'Proficiency Signal', value: 'Beginner · Intermediate · Advanced' },
        ],
        artifact: {
            header: 'skill_extractor.py :: canonical_tokens',
            tokens: [
                { raw: 'React.js / Hooks', canonical: 'React', category: 'frontend', level: 'advanced', confidence: '0.98', evidence: 'Experience & Skills' },
                { raw: 'TypeScript', canonical: 'TypeScript', category: 'programming', level: 'intermediate', confidence: '0.95', evidence: 'Skills' },
                { raw: 'Postgres', canonical: 'PostgreSQL', category: 'database', level: 'intermediate', confidence: '0.94', evidence: 'Projects' },
                { raw: 'RESTful APIs', canonical: 'REST API', category: 'tools', level: 'advanced', confidence: '0.96', evidence: 'Experience' },
            ],
        },
    },
    {
        id: 'benchmarking',
        number: '03',
        title: 'Role Benchmarking',
        shortLabel: 'Benchmarking',
        description:
            'Compare detected skills against live industry requirements for your specific target career role.',
        detail: 'Detects high-priority competency gaps and exact skill overlaps.',
        accent: 'indigo',
        inputSpec: 'User Competencies + Target Role Schema',
        outputSpec: 'Weighted Score + Prioritized Gaps',
        stageMetrics: [
            { label: 'Verification Engine', value: '5-Layer Evidence Cascade' },
            { label: 'Role Taxonomies', value: '12 Engineering & Product Roles' },
            { label: 'Weight Tiers', value: 'Critical (1.3x) · Important (1.0x) · Supporting (0.8x)' },
        ],
        artifact: {
            header: 'skill_matcher.py :: 5_layer_verification',
            layers: [
                { layer: 'L1', name: 'Exact Canonical & Alias', status: 'Matched: JavaScript, React, Node.js' },
                { layer: 'L2', name: 'Direct Multi-line Context', status: 'Verified: REST API in experience block' },
                { layer: 'L3', name: 'Spelling & Hyphen Normalization', status: 'Normalized: TypeScript, CI/CD' },
                { layer: 'L4', name: 'Fuzzy String Similarity (>= 0.88)', status: 'Checked against taxonomy keys' },
                { layer: 'L5', name: 'Ontological Child Inference', status: 'PostgreSQL -> SQL competency inferred' },
            ],
        },
    },
    {
        id: 'roadmap',
        number: '04',
        title: 'Precision Roadmap',
        shortLabel: 'Roadmap',
        description:
            'Generates chronological learning phases with vetted tutorials, documentation, and progress tracking.',
        detail: 'Step-by-step milestones curated with high-yield video tutorials.',
        accent: 'emerald',
        inputSpec: 'Prioritized Skill Gaps + Target Role',
        outputSpec: '4-Phase Trackable Curriculum',
        stageMetrics: [
            { label: 'Learning Cadence', value: 'Phased Difficulty Progression' },
            { label: 'Resource Formats', value: 'Official Docs + Video Tutorials' },
            { label: 'Milestone Tracking', value: 'Interactive Completion Persistence' },
        ],
        artifact: {
            header: 'roadmap.service.js :: phased_curriculum',
            phases: [
                { phase: 'Phase 01', title: 'Foundations', focus: 'Core syntax & environment baseline', duration: '1-2 wks' },
                { phase: 'Phase 02', title: 'Core Competencies', focus: 'Primary role gap skills & APIs', duration: '2-4 wks' },
                { phase: 'Phase 03', title: 'Specialization', focus: 'Containers, cloud & architecture', duration: '2-3 wks' },
                { phase: 'Phase 04', title: 'Practical Application', focus: 'Role-tailored capstone & portfolio docs', duration: '3 wks' },
            ],
        },
    },
]

export const VERIFICATION_LAYERS = [
    {
        layer: '01',
        title: 'Exact Canonical & Alias Resolution',
        detail: 'Maps abbreviations and version aliases (e.g., ES6, ReactJS, k8s) to unified taxonomy entries.',
        tag: 'Taxonomy',
    },
    {
        layer: '02',
        title: 'Multi-Line Resume Context Scan',
        detail: 'Re-scans full resume spans so line-wrapped skills are verified directly against source text.',
        tag: 'Fallback Scan',
    },
    {
        layer: '03',
        title: 'Spelling & Hyphen Normalization',
        detail: 'Normalizes regional spelling and delimiter variations (e.g., Data Visualization / Visualisation).',
        tag: 'Normalization',
    },
    {
        layer: '04',
        title: 'High-Threshold Fuzzy Matching',
        detail: 'Applies strict >= 0.88 similarity matching for near-canonical terms without false positives.',
        tag: '>= 0.88 Ratio',
    },
    {
        layer: '05',
        title: 'Ontological Tool Inference',
        detail: 'Recognizes demonstrated child tools as parent competency proof (e.g., PostgreSQL -> SQL).',
        tag: 'Ontology',
    },
]

export const ROLE_CATEGORIES = [
    { id: 'all', label: 'All Roles' },
    { id: 'engineering', label: 'Software Engineering' },
    { id: 'data', label: 'Data & AI' },
    { id: 'cloud', label: 'Cloud & DevOps' },
    { id: 'product', label: 'Product & Design' },
]

/**
 * Exact skill taxonomies synchronized with nlp-service/app/utils/job_roles.py
 */
export const ROLE_BLUEPRINTS = {
    'frontend-developer': {
        category: 'engineering',
        categoryLabel: 'Software Engineering',
        summary: 'Interface architecture, reactive UI state, type safety, and component testing.',
        critical: ['JavaScript', 'HTML', 'CSS', 'React'],
        important: ['TypeScript', 'Git', 'REST API'],
        supporting: ['Tailwind', 'Redux', 'Jest'],
    },
    'backend-developer': {
        category: 'engineering',
        categoryLabel: 'Software Engineering',
        summary: 'Server runtime architecture, relational & document databases, and API design.',
        critical: ['Node.js', 'SQL', 'REST API', 'Express'],
        important: ['JavaScript', 'Python', 'MongoDB', 'PostgreSQL'],
        supporting: ['Git', 'Docker'],
    },
    'fullstack-developer': {
        category: 'engineering',
        categoryLabel: 'Software Engineering',
        summary: 'End-to-end delivery spanning React interfaces, Node.js services, and data persistence.',
        critical: ['JavaScript', 'React', 'Node.js', 'SQL'],
        important: ['HTML', 'CSS', 'MongoDB', 'REST API'],
        supporting: ['Git', 'Docker', 'TypeScript'],
    },
    'data-scientist': {
        category: 'data',
        categoryLabel: 'Data & AI',
        summary: 'Statistical modeling, predictive machine learning workflows, and analytical Python stacks.',
        critical: ['Python', 'Machine Learning', 'Pandas', 'Statistics'],
        important: ['NumPy', 'Scikit-learn', 'SQL'],
        supporting: ['TensorFlow', 'Matplotlib', 'Deep Learning'],
    },
    'data-analyst': {
        category: 'data',
        categoryLabel: 'Data & AI',
        summary: 'SQL querying, executive visual storytelling, spreadsheet modeling, and BI tooling.',
        critical: ['SQL', 'Data Visualization', 'Excel'],
        important: ['Python', 'Pandas', 'Statistics'],
        supporting: ['Power BI', 'Tableau'],
    },
    'devops-engineer': {
        category: 'cloud',
        categoryLabel: 'Cloud & DevOps',
        summary: 'Container orchestration, CI/CD automation, infrastructure as code, and Linux operations.',
        critical: ['Docker', 'Kubernetes', 'CI/CD', 'Linux'],
        important: ['AWS', 'Terraform', 'Git', 'Bash'],
        supporting: ['Python', 'Jenkins'],
    },
    'ml-engineer': {
        category: 'data',
        categoryLabel: 'Data & AI',
        summary: 'Production deep learning frameworks, model training pipelines, and scalable MLOps.',
        critical: ['Python', 'Machine Learning', 'Deep Learning', 'Scikit-learn'],
        important: ['TensorFlow', 'PyTorch', 'Docker', 'MLOps'],
        supporting: ['AWS', 'SQL'],
    },
    'cloud-architect': {
        category: 'cloud',
        categoryLabel: 'Cloud & DevOps',
        summary: 'Multi-cloud infrastructure design, security posture, networking, and Kubernetes resilience.',
        critical: ['AWS', 'Kubernetes', 'Terraform', 'Security'],
        important: ['Azure', 'Docker', 'Networking', 'Microservices'],
        supporting: ['GCP'],
    },
    'product-manager': {
        category: 'product',
        categoryLabel: 'Product & Design',
        summary: 'Product strategy, iterative agile execution, qualitative research, and experimentation.',
        critical: ['Product Strategy', 'Agile', 'User Research'],
        important: ['Scrum', 'Data Analysis', 'Jira'],
        supporting: ['A/B Testing', 'SQL'],
    },
    'ui-ux-designer': {
        category: 'product',
        categoryLabel: 'Product & Design',
        summary: 'Design systems, user research synthesis, interactive prototyping, and frontend handoff.',
        critical: ['Figma', 'UI Design', 'UX Research'],
        important: ['Prototyping', 'Design Systems', 'User Testing'],
        supporting: ['CSS', 'HTML', 'Adobe XD'],
    },
    'business-analyst': {
        category: 'product',
        categoryLabel: 'Product & Design',
        summary: 'Operational data modeling, SQL reporting, stakeholder workflows, and BI dashboards.',
        critical: ['Excel', 'SQL', 'Data Analysis'],
        important: ['Agile', 'Jira'],
        supporting: ['Power BI', 'Tableau'],
    },
    'product-analyst': {
        category: 'product',
        categoryLabel: 'Product & Design',
        summary: 'Product telemetry, controlled A/B experimentation, statistical analysis, and SQL.',
        critical: ['SQL', 'Data Analysis', 'A/B Testing'],
        important: ['Python', 'Statistics', 'Excel'],
        supporting: ['Tableau'],
    },
}
