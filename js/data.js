/* ==========================================================
   Estudiar - sample data (hardcoded, no database)
   The dashboard stats and charts are calculated from this,
   so the numbers always match what the chart shows.
   ========================================================== */

// Days of the week used on the chart's x-axis
const WEEK_DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

// Hours studied per day, per subject, for the current week
const SUBJECTS = [
  { name: "Web Development",   color: "#ffc83d", hours: [1.5, 0,    2,   0,    0, 0,   1] },
  { name: "UX Design",         color: "#6ea8ff", hours: [0.75, 0,   0.5, 0,    0, 1.5, 0] },
  { name: "Project Quality",   color: "#7be0c3", hours: [0,   1,    0,   0.75, 0, 1,   0] },
  { name: "Decision Making",   color: "#ff9fb2", hours: [0,   0.75, 0,   0.75, 0, 0,   0] },
  // More subjects to log time against. The demo week has no hours in these.
  { name: "Database Management", color: "#c3a6ff", hours: [0, 0, 0, 0, 0, 0, 0] },
  { name: "Data Warehousing",  color: "#ff9a52", hours: [0, 0, 0, 0, 0, 0, 0] },
  { name: "Programming",       color: "#9be564", hours: [0, 0, 0, 0, 0, 0, 0] },
  { name: "Statistics",        color: "#4fd8f0", hours: [0, 0, 0, 0, 0, 0, 0] },
  { name: "Language & Writing", color: "#ff6b6b", hours: [0, 0, 0, 0, 0, 0, 0] },
  { name: "Other",             color: "#b8bdd9", hours: [0, 0, 0, 0, 0, 0, 0] }
];

const WEEKLY_GOAL_HOURS = 15;
const GROUPS_JOINED = 3;

// Who is studying right now
const STUDYING_NOW = [
  { name: "Aina",   initials: "AN", subject: "Database Systems", minutes: 42 },
  { name: "Daniel", initials: "DR", subject: "Calculus II",      minutes: 18 },
  { name: "Sofea",  initials: "SL", subject: "Web Design",       minutes: 65 }
];

// Upcoming group study sessions ("inDays" = how many days from today,
// so the dates on the dashboard are always in the future)
const UPCOMING = [
  { id: "s1", inDays: 1, title: "Web Dev revision",   group: "Web Wizards",  time: "8:00 PM" },
  { id: "s2", inDays: 3, title: "UX case study prep", group: "UX Circle",    time: "3:30 PM" },
  { id: "s3", inDays: 5, title: "Quality mgmt recap", group: "PQ Study Hub", time: "9:00 PM" }
];

// ----------------------------------------------------------
// Feed posts (feed.html). "subject" must match a name in SUBJECTS
// so the tag colour lines up with the dashboard chart.
// ----------------------------------------------------------
const FEED_POSTS = [
  { name: "Aina Najwa",   initials: "AN", subject: "Web Development", minutes: 75,  time: "12 min ago", likes: 14,
    text: "Finally got my navbar to collapse properly on mobile. Bootstrap breakpoints make sense now." },
  { name: "Daniel Raj",   initials: "DR", subject: "Project Quality", minutes: 50,  time: "40 min ago", likes: 6,
    text: "Went through the cost of quality categories again. Prevention vs failure costs is easier with real examples." },
  { name: "Sofea Lee",    initials: "SL", subject: "UX Design",       minutes: 90,  time: "1 h ago",    likes: 21,
    text: "Finished a heuristic evaluation of a clinic booking app. Found 9 issues, mostly around error messages." },
  { name: "Irfan Hakim",  initials: "IH", subject: "Decision Making", minutes: 45,  time: "2 h ago",    likes: 4,
    text: "Practised building a decision matrix for our group case. Weighting the criteria is the hard part." },
  { name: "Nurul Izzah",  initials: "NI", subject: "Web Development", minutes: 120, time: "3 h ago",    likes: 17,
    text: "Two hours on Chart.js. Stacked bars are way easier than I expected. Looking for someone to compare dashboards with." },
  { name: "Wei Jian",     initials: "WJ", subject: "UX Design",       minutes: 60,  time: "5 h ago",    likes: 9,
    text: "Drafted personas for my assignment. Starting with real interview quotes helped a lot." },
  { name: "Aisyah Rahim", initials: "AR", subject: "Project Quality", minutes: 80,  time: "Yesterday",  likes: 11,
    text: "Made flashcards for quality management tools: Pareto charts, fishbone diagrams and control charts." },
  { name: "Hafiz Zulkifli", initials: "HZ", subject: "Decision Making", minutes: 35, time: "Yesterday", likes: 3,
    text: "Short session on bounded rationality. Anyone want to do a quick quiz swap tonight?" }
];

