/* ==========================================================================
   SAMPLE DATA for the dashboard UI (frontend only).
   Every page reads from this file, so swapping it for real API calls later
   is a one-place change. Nothing here is real user data.
   ========================================================================== */

/* ---------- User ---------- */
export const USER = {
  name: "Priya Sharma",
  firstName: "Priya",
  initials: "PS",
  email: "priya.sharma@example.com",
  designation: "Frontend Developer",
  plan: "pro" as const,
  credits: { available: 342, monthly: 500, resetsIn: "12 days" },
  profileCompletion: 78,
};

/* ---------- Jobs ---------- */
export type WorkMode = "Remote" | "Hybrid" | "On-site";
export type EmploymentType = "Full-time" | "Internship" | "Part-time" | "Contract";

export type Job = {
  id: string;
  title: string;
  company: string;
  location: string;
  mode: WorkMode;
  type: EmploymentType;
  experience: string;
  salary: string;
  source: string;
  posted: string;
  postedDays: number;
  score: number;
  matched: string[];
  missing: string[];
  summary: string;
};

export const JOBS: Job[] = [
  {
    id: "postman-fe",
    title: "Frontend Engineer",
    company: "Postman",
    location: "Remote, India",
    mode: "Remote",
    type: "Full-time",
    experience: "2–4 yrs",
    salary: "₹18–24 LPA",
    source: "LinkedIn",
    posted: "2h ago",
    postedDays: 0,
    score: 92,
    matched: ["React.js", "TypeScript", "Next.js", "REST APIs"],
    missing: ["GraphQL"],
    summary:
      "Build and scale the web experiences used by millions of API developers. You'll own features end-to-end across our React and TypeScript codebase.",
  },
  {
    id: "cred-fs",
    title: "Full Stack Developer",
    company: "CRED",
    location: "Bengaluru",
    mode: "Hybrid",
    type: "Full-time",
    experience: "2–5 yrs",
    salary: "₹20–28 LPA",
    source: "Wellfound",
    posted: "5h ago",
    postedDays: 0,
    score: 86,
    matched: ["React.js", "Node.js", "PostgreSQL"],
    missing: ["Redis", "AWS"],
    summary: "Work across the stack on member-facing products, from React interfaces to Node.js services backed by PostgreSQL.",
  },
  {
    id: "zoho-react",
    title: "React Developer",
    company: "Zoho",
    location: "Chennai",
    mode: "On-site",
    type: "Full-time",
    experience: "1–3 yrs",
    salary: "₹9–14 LPA",
    source: "Naukri",
    posted: "1d ago",
    postedDays: 1,
    score: 78,
    matched: ["React.js", "JavaScript", "CSS"],
    missing: ["Redux Toolkit", "Jest"],
    summary: "Develop rich UI components for Zoho's suite of business apps with a focus on performance and accessibility.",
  },
  {
    id: "razorpay-sde",
    title: "SDE I — Web",
    company: "Razorpay",
    location: "Bengaluru",
    mode: "Hybrid",
    type: "Full-time",
    experience: "0–2 yrs",
    salary: "₹14–20 LPA",
    source: "Indeed",
    posted: "2d ago",
    postedDays: 2,
    score: 71,
    matched: ["JavaScript", "React.js"],
    missing: ["Go", "System design"],
    summary: "Join the payments dashboard team to build reliable, high-traffic web experiences for businesses across India.",
  },
  {
    id: "swiggy-intern",
    title: "Frontend Intern",
    company: "Swiggy",
    location: "Bengaluru",
    mode: "On-site",
    type: "Internship",
    experience: "0 yrs",
    salary: "₹50k / month",
    source: "Internshala",
    posted: "3d ago",
    postedDays: 3,
    score: 84,
    matched: ["React.js", "HTML", "CSS", "JavaScript"],
    missing: ["Testing"],
    summary: "A 6-month internship building consumer features with the web platform team, with a pre-placement offer opportunity.",
  },
  {
    id: "freshworks-ui",
    title: "UI Engineer",
    company: "Freshworks",
    location: "Chennai",
    mode: "Hybrid",
    type: "Full-time",
    experience: "3–6 yrs",
    salary: "₹22–30 LPA",
    source: "Glassdoor",
    posted: "4d ago",
    postedDays: 4,
    score: 74,
    matched: ["TypeScript", "React.js", "Design systems"],
    missing: ["Web performance", "Storybook"],
    summary: "Shape Freshworks' design system and help product teams ship consistent, accessible interfaces faster.",
  },
  {
    id: "remote-next",
    title: "Next.js Developer",
    company: "Hashnode",
    location: "Remote, Worldwide",
    mode: "Remote",
    type: "Contract",
    experience: "2+ yrs",
    salary: "$3–4k / month",
    source: "Remote OK",
    posted: "6d ago",
    postedDays: 6,
    score: 88,
    matched: ["Next.js", "React.js", "TypeScript", "Tailwind CSS"],
    missing: ["MongoDB"],
    summary: "Help build fast, SEO-friendly blogging experiences with Next.js for a global developer community.",
  },
  {
    id: "meesho-fe",
    title: "Frontend Developer",
    company: "Meesho",
    location: "Bengaluru",
    mode: "Hybrid",
    type: "Full-time",
    experience: "1–3 yrs",
    salary: "₹15–21 LPA",
    source: "Company site",
    posted: "1w ago",
    postedDays: 7,
    score: 81,
    matched: ["React.js", "JavaScript", "REST APIs"],
    missing: ["React Native"],
    summary: "Build high-conversion shopping experiences for millions of first-time internet users across Bharat.",
  },
];

