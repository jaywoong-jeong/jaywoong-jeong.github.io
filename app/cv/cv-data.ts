// CV-only data (education, experience, awards, activities).
// Publications come from PUBLICATIONS in ../data.tsx.

export type CVDegree = {
  degree: string
  institution: string
  location: string
  years: string
  crossRegistration?: { institution: string; location: string }
  majorDetail?: string
  advisor?: string
  description?: string
}

export type CVExperience = {
  institution: string
  institutionUrl?: string
  location?: string
  position?: string
  group?: string
  groupUrl?: string
  year: string
  advisors?: string[]
  mentor?: string
  description: string
}

export type CVAward = {
  year: string
  name: string
  url?: string
  description?: string
}

export const CV_EDUCATION: CVDegree[] = [
  {
    degree:
      'B.S. in Transdisciplinary Studies & Mathematical Sciences (Double Major)',
    institution: 'KAIST',
    location: 'Daejeon, South Korea',
    years: 'Expected 2027',
    majorDetail: 'Individually Designed Major in Human–AI Interaction',
    advisor: 'Alice Oh',
  },
  {
    degree: 'Exchange Student',
    institution: 'Wellesley College',
    location: 'Wellesley, MA',
    years: 'Spring 2026',
    crossRegistration: { institution: 'MIT', location: 'Cambridge, MA' },
    description:
      'Relevant Coursework — Rethinking Algorithmic Culture (MAS.S61) with Karrie Karahalios at the MIT Media Lab.',
  },
]

export const CV_RESEARCH: CVExperience[] = [
  {
    institution: 'MIT',
    institutionUrl: 'https://www.mit.edu/',
    location: 'Cambridge, MA',
    position: 'Research Intern',
    group: 'Laboratory for Information and Decision Systems (LIDS)',
    groupUrl: 'https://lids.mit.edu/',
    year: '2026 — Present',
    advisors: ['Asuman Özdağlar'],
    mentor: 'Chanwoo Park',
    description:
      'Build datasets and reinforcement learning pipelines to study how LLM teams make decisions with distributed information.',
  },
  {
    institution: 'KAIST',
    institutionUrl: 'https://www.kaist.ac.kr/en/',
    location: 'Daejeon, South Korea',
    position: 'Research Assistant',
    group: 'AI Experience Lab',
    groupUrl: 'https://ai-experience-lab.github.io/',
    year: '2024 — 2026',
    advisors: ['Tak Yeon Lee'],
    description:
      'Led DramaForge development for script adaptation and co-authored Gaze2Prompt on multimodal input from eye tracking.',
  },
  {
    institution: 'KAIST',
    institutionUrl: 'https://www.kaist.ac.kr/en/',
    location: 'Daejeon, South Korea',
    position: 'Research Intern',
    group: 'Collaborative Social Technologies Lab',
    groupUrl: 'https://cstlab.org/',
    year: '2025',
    advisors: ['Joseph Seering'],
    description:
      'Piloted a study of human team collaboration and proposed annotation and analysis schemas for TIDES, a bilingual dataset.',
  },
  {
    institution: 'MIT',
    institutionUrl: 'https://www.mit.edu/',
    location: 'Cambridge, MA (Hybrid)',
    position: 'Research Intern',
    group: 'Sloan School of Management',
    groupUrl: 'https://mitsloan.mit.edu/',
    year: '2024 — 2025',
    advisors: ['Johan Chu'],
    description:
      'Built a scandal classifier to study attention shifts and examined durable dominance in Korean film and television.',
  },
]