// ----------------------------------------------------------
// Members (members.html)
// ----------------------------------------------------------
const MEMBERS = [
  { name: "Aina Najwa",     initials: "AN", course: "Information Systems",  subject: "Web Development", hours: 14.5, days: 7, studying: true },
  { name: "Sofea Lee",      initials: "SL", course: "Business Computing",   subject: "UX Design",       hours: 12.0, days: 6, studying: true },
  { name: "Hisham",         initials: "H",  course: "Information Systems",  subject: "Web Development", hours: 11.5, days: 6, studying: false },
  { name: "Nurul Izzah",    initials: "NI", course: "Computer Science",     subject: "Web Development", hours: 10.25, days: 5, studying: false },
  { name: "Daniel Raj",     initials: "DR", course: "Business Computing",   subject: "Project Quality", hours: 9.0,  days: 5, studying: true },
  { name: "Aisyah Rahim",   initials: "AR", course: "Information Systems",  subject: "Project Quality", hours: 8.5,  days: 4, studying: false },
  { name: "Wei Jian",       initials: "WJ", course: "Computer Science",     subject: "UX Design",       hours: 7.75, days: 5, studying: false },
  { name: "Irfan Hakim",    initials: "IH", course: "Business Computing",   subject: "Decision Making", hours: 6.0,  days: 4, studying: false },
  { name: "Hafiz Zulkifli", initials: "HZ", course: "Information Systems",  subject: "Decision Making", hours: 4.5,  days: 3, studying: false },
  { name: "Mei Ling",       initials: "ML", course: "Computer Science",     subject: "UX Design",       hours: 3.0,  days: 2, studying: false }
];

// ----------------------------------------------------------
// Subjects typed in by the user ("Add my own subject")
// ----------------------------------------------------------

// Colours handed out to typed-in subjects. The same name always
// gets the same colour, so a subject looks the same everywhere.
const CUSTOM_COLORS = ["#f7b267", "#a0e7e5", "#d0a2f7", "#b4f8c8", "#ffaebc", "#fbe7c6", "#8fc1ff", "#e6e6a0"];

function colorForSubject(name) {
  const known = SUBJECTS.find(s => s.name.toLowerCase() === name.toLowerCase());
  if (known) return known.color;
  let hash = 0;
  for (const ch of name.toLowerCase()) hash = (hash * 31 + ch.charCodeAt(0)) >>> 0;
  return CUSTOM_COLORS[hash % CUSTOM_COLORS.length];
}

// Checks and tidies a typed subject. "existing" = other typed subjects,
// so "python" and "Python" end up as one subject.
function cleanSubject(raw, existing = []) {
  const name = String(raw).trim().replace(/\s+/g, " ");
  if (name.length < 2 || name.length > 30) {
    return { ok: false, error: "Type a subject between 2 and 30 characters." };
  }
  if (!/^[\p{L}\p{N} &.,'()\/+-]+$/u.test(name)) {
    return { ok: false, error: "Use letters, numbers and simple punctuation only." };
  }
  const match = [...SUBJECTS.map(s => s.name), ...existing].find(n => n.toLowerCase() === name.toLowerCase());
  return { ok: true, name: match || name.charAt(0).toUpperCase() + name.slice(1) };
}