export const JOB_SOURCES = ["LinkedIn", "Indeed", "Naukri", "Glassdoor", "Wellfound", "Internshala", "Remote OK", "Company site"];

/* ---------- Applications ---------- */
export type ApplicationStatus =
  | "Saved"
  | "Interested"
  | "Preparing"
  | "Applied"
  | "Assessment"
  | "Interview Scheduled"
  | "Interview Completed"
  | "Rejected"
  | "Offer Received"
  | "Accepted"
  | "Withdrawn";

export type Application = {
  id: string;
  role: string;
  company: string;
  status: ApplicationStatus;
  source: string;
  date: string;
  nextStep?: string;
  recruiter?: string;
  events: [string, string][]; // [label, date]
};

export const APPLICATIONS: Application[] = [
  { id: "a1", role: "React Developer", company: "Zoho", status: "Saved", source: "Naukri", date: "28 Nov", events: [["Saved job", "28 Nov"]] },
  {
    id: "a2",
    role: "Frontend Intern",
    company: "Swiggy",
    status: "Preparing",
    source: "Internshala",
    date: "27 Nov",
    nextStep: "Tailor resume for internship",
    events: [["Saved job", "26 Nov"], ["Started preparing", "27 Nov"]],
  },
  {
    id: "a3",
    role: "SDE I — Web",
    company: "Razorpay",
    status: "Applied",
    source: "Indeed",
    date: "25 Nov",
    nextStep: "Follow up on 2 Dec",
    recruiter: "Ankit Rao",
    events: [["Saved job", "22 Nov"], ["Application email sent", "25 Nov"]],
  },
  {
    id: "a4",
    role: "MERN Developer",
    company: "Groww",
    status: "Applied",
    source: "LinkedIn",
    date: "24 Nov",
    events: [["Applied on LinkedIn", "24 Nov"]],
  },
  {
    id: "a5",
    role: "UI Engineer",
    company: "Freshworks",
    status: "Assessment",
    source: "Glassdoor",
    date: "20 Nov",
    nextStep: "Take-home due 3 Dec",
    events: [["Applied", "18 Nov"], ["Assessment received", "20 Nov"]],
  },
  {
    id: "a6",
    role: "Full Stack Developer",
    company: "CRED",
    status: "Interview Scheduled",
    source: "Wellfound",
    date: "19 Nov",
    nextStep: "Technical interview · Tomorrow 11:00 AM",
    recruiter: "Meera Iyer",
    events: [["Applied", "15 Nov"], ["Recruiter call", "19 Nov"], ["Interview scheduled", "29 Nov"]],
  },
  {
    id: "a7",
    role: "Frontend Engineer",
    company: "PhonePe",
    status: "Interview Completed",
    source: "LinkedIn",
    date: "12 Nov",
    nextStep: "Send thank-you email",
    events: [["Applied", "8 Nov"], ["Interview round 1", "12 Nov"], ["Interview round 2", "26 Nov"]],
  },
  {
    id: "a8",
    role: "Frontend Developer",
    company: "Meesho",
    status: "Offer Received",
    source: "Company site",
    date: "5 Nov",
    nextStep: "Respond to offer by 6 Dec",
    recruiter: "Rohit Singh",
    events: [["Applied", "1 Nov"], ["Interviews", "12 Nov"], ["Offer received", "28 Nov"]],
  },
  { id: "a9", role: "Web Developer", company: "Paytm", status: "Rejected", source: "Naukri", date: "2 Nov", events: [["Applied", "2 Nov"], ["Not selected", "20 Nov"]] },
];

