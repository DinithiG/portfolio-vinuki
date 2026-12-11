/* ==================================================================
   ✏️  THIS IS THE ONLY FILE YOU NEED TO EDIT.
   Every word on the website comes from here. Change the text inside
   the quotes, save (or "Commit changes" on GitHub) and Vercel will
   update the live site in about a minute.

   Tips
   - Keep the quotes "..." and the commas at the end of lines.
   - To remove an item from a list, delete the whole { ... }, block.
   - To add one, copy an existing { ... }, block and change it.
   - Images go in the /public folder; refer to them as "/my-image.jpg".
=================================================================== */
import type { SiteConfig, SiteContent } from "../types";

export const SITE_CONFIG: SiteConfig = {
  // Shown in the browser tab and in Google results
  title: "Vinuki | Portfolio",
  description: "Hi, I'm Vinuki. This is my portfolio: my work, projects and how to reach me.",
  author: "Vinuki",
  initials: "V", // the little logo in the top-left corner
  lang: "en",

  navLinks: [
    { text: "Work", href: "/#experience" },
    { text: "Projects", href: "/#projects" },
    { text: "Skills", href: "/#skills" },
    { text: "About", href: "/#about" },
  ],

  // Delete any line you don't use. Add more the same way.
  socialLinks: [
    { text: "LinkedIn", href: "https://www.linkedin.com/" },
    { text: "GitHub", href: "https://github.com/vinukkii" },
    { text: "Instagram", href: "https://www.instagram.com/" },
  ],

  // Picture shown when the link is shared on WhatsApp, LinkedIn, etc.
  socialImage: "/profile.svg",

  // Upload your CV to /public (e.g. /public/Vinuki_CV.pdf) and put its
  // name here. Leave it as "" to hide the "CV" button.
  resume: "",
};

export const SITE_CONTENT: SiteContent = {
  hero: {
    greeting: "Hi, I'm Vinuki 👋",
    // The big heading. The "highlight" part gets a coloured underline.
    headline: "I design, build and",
    highlight: "make ideas real",
    summary:
      "Write two or three sentences about yourself here: what you study or do, what you're good at, and what kind of work or opportunities you're looking for.",
    // Put your photo in /public (e.g. /public/vinuki.jpg) and change this.
    // A portrait (taller than wide) photo looks best.
    image: "/profile.svg",
    location: "Colombo, Sri Lanka",
    available: true, // shows a green "open to work" dot; set false to hide
    availableText: "Open to opportunities",
  },

  // The "Right now" card in the top section. 3 or 4 lines works best.
  now: [
    { emoji: "📚", text: "Studying something interesting" },
    { emoji: "💼", text: "Working on a cool project" },
    { emoji: "🎯", text: "Learning a new skill" },
    { emoji: "☕", text: "Fuelled by tea and curiosity" },
  ],

  // Four small number cards. Change to anything you're proud of.
  stats: [
    { value: "3+", label: "years of study" },
    { value: "5", label: "projects built" },
    { value: "2", label: "internships" },
    { value: "∞", label: "ideas in the notes app" },
  ],

  // Group your skills however you like (tools, languages, soft skills...)
  skills: [
    { group: "Core skills", items: ["Skill one", "Skill two", "Skill three", "Skill four", "Skill five"] },
    { group: "Tools", items: ["Figma", "Canva", "Excel", "Notion", "Google Workspace"] },
    { group: "Soft skills", items: ["Communication", "Teamwork", "Problem solving", "Leadership"] },
  ],

  // Newest first. "summary" is a list of bullet points.
  experience: [
    {
      position: "Your Job Title",
      company: "Company Name",
      startDate: "Jan 2025",
      endDate: "Present", // "Present" marks it as your current role
      location: "Colombo, Sri Lanka",
      summary: [
        "What you did, starting with a verb: built, led, designed, improved...",
        "A result you're proud of, with a number if you can.",
        "Another responsibility or achievement.",
      ],
      tags: ["Skill", "Tool", "Another tool"],
    },
    {
      position: "Intern Title",
      company: "Another Company",
      startDate: "Jun 2024",
      endDate: "Dec 2024",
      location: "Remote",
      summary: ["What you worked on during this role.", "Something you learned or delivered."],
      tags: ["Skill", "Tool"],
    },
  ],

  // The first project is shown bigger. Images are optional: leave
  // image out and a colourful placeholder is shown instead.
  projects: [
    {
      name: "Featured Project",
      subtitle: "One line about what it is",
      category: "Category",
      summary:
        "Describe the project: the problem, what you made, and how it turned out. Two or three sentences is plenty.",
      links: [
        { text: "View", href: "https://example.com" },
        { text: "Code", href: "https://github.com/vinukkii" },
      ],
    },
    {
      name: "Second Project",
      subtitle: "Short description",
      category: "Category",
      summary: "A short description of this project and your role in it.",
      links: [{ text: "View", href: "https://example.com" }],
    },
    {
      name: "Third Project",
      subtitle: "Short description",
      category: "Category",
      summary: "A short description of this project and your role in it.",
    },
  ],

  education: [
    {
      title: "BSc (Hons) in Your Degree",
      place: "University Name",
      years: "2022 - 2026",
      note: "A highlight: a grade, award, society or final-year project.",
    },
    {
      title: "G.C.E. Advanced Level",
      place: "School Name",
      years: "2021",
    },
  ],

  about: {
    // Each item is one paragraph.
    paragraphs: [
      "Hello! Write a friendly introduction here: who you are, where you're from and what got you into your field.",
      "Talk about what you enjoy working on and what you'd like to do next.",
      "End with an invitation, like: Feel free to reach out, I'd love to connect!",
    ],
    // Little stickers next to your bio. Keep them short and fun.
    funFacts: ["🎨 Loves art", "✈️ Wants to travel", "🎧 Always has music on", "🌱 Plant parent"],
    email: "your.email@example.com",
    phone: "", // leave "" to hide
  },
};
