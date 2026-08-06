import type { Profile, EducationItem, ContactInfo } from "@/types/profile";

/**
 * Single source of truth for personal profile content.
 * Content is drawn from PORTFOLIO_CONTENT.md. Where information is still
 * missing, a "TODO" placeholder is used rather than invented content.
 */
export const profile: Profile = {
  name: "Ahmed Alhebshi",
  arabicName: "أحمد الحبشي",
  title: "AI Engineer & Software Developer",
  location: "Jeddah, Saudi Arabia",
  email: "a.alhabshi2002@gmail.com",
  phone: "+966 535744113",
  social: {
    linkedin: "https://www.linkedin.com/in/ahmed-alhabshi",
    github: "https://github.com/AhmedAlhabshi",
    website: "", // TODO: final domain not yet chosen (ahmedalhebshi.com / .dev)
  },
  cvUrl: "/files/Ahmed_Alhebshi_CV.pdf",

  headline: "AI Engineer & Software Developer",
  shortIntro:
    "I build practical AI-powered systems, web applications, and automation solutions that turn real-world business challenges into efficient digital products.",
  availability: "Open to AI & Software Development Opportunities",

  aboutShort:
    "I am an Artificial Intelligence graduate from Bahçeşehir University with hands-on experience in software development, automation, and IT. My focus is turning technical ideas into useful products that solve clear business and user problems.",
  aboutFull: [
    "I studied Artificial Intelligence at Bahçeşehir University and developed practical experience across software development, automation, and IT. That combination gave me a strong technical foundation and a clear interest in applying AI beyond the classroom.",
    "I build practical AI-powered products, scalable web platforms, and automation systems that solve real business problems. Misnad, the Diamond Tools E-commerce Platform, and the Automated Booking System each reflect a different way technology can simplify complex work and create useful outcomes.",
    "I start by understanding the user and business need, then design the solution, build it, test it, and continuously improve it. This end-to-end approach keeps the technology focused on the problem it is meant to solve.",
  ],
  strengths: [
    "Product thinking",
    "AI & software implementation",
    "End-to-end project ownership",
    "Continuous learning and adaptation",
  ],

  languages: [
    { name: "Arabic", level: "Native" },
    { name: "English", level: "Fluent" },
    { name: "Turkish", level: "Intermediate" },
  ],
};

export const education: EducationItem[] = [
  {
    institution: "Bahçeşehir University",
    degree: "Bachelor of Science in Artificial Intelligence Engineering",
    location: "Istanbul, Türkiye",
    period: "2021 — August 2025",
    topics: [
      "Machine Learning",
      "Deep Learning",
      "Natural Language Processing",
      "Computer Vision",
      "Data Science",
      "Software Development",
      "Algorithms",
      "Databases",
    ],
    graduationProject: {
      name: "Smart Home Heating Automation System",
      category: "Embedded Systems / Smart Home Automation",
      description:
        "An embedded automation project that uses an Arduino and temperature sensors to control residential heating automatically — keeping the indoor temperature within a target range while cutting unnecessary energy use and heating costs. It relies on rule-based control logic rather than machine learning, and was developed collaboratively with Electrical Engineering students.",
      technologies: [
        "Arduino",
        "Temperature Sensors",
        "Embedded Systems",
        "Automated Control Logic",
        "Prototype Testing",
      ],
    },
  },
];

export const contact: ContactInfo = {
  message:
    "I'm open to opportunities in artificial intelligence, software development, and digital automation. Feel free to contact me to discuss a role, project, or collaboration.",
  email: profile.email,
  location: profile.location,
  social: profile.social,
  phone: profile.phone,
  preferredMethod: "Email", // TODO: confirm preferred contact method
};