// Board columns group the detailed statuses into stages
export const PIPELINE_STAGES: { stage: string; statuses: ApplicationStatus[] }[] = [
  { stage: "Saved", statuses: ["Saved", "Interested", "Preparing"] },
  { stage: "Applied", statuses: ["Applied"] },
  { stage: "Assessment", statuses: ["Assessment"] },
  { stage: "Interviewing", statuses: ["Interview Scheduled", "Interview Completed"] },
  { stage: "Offer", statuses: ["Offer Received", "Accepted"] },
  { stage: "Closed", statuses: ["Rejected", "Withdrawn"] },
];

/* ---------- Resumes ---------- */
export const RESUMES = [
  { id: "r1", name: "Priya_Sharma_Frontend.pdf", label: "Frontend — main", updated: "26 Nov 2026", size: "184 KB", ats: 82, isDefault: true },
  { id: "r2", name: "Priya_Sharma_FullStack.pdf", label: "Full stack", updated: "14 Nov 2026", size: "201 KB", ats: 76, isDefault: false },
  { id: "r3", name: "Priya_Sharma_Internship.docx", label: "Internships", updated: "2 Oct 2026", size: "96 KB", ats: 69, isDefault: false },
];

export const PARSED_RESUME = {
  summary:
    "Frontend developer with 2+ years of experience building responsive web apps in React, Next.js and TypeScript. Passionate about clean UI, performance and accessibility.",
  skills: ["React.js", "Next.js", "TypeScript", "JavaScript", "Node.js", "Express.js", "PostgreSQL", "MongoDB", "Tailwind CSS", "REST APIs", "Git"],
  experience: [
    { role: "Frontend Developer", company: "Bluewave Labs", period: "Jan 2025 – Present" },
    { role: "Web Developer Intern", company: "Pixelcraft Studio", period: "Jun 2024 – Dec 2024" },
  ],
  education: [{ degree: "B.Tech, Computer Science", school: "VIT Vellore", period: "2020 – 2024" }],
  projects: ["JobBoard clone with Next.js", "Realtime chat app (Socket.io)", "E-commerce dashboard"],
  certifications: ["Meta Front-End Developer", "AWS Cloud Practitioner (in progress)"],
};

export const RESUME_SUGGESTIONS = [
  { title: "Quantify your impact", text: "Add numbers to 3 experience bullets — e.g. “reduced page load time by 40%”.", impact: "High" },
  { title: "Add missing in-demand skills", text: "GraphQL and Redis appear in 38% of your matching jobs. Add them if you have experience.", impact: "High" },
  { title: "Tighten your summary", text: "Your summary is 62 words. Aim for 35–45 words focused on your target role.", impact: "Medium" },
  { title: "Use standard section titles", text: "Rename “What I've built” to “Projects” so ATS systems parse it correctly.", impact: "Low" },
];

/* ---------- Notifications & reminders ---------- */
export const NOTIFICATIONS = [
  { id: "n1", title: "12 new jobs match your profile", time: "10 min ago", unread: true },
  { id: "n2", title: "Interview with CRED tomorrow at 11:00 AM", time: "1h ago", unread: true },
  { id: "n3", title: "Follow up with Razorpay is due", time: "3h ago", unread: true },
  { id: "n4", title: "Freshworks job closes in 2 days", time: "Yesterday", unread: false },
];

export const REMINDERS = [
  { id: "m1", type: "Interview", title: "Technical interview · CRED", when: "Tomorrow, 11:00 AM" },
  { id: "m2", type: "Follow-up", title: "Follow up with Razorpay", when: "2 Dec, 10:00 AM" },
  { id: "m3", type: "Deadline", title: "Freshworks take-home due", when: "3 Dec, 6:00 PM" },
  { id: "m4", type: "Offer", title: "Respond to Meesho offer", when: "6 Dec" },
];

export const JOB_ALERTS = [
  { id: "j1", name: "Remote React roles", query: "React · Remote · ₹15 LPA+", frequency: "Daily", newCount: 12, active: true },
  { id: "j2", name: "Bengaluru frontend", query: "Frontend · Bengaluru · Hybrid", frequency: "Daily", newCount: 7, active: true },
  { id: "j3", name: "Next.js contracts", query: "Next.js · Contract · Remote", frequency: "Weekly", newCount: 3, active: false },
];

