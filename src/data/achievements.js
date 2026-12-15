import { FaTrophy, FaMedal, FaStar, FaAward } from 'react-icons/fa6';

export const achievements = [
  {
    id: 1,
    title: "2nd Place — CodingGita HackSprint '26",
    organization: 'CodingGita (30-Hr Hackathon)',
    date: '2026',
    description: 'Won 2nd Place and ₹3,000 cash prize for building Digital Twin Autopilot, an AI-powered cross-platform responder with Groq LPU, RAG memory, and a live Kill Switch.',
    icon: FaTrophy,
    category: 'hackathon',
    links: [
      { label: 'Demo Video', url: 'https://res.cloudinary.com/dztrqgnkx/video/upload/v1786873147/WhatsApp_Video_2026-07-10_at_8.49.19_PM_1_un3epl.mp4' },
      { label: 'Repo', url: 'https://github.com/Raushankumar0720/digital-twin-autopilot' },
    ],
  },
  {
    id: 2,
    title: 'Open Source Contributor (Merged PRs)',
    organization: 'BerriAI/litellm, accordproject/apap & gods-eye-view',
    date: '2026',
    description: 'Merged production bug fixes across major open-source codebases, with active PRs in RocketChat and AsyncAPI.',
    icon: FaStar,
    category: 'community',
    links: [
      { label: 'litellm #42887', url: 'https://github.com/BerriAI/litellm/pull/42887' },
      { label: 'apap #357', url: 'https://github.com/accordproject/apap/pull/357' },
      { label: 'gods-eye-view #722', url: 'https://github.com/bilawalsidhu/gods-eye-view/pull/722' },
    ],
  },
  {
    id: 3,
    title: "2nd Place (Best Innovation) — HackIndia '25",
    organization: 'HackIndia Ahmedabad Regional',
    date: '2025',
    description: 'Awarded 2nd Place in a 36-hour hackathon for MediTrack, an AI-powered hospital inventory shortage predictor and automated reorder alert system.',
    icon: FaMedal,
    category: 'hackathon',
    links: [
      { label: 'MediTrack Repo', url: 'https://github.com/Raushankumar0720/MediTrack' },
    ],
  },
  {
    id: 4,
    title: 'B.E. CSE Academic Excellence (8.93 CGPA)',
    organization: 'Swaminarayan University',
    date: '2025–2026',
    description: 'Maintaining an 8.93/10 CGPA across Semesters 1 & 2 (9.00 & 8.86) while shipping production full-stack apps and solving C++ DSA on LeetCode.',
    icon: FaAward,
    category: 'academic',
  },
];
