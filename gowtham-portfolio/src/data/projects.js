import project1 from "../assets/projects/FoodBooking.png";
import project2 from "../assets/projects/BlueCollar.png";
import project3 from "../assets/projects/FoodDonation.png";
import project4 from "../assets/projects/HRMS.png"
import project5 from "../assets/projects/ChatBot.png"
import project6 from "../assets/projects/Expense.png"

export const projects = [
  {
  title: "Enterprise HRMS",
  duration: "Jul 2026 – Present",
  description:
    "A full-stack Human Resource Management System designed to streamline employee management, attendance, leave requests, payroll, and organizational workflows.",
  features: [
    "Employee onboarding and profile management",
    "Attendance and leave management system",
    "Role-based authentication and authorization",
    "Payroll and department management",
    "Responsive dashboard with real-time data",
  ],
  technologies: [
    "Python",
    "Django",
    "React",
    "PostgreSQL",
    "REST APIs",
    "Docker"
  ],
  github: "https://github.com/GowthamN-sp/HRMS", // Update with your repository
  // live: "#",
  image: project4,
},
  {
    title: "Food Booking Web App with Voice Assistance",
    duration: "Jan 2026 – Apr 2026",
    description:
      "A voice-enabled food ordering platform built with Django, integrating speech-to-text technology and intent recognition for hands-free ordering.",
    features: [
      "Voice-enabled ordering with speech-to-text",
      "Intent recognition for natural, hands-free interaction",
      "Automated order processing through API integration",
      // "Database connectivity for order management",
      
    ],
    technologies: ["Python", "Django", "Speech-to-Text", "REST APIs", "SQL"],
    github: "https://github.com/GowthamN-sp/Food-Booking-with-Voice-Assistant", // TODO: add your GitHub repo link
    // live: "#", // TODO: add your live demo link
    image: project1,
  },
  {
    title: "Blue Collar Job Portal",
    duration: "Feb 2026 – May 2026",
    description:
      "A full-stack job portal connecting employers with blue-collar workers through a user-friendly, responsive platform.",
    features: [
      "Job search with smart filtering",
      "Bookmarking for saved job listings",
      "Pagination for browsing large sets of listings",
      "Responsive interface across devices",
      "Streamlined recruitment and job discovery flow",
    ],
    technologies: ["Full-Stack Development", "Responsive Design"],
    github: "https://github.com/GowthamN-sp/SkillHire", // TODO: add your GitHub repo link
    // live: "#", // TODO: add your live demo link
    image: project2,
  },
  {
    title: "Food Donation & Redistribution Platform",
    duration: "Feb 2025 – Jan 2026",
    description:
      "A MERN-stack platform connecting food donors with NGOs and shelters for efficient, coordinated food redistribution.",
    features: [
      "Role-based dashboards for donors, NGOs and shelters",
      "Real-time tracking of donations",
      "Improved coordination between stakeholders",
      "Promotes food sustainability at scale",
    ],
    technologies: ["MongoDB", "Express.js", "React", "Node.js"],
    github: "https://github.com/GowthamN-sp/Food-Donation-and-Redistribution-Platform", // TODO: add your GitHub repo link
    // live: "#", // TODO: add your live demo link
    image: project3,
  },
  {
  title: "AI Customer Support Chatbot",
  duration: "Jul 2026",
  description:
    "An AI-powered customer support chatbot built with FastAPI and real-time customer interactions using Large Language Models.",
  features: [
    "AI-powered conversational assistance",
    "Chatwoot integration for customer support",
    "Conversation history management",
    "REST API-based backend using FastAPI",
    // "Real-time messaging with responsive UI",
  ],
  technologies: [
    "Python",
    "FastAPI",
    "React",
    "Chatwoot",
    "LLM API",
    "REST APIs"
  ],
  github: "https://github.com/GowthamN-sp/Chat-Bot", // Update with your repository
  // live: "#",
  image: project5,
},
{
  title: "Expense Tracker",
  duration: "Jul 2026",
  description:
    "A full-stack expense tracking application that helps users efficiently manage income, expenses, and budgets with an intuitive dashboard and insightful financial reports.",
  features: [
    "Income and expense management",
    "Category-wise expense tracking",
    "Monthly financial summary and analytics",
    "Interactive charts and spending insights",
    // "Responsive dashboard with secure user authentication",
  ],
  technologies: [
    "Python",
    "Django",
    "React",
    "SQLite",
    "Chart.js",
    "REST APIs"
  ],
  github: "https://github.com/GowthamN-sp/ExpenseTracker", // Update with your repository
  // live: "#",
  image: project6,
},
  
];