/* ---------- Activity ---------- */
export const ACTIVITY = [
  { text: "Offer received from Meesho", time: "28 Nov" },
  { text: "Interview scheduled with CRED", time: "27 Nov" },
  { text: "Application email sent to Razorpay", time: "25 Nov" },
  { text: "Resume “Frontend — main” updated", time: "26 Nov" },
];

/* ---------- Emails ---------- */
export const EMAIL_TYPES = ["Job application", "Recruiter outreach", "Follow-up", "Interview thank-you"] as const;
export const EMAIL_TONES = ["Formal", "Friendly"] as const;

export const SENT_EMAILS = [
  { id: "e1", to: "Ankit Rao · Razorpay", subject: "Application for SDE I — Web", type: "Job application", date: "25 Nov", status: "Sent" },
  { id: "e2", to: "Meera Iyer · CRED", subject: "Thank you for your time today", type: "Interview thank-you", date: "19 Nov", status: "Sent" },
  { id: "e3", to: "Hiring team · Groww", subject: "Following up on my application", type: "Follow-up", date: "—", status: "Draft" },
];

/* ---------- Assistant ---------- */
export const CHAT_SUGGESTIONS = [
  "Find 10 remote React jobs",
  "Compare my resume with the CRED job",
  "What skills am I missing most often?",
  "Prepare interview questions for CRED",
  "Show my pending applications",
];

export const CONVERSATIONS = ["Remote React jobs search", "CRED interview prep", "Improve my summary", "Salary for SDE I in Bengaluru"];

/* ---------- Analytics (last 8 weeks) ---------- */
export const ANALYTICS = {
  weeklyApplications: [
    { label: "Oct 6", value: 2 },
    { label: "Oct 13", value: 4 },
    { label: "Oct 20", value: 3 },
    { label: "Oct 27", value: 6 },
    { label: "Nov 3", value: 5 },
    { label: "Nov 10", value: 8 },
    { label: "Nov 17", value: 7 },
    { label: "Nov 24", value: 9 },
  ],
  responseRate: [
    { label: "Oct 6", value: 0 },
    { label: "Oct 13", value: 25 },
    { label: "Oct 20", value: 33 },
    { label: "Oct 27", value: 17 },
    { label: "Nov 3", value: 40 },
    { label: "Nov 10", value: 38 },
    { label: "Nov 17", value: 43 },
    { label: "Nov 24", value: 44 },
  ],
  funnel: [
    { label: "Applied", value: 44 },
    { label: "Responded", value: 16 },
    { label: "Interviewed", value: 9 },
    { label: "Offers", value: 2 },
  ],
  topSkills: [
    { label: "React.js", value: 86 },
    { label: "TypeScript", value: 64 },
    { label: "Node.js", value: 41 },
    { label: "GraphQL", value: 38 },
    { label: "Redis", value: 27 },
    { label: "AWS", value: 25 },
  ],
  sources: [
    { label: "LinkedIn", value: 96 },
    { label: "Naukri", value: 58 },
    { label: "Indeed", value: 41 },
    { label: "Wellfound", value: 27 },
    { label: "Internshala", value: 14 },
    { label: "Other", value: 12 },
  ],
  companies: [
    { name: "Razorpay", openings: 9 },
    { name: "CRED", openings: 7 },
    { name: "Swiggy", openings: 6 },
    { name: "Zoho", openings: 5 },
  ],
};

/* ---------- Billing (sample history) ---------- */
export const CREDIT_HISTORY = [
  { id: "c1", operation: "Cover letter generation", credits: -5, balance: 342, date: "29 Nov" },
  { id: "c2", operation: "Job compatibility analysis", credits: -2, balance: 347, date: "29 Nov" },
  { id: "c3", operation: "Application email generation", credits: -2, balance: 349, date: "28 Nov" },
  { id: "c4", operation: "Resume analysis", credits: -5, balance: 351, date: "27 Nov" },
  { id: "c5", operation: "Monthly allocation", credits: 500, balance: 500, date: "13 Nov" },
];

export const INVOICES = [
  { id: "INV-2026-011", plan: "Pro · Monthly", amount: 299, date: "13 Nov 2026", status: "Paid" },
  { id: "INV-2026-010", plan: "Pro · Monthly", amount: 299, date: "13 Oct 2026", status: "Paid" },
  { id: "INV-2026-009", plan: "Pro · Monthly", amount: 299, date: "13 Sep 2026", status: "Failed" },
];