export const CV_COLLABORATIONS: CVExperience[] = [
  {
    institution: 'LLM-Assisted Sensemaking Across Civic Dialogues',
    group: 'MIT Center for Constructive Communication',
    groupUrl: 'https://www.ccc.mit.edu/',
    year: '2026 — Present',
    description:
      'Develop methods to help policymakers map perspectives across civic dialogues and trace them to their sources, with Brandon Roy.',
  },
  {
    institution: 'Gaze-Grounded Web Accessibility',
    group: 'University of Utah and Carnegie Mellon University',
    year: '2026 — Present',
    description:
      'Map eye-tracking data to web elements to support screen-reader navigation, with Yue Jiang and Jeffrey P. Bigham.',
  },
  {
    institution: 'Electoral Opinion Trajectories with LLM Personas',
    group: 'MIT Sloan School of Management',
    groupUrl: 'https://mitsloan.mit.edu/',
    year: '2026 — Present',
    description:
      'Evaluate electoral trajectory fidelity using LLM personas that update beliefs in response to media exposure, with Robin Na.',
  },
]

export const CV_AWARDS: CVAward[] = [
  {
    year: '2026',
    name: 'Best Poster Award, NeurIPS Workshop on Neuro-Symbolic Embodied Intelligence (NEmo)',
    description:
      'For “Human-Grounded Representations for Neuro-Symbolic Monitoring of Multi-Agent Coordination.”',
  },
  {
    year: '2026',
    name: 'Korea-U.S. Advanced Industry Youth Exchange Scholarship, KIAT',
    description:
      '$9,000 scholarship supporting STEM exchange study in the United States.',
  },
  {
    year: '2026',
    name: 'Undergraduate Research Grant, Taejae Research Foundation',
    description:
      '$7,000 research grant supporting independent undergraduate research.',
  },
  {
    year: '2026',
    name: 'Kim Young-Han Global Leader Scholarship, KAIST',
    description:
      '$3,000 merit scholarship awarded to 1 undergraduate in the department.',
  },
  {
    year: '2025',
    name: 'Undergraduate Research Program Grand Prix (President’s Award), KAIST',
    description:
      'For DramaForge (1st in its division). One of 3 recipients selected from among KAIST undergraduates.',
  },
  {
    year: '2025',
    name: 'Best Poster Award, ACM UbiComp/ISWC',
    description:
      'For “Gaze2Prompt: Turning Eye-Tracking Data into Visual Prompts for Multimodal LLMs.”',
  },
  {
    year: '2025 — 2026',
    name: 'Undergraduate Research Program Grant, KAIST',
    description:
      '$3,000 in initial funding (2025) and $4,000 in follow-on funding (2026) for DramaForge.',
  },
  {
    year: '2022 — 2027',
    name: 'National Science & Technology Scholarship, Korea Student Aid Foundation',
    description: 'Full-tuition merit scholarship with a stipend.',
  },
]

export const CV_PROFESSIONAL: CVExperience[] = [
  {
    year: '2025 — 2026',
    institution: 'TRAX',
    location: 'Seoul, South Korea',
    position: 'Co-founder & Software Engineer',
    description:
      'Led user research and software development for an asynchronous music collaboration tool.',
  },
  {
    year: '2023',
    institution: 'Company K Partners',
    location: 'Seoul, South Korea',
    position: 'Venture Capital Intern',
    description:
      'Evaluated technology startups and supported investment due diligence.',
  },
  {
    year: '2022',
    institution: 'Hiconsy (edtech startup)',
    location: 'Seoul, South Korea',
    position: 'Researcher',
    description: 'Studied educational materials and conducted user research.',
  },
]

export const CV_ACTIVITIES: CVAward[] = [
  {
    year: '2026',
    name: 'MIT/Wellesley Toons',
    description: 'Tenor and bass, including solo performances.',
  },
  {
    year: '2022 — 2025',
    name: 'KAIST Acting & Theatre Club',
    description:
      'Led acting, design, and improvisation training across four productions.',
  },
  {
    year: '2024',
    name: 'Global Entrepreneurship Summer School',
    description: 'Fellow and first-place pitch winner.',
  },
  {
    year: '2022 — 2023',
    name: 'KAIST Science Outreach Program (KSOP)',
    description:
      'Provided mentoring and career guidance to socioeconomically disadvantaged middle school students.',
  },
  {
    year: '2022',
    name: 'Leeds–KAIST International Leadership Program',
    description:
      'One of 14 KAIST representatives in a program on sustainable cities.',
  },
]
