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
  },
  {
    id: 2,
    title: 'Open Source Contributor (Merged PRs)',
    organization: 'BerriAI/litellm, accordproject/apap & gods-eye-view',
    date: '2026',
    description: 'Merged production bug fixes in BerriAI/litellm (#42887: URL slash sanitization), accordproject/apap (#357: int32 ID & offset validation), and bilawalsidhu/gods-eye-view (#722: 502 & cache guard), with active PRs in RocketChat and AsyncAPI.',
    icon: FaStar,
    category: 'community',
  },
  {
    id: 3,
    title: "2nd Place (Best Innovation) — HackIndia '25",
    organization: 'HackIndia Ahmedabad Regional',
    date: '2025',
    description: 'Awarded 2nd Place in a 36-hour hackathon for MediTrack, an AI-powered hospital inventory shortage predictor and automated reorder alert system.',
    icon: FaMedal,
    category: 'hackathon',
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
