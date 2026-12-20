import type {
  BenefitItem,
  FeatureItem,
  HowItWorksStep,
  LearningPathItem,
} from '../types'

export const TRUST_INDICATORS = [
  { label: 'Guided Horizons', value: '30 / 60 / 90 Days' },
  { label: 'Built For', value: 'Students & Professionals' },
  { label: 'Daily Focus', value: '30–90 Min Study Blocks' },
  { label: 'Structured Output', value: 'Modules, Tasks & Milestones' },
]

export const LANDING_FEATURES: FeatureItem[] = [
  {
    id: 'ai-roadmaps',
    title: 'AI Personalized Roadmaps',
    description:
      'Generate structured, milestone-based learning roadmaps tailored to your current experience, target role, and realistic weekly capacity.',
    tag: 'Core Engine',
    icon: 'sparkles',
    bentoSpan: 'wide',
    highlightMetric: 'Adaptive weekly modules & daily checklists',
  },
  {
    id: 'daily-tasks',
    title: 'Daily Learning Tasks',
    description:
      'Break ambitious curricula into focused daily checklists covering theory, coding labs, and milestone mini-projects.',
    tag: 'Execution',
    icon: 'checkSquare',
    bentoSpan: 'normal',
    highlightMetric: 'Clear time estimates per task',
  },
  {
    id: 'progress-tracking',
    title: 'Skill Progress Tracking',
    description:
      'Track completed topics, weekly study consistency, and skill mastery trends across every phase of your roadmap.',
    tag: 'Analytics',
    icon: 'trendingUp',
    bentoSpan: 'normal',
    highlightMetric: 'Weekly charts & streak monitoring',
  },
  {
    id: 'smart-recommendations',
    title: 'Smart Learning Recommendations',
    description:
      'Surface curated practice challenges, foundational refreshers, and high-signal resources aligned to your current module.',
    tag: 'Guidance',
    icon: 'compass',
    bentoSpan: 'normal',
    highlightMetric: 'Curated guides, labs & project briefs',
  },
  {
    id: 'adaptive-plans',
    title: 'Adaptive Learning Plans',
    description:
      'Scale your pace cleanly across 30, 60, or 90-day timelines without losing momentum when exams or work sprints get busy.',
    tag: 'Flexibility',
    icon: 'layers',
    bentoSpan: 'wide',
    highlightMetric: 'Rebalance hours anytime without starting over',
  },
]

export const HOW_IT_WORKS_STEPS: HowItWorksStep[] = [
  {
    step: '01',
    title: 'Set your goal',
    description:
      'Choose whether you are mastering a new skill, preparing for a role, sharpening strengths, or making a career switch.',
    icon: 'target',
  },
  {
    step: '02',
    title: 'Assess your skills',
    description:
      'Share your experience level, existing skills, and daily availability so your plan starts at the right baseline.',
    icon: 'gauge',
  },
  {
    step: '03',
    title: 'Generate your roadmap',
    description:
      'Explore a sequenced week-by-week blueprint with expandable modules, resources, and daily learning tasks.',
    icon: 'map',
  },
  {
    step: '04',
    title: 'Track your progress',
    description:
      'Complete daily study blocks, protect your streak, and watch measurable skill growth compound week after week.',
    icon: 'barChart',
  },
]

export const PLATFORM_BENEFITS: BenefitItem[] = [
  {
    id: 'students',
    audience: 'For College Students',
    title: 'Bridge university theory with real portfolio fluency',
    description:
      'Turn semester breaks and evening study hours into structured project milestones that go beyond lecture slides.',
  },
  {
    id: 'graduates',
    audience: 'For Recent Graduates',
    title: 'Replace scattered tutorials with interview-ready structure',
    description:
      'Focus on the exact technical depth, practical exercises, and capstone builds hiring teams expect.',
  },
  {
    id: 'professionals',
    audience: 'For Working Professionals',
    title: 'Upskill sustainably in 30 to 90 minutes a day',
    description:
      'Stay consistent alongside a full-time job with realistic daily tasks and clear weekly progress visibility.',
  },
]

export const POPULAR_LEARNING_PATHS: LearningPathItem[] = [
  {
    id: 'web-development',
    title: 'Web Development',
    category: 'Software Engineering',
    description:
      'Master semantic HTML, modern CSS, TypeScript, React architecture, and full-stack deployment fundamentals.',
    duration: '60 Days',
    modulesCount: 8,
    level: 'Beginner to Intermediate',
    skills: ['TypeScript', 'React', 'Tailwind CSS', 'REST APIs'],
    learners: '60-day structured track',
  },
  {
    id: 'python-programming',
    title: 'Python Programming',
    category: 'Core Programming',
    description:
      'Build strong algorithmic thinking, clean object-oriented Python, automation scripts, and testing habits.',
    duration: '45 Days',
    modulesCount: 6,
    level: 'Beginner Friendly',
    skills: ['Python 3', 'Data Structures', 'Automation', 'Pytest'],
    learners: '45-day foundational track',
  },
  {
    id: 'data-analytics',
    title: 'Data Analytics',
    category: 'Data & Insights',
    description:
      'Learn SQL querying, exploratory data analysis, spreadsheet modeling, and executive-ready visual storytelling.',
    duration: '60 Days',
    modulesCount: 7,
    level: 'Beginner to Intermediate',
    skills: ['SQL', 'Pandas', 'Data Viz', 'Statistics'],
    learners: '60-day applied track',
  },
  {
    id: 'ui-ux-design',
    title: 'UI/UX Design',
    category: 'Product Design',
    description:
      'Practice user research, information architecture, design systems, accessible interfaces, and interactive prototyping.',
    duration: '45 Days',
    modulesCount: 6,
    level: 'All Levels',
    skills: ['Figma', 'Design Systems', 'Wireframing', 'Usability'],
    learners: '45-day studio track',
  },
  {
    id: 'artificial-intelligence',
    title: 'Artificial Intelligence',
    category: 'Applied AI & ML',
    description:
      'Understand machine learning foundations, prompt engineering, evaluation workflows, and applied LLM application patterns.',
    duration: '90 Days',
    modulesCount: 10,
    level: 'Intermediate',
    skills: ['Python', 'ML Basics', 'LLM Apps', 'Evaluation'],
    learners: '90-day deep track',
  },
  {
    id: 'cloud-computing',
    title: 'Cloud Computing',
    category: 'Infrastructure & DevOps',
    description:
      'Gain fluency in cloud architecture, containers, CI/CD pipelines, identity security, and scalable serverless hosting.',
    duration: '60 Days',
    modulesCount: 8,
    level: 'Intermediate',
    skills: ['Cloud Core', 'Docker', 'CI/CD', 'IAM Security'],
    learners: '60-day architecture track',
  },
]
