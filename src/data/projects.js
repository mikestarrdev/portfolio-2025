export const projects = [
  {
    title: 'AeroLeads',
    description:
      'Computer vision tool that scans satellite imagery to identify properties and generate qualified leads for service companies.',
    image: '/aeroleads.webp',
    tech: ['Next.js', 'TypeScript', 'Claude Vision API', 'Google Maps Static/Geocoding APIs'],
    links: [{ label: 'Live Site', href: 'https://aeroleads.app/' }],
  },
  {
    title: 'Preflight',
    description:
      "Checks Meta ad copy, creatives, and landing pages against Meta's advertising policy before you spend on media. Flags each violation with the exact policy clause cited and a compliant rewrite. Backed by a public eval suite of 136 labeled cases with published before and after numbers.",
    image: '/preflight.webp',
    tech: ['Next.js', 'TypeScript', 'RAG', 'Supabase/pgvector', 'Claude API', 'Evals'],
    links: [
      { label: 'Live Site', href: 'https://www.preflightads.com/' },
      { label: 'GitHub', href: 'https://github.com/mikestarrdev/preflight' },
    ],
  },
  {
    title: 'Hermes Agent Skills',
    description:
      'Personal AI agent (Telegram-based, running on a self-hosted VPS) with custom skills for Obsidian vault workflows, fitness tracking, and personal finance tracking.',
    image: '/hermes.webp',
    tech: ['Node.js', 'Claude API', 'Telegram Bot API'],
    links: [
      {
        label: 'Obsidian Vault Skill (GitHub)',
        href: 'https://github.com/mikestarrdev/obsidian-voice-notes-vault',
      },
      {
        label: 'Fitness Tracker (GitHub)',
        href: 'https://github.com/mikestarrdev/hermes-health-tracker',
      },
    ],
    note: 'Finance tracker: demo only, no public repo.',
  },
  {
    title: 'AI Voice Receptionist for ProClean',
    description:
      'Built and deployed a voice AI receptionist for ProClean, a cleaning services company. Handles live inbound calls: answering questions, capturing leads, and routing calls without a human on the line.',
    image: '/proclean.webp',
    tech: ['Voice AI', 'LLM Integration', 'Telephony API'],
    links: [{ label: 'Call to try it live', href: 'tel:+17153122918' }],
  },
  {
    title: 'Starberry System',
    description:
      'Designed the UX and built the complete frontend for an AgTech startup developing vertical strawberry farming technology, using Claude to accelerate development. Responsive marketing site and investor-facing materials supporting seed funding efforts.',
    image: '/starberry.webp',
    tech: ['TypeScript', 'React', 'Next.js', 'TailwindCSS', 'Claude'],
    links: [{ label: 'Live Site', href: 'https://starberrysystem.com' }],
  },
  {
    title: 'AirSwap Web',
    description:
      'Trading platform with over $4B in total volume. Contributed features and maintained the core interface.',
    image: '/airswap-web.webp',
    tech: ['TypeScript', 'React', 'Styled Components', 'Redux'],
    links: [
      { label: 'GitHub', href: 'https://github.com/airswap/airswap-web' },
      { label: 'Live Site', href: 'https://swap.eth.limo/#/' },
    ],
  },
  {
    title: 'AirSwap Member Dashboard',
    description:
      'Staking interface and dashboard. Built the staking modal, wallet connection, and reusable UI components.',
    image: '/airswap-member-dashboard.webp',
    tech: ['TypeScript', 'React', 'Tailwind'],
    links: [
      { label: 'GitHub', href: 'https://github.com/airswap/airswap-member-dashboard' },
      { label: 'Live Site', href: 'https://dao.airswap.eth.limo/' },
      { label: 'Demo', href: 'https://vimeo.com/874258804?share=copy' },
    ],
  },
]
