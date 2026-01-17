import { IconType } from "react-icons";
import { FaReact, FaNode, FaHtml5 } from "react-icons/fa";
import {
  TbBrandNextjs,
  TbBrandJavascript,
  TbBrandTypescript,
  TbBrandRedux,
  TbBrandReactNative,
  TbBrandCss3
} from "react-icons/tb";
import { RiTailwindCssFill } from "react-icons/ri";
import { GrGraphQl } from "react-icons/gr";
import { SiReactquery } from "react-icons/si";
import { LuGraduationCap, LuAward } from "react-icons/lu";


export interface Skill {
  name: string;
  icon: IconType;
}

export interface Education {
  title: string;
  institution: string;
  period: string;
  icon: IconType;
}

export const portfolioData = {
    name: 'Elefue Chima Rosemary',
    title: 'Software Engineer',
    bio: '4 years of expertise building scalable frontend solutions...',

    projects: [
        {
            title: "1Gov Cloud - Asset Management System",
            subtitle: "Government Digital Platform",
            description: "Enterprise-grade asset management for Nigerian government MDAs. Led frontend development reducing manual reconciliation time by 30-35%.",
            fullDescription: "Led the frontend development of a comprehensive Asset Management System used by multiple Federal Ministries, Departments, and Agencies (MDAs) across Nigeria. The system automates and tracks the entire lifecycle of government assets from acquisition to disposal.",
            tech: ["React", "TypeScript", "Next.js", "Redux Toolkit", "Tailwind CSS"],
            impact: "30-35% reduction in processing time",
            metrics: [
                { label: "Processing Time Reduced", value: "30-35%" },
                { label: "Manual Errors Eliminated", value: "~40%" },
                { label: "MDAs Served", value: "6+" }
            ],
            features: [
                "Real-time asset tracking and lifecycle management",
                "Automated depreciation calculations",
                "Intuitive dashboards for inventory reconciliation",
                "Cross-departmental asset visibility",
                "Structured validation to minimize errors"
            ],
            images: [
                "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80",
                "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80",
                "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&q=80"
            ],
            liveUrl: "https://your-live-project-url.com",
            duration: "June 2023 - Present",
            role: "Lead Frontend Developer"
        },
        {
            title: "Gov ECMS - Workflow Automation",
            subtitle: "Enterprise Content Management",
            description: "Enterprise content management system streamlining document workflows across 6+ Federal Ministries in Nigeria and Kenya.",
            fullDescription: "Built scalable frontend interfaces for an enterprise workflow automation and document management system that digitizes approvals, task routing, and inter-departmental processes for government MDAs.",
            tech: ["React", "TypeScript", "Redux", "Context API", "CSS"],
            impact: "40% faster document retrieval, 30% faster approvals",
            metrics: [
                { label: "Document Retrieval Time", value: "-40%" },
                { label: "Approval Turnaround", value: "-30%" },
                { label: "Ministries Deployed", value: "6+" }
            ],
            features: [
                "Workflow dashboards and approval pipelines",
                "Document lifecycle management",
                "Advanced search and organization",
                "Compliance and audit trail tracking",
                "Integration with E-Sign and Asset Management"
            ],
            images: [
                "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80",
                "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=800&q=80",
                "https://images.unsplash.com/photo-1554224154-26032ffc0d07?w=800&q=80"
            ],
            liveUrl: null,
            duration: "June 2023 - Present",
            role: "Frontend Developer"
        },
        {
            title: "Gov InMail - Internal Communication",
            subtitle: "Government Messaging Platform",
            description: "Internal messaging platform for government MDAs with full inbox experience, broadcast messaging, and lifecycle management.",
            fullDescription: "Developed core frontend features for an internal communication platform enabling official conversations across government departments without requiring email systems.",
            tech: ["React", "TypeScript", "Context API", "Axios"],
            impact: "25-30% improvement in inter-agency communication",
            metrics: [
                { label: "Communication Efficiency", value: "+25-30%" },
                { label: "Message Processing", value: "Real-time" },
                { label: "Email Dependency", value: "Eliminated" }
            ],
            features: [
                "Full inbox experience with search and pagination",
                "Draft, Sent, Trash, Starred, and Flagged flows",
                "Broadcast messaging for announcements",
                "Reply and reply-all functionality",
                "Integration with E-Sign and Gov Drive"
            ],
            images: [
                "https://images.unsplash.com/photo-1596526131083-e8c633c948d2?w=800&q=80",
                "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=800&q=80",
                "https://images.unsplash.com/photo-1423666639041-f56000c27a9a?w=800&q=80"
            ],
            liveUrl: null,
            duration: "June 2023 - Present",
            role: "Frontend Developer"
        },
        {
            title: "SolarPrimex Platform",
            subtitle: "Renewable Energy Ecosystem",
            description: "Africa-focused renewable energy ecosystem connecting solar developers with financiers, expanding clean energy access.",
            fullDescription: "Led strategic delivery of a comprehensive digital platform connecting solar project developers with financiers and investors across African markets, facilitating solar adoption and expanding access to clean energy.",
            tech: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
            impact: "Accelerated solar adoption across African markets",
            metrics: [
                { label: "Market Coverage", value: "Pan-African" },
                { label: "Project Matching", value: "Automated" },
                { label: "Community Impact", value: "High" }
            ],
            features: [
                "Solar product listings and marketplace",
                "Project developer and financier matching",
                "Investment opportunity platform",
                "Solar energy donation system",
                "Beneficiary matching for underserved communities"
            ],
            images: [
                "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=800&q=80",
                "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=800&q=80",
                "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?w=800&q=80"
            ],
            liveUrl: null,
            duration: "Dec 2023 - Dec 2024",
            role: "Project Lead"
        },
        {
            title: "God Made Homes - Process Management",
            subtitle: "Internal Operations System",
            description: "Comprehensive internal system integrating sales, ICT, subscribers, and investment modules with GraphQL.",
            fullDescription: "Built a comprehensive internal process management system integrating sales tracking, ICT operations, subscriber management, and investment modules, streamlining operations across all departments.",
            tech: ["React", "TypeScript", "GraphQL", "React Query", "Tailwind CSS"],
            impact: "45% reduction in manual entry, 60% faster data retrieval",
            metrics: [
                { label: "Manual Entry Time", value: "-45%" },
                { label: "Data Retrieval Speed", value: "+60%" },
                { label: "Feature Development", value: "+40%" }
            ],
            features: [
                "Integrated sales, ICT, and subscriber modules",
                "Real-time data synchronization with GraphQL",
                "Responsive sales pipeline dashboard",
                "Reusable component library",
                "Investment tracking interfaces"
            ],
            images: [
                "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=800&q=80",
                "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80",
                "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80"
            ],
            liveUrl: null,
            duration: "Dec 2024 - Jan 2025",
            role: "Frontend Developer"
        },
        {
            title: "Kwik Access - Event Management",
            subtitle: "Event & Facility Platform",
            description: "Responsive event and facility management platform with automated access control and booking systems.",
            fullDescription: "Engineered a comprehensive event and facility management platform featuring automated access control, email invitation systems, and streamlined booking workflows.",
            tech: ["React", "Next.js", "TypeScript", "React Query", "Tailwind CSS"],
            impact: "40% improvement in load times, 35% faster bookings",
            metrics: [
                { label: "Page Load Time", value: "+40%" },
                { label: "Bounce Rate", value: "-25%" },
                { label: "Booking Speed", value: "+35%" }
            ],
            features: [
                "Event listing and booking system",
                "Facility management interfaces",
                "Automated access control",
                "Email invitation system",
                "15+ reusable UI components"
            ],
            images: [
                "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=80",
                "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=800&q=80",
                "https://images.unsplash.com/photo-1511578314322-379afb476865?w=800&q=80"
            ],
            liveUrl: null,
            duration: "Sep 2023 - Nov 2024",
            role: "Frontend Developer"
        }
    ],

    skills: [
        { name: "React", icon: FaReact },
        { name: "TypeScript", icon: TbBrandTypescript },
        { name: "Next.js", icon: TbBrandNextjs },
        { name: "JavaScript", icon: TbBrandJavascript },
        { name: "Tailwind CSS", icon: RiTailwindCssFill },
        { name: "Redux Toolkit", icon: TbBrandRedux },
        { name: "GraphQL", icon: GrGraphQl },
        { name: "React Query", icon: SiReactquery },
        { name: "Node.js", icon: FaNode },
        { name: "React Native", icon: TbBrandReactNative },
        { name: "HTML", icon: FaHtml5 },
        { name: "CSS", icon: TbBrandCss3 },
    ],

    experience: [
        {
            role: "Software Engineer",
            company: "Crown Interactive Ltd",
            period: "June 2023 - Present",
            location: "Lagos, Nigeria",
            highlights: [
                "Led frontend development for 1Gov Cloud serving 6+ Federal Ministries",
                "Reduced processing times by up to 60% with E-Sign integration",
                "Improved communication efficiency by 30% across government agencies",
                "Mentored interns in React and TypeScript development"
            ]
        },
        {
            role: "Frontend Developer (Contract)",
            company: "God Made Homes",
            period: "Dec 2024 - Jan 2025",
            location: "Remote",
            highlights: [
                "Built process management system with GraphQL and React Query",
                "Reduced manual data entry by 45%",
                "Accelerated feature development by 40% with reusable components"
            ]
        },
        {
            role: "Project Lead",
            company: "Solarprimex International Limited",
            period: "Dec 2023 - Dec 2024",
            location: "Remote",
            highlights: [
                "Led delivery of Africa-focused renewable energy platform",
                "Coordinated cross-functional teams for platform modules",
                "Managed solar project funding and execution features"
            ]
        },
        {
            role: "Frontend Developer (Contract)",
            company: "Kwik Access Limited",
            period: "Sep 2023 - Nov 2024",
            location: "Remote",
            highlights: [
                "Improved page load times by 40%",
                "Developed 15+ reusable UI components",
                "Reduced task completion time by 30-35%"
            ]
        }
    ],

    education: [
        {
            title: "Bachelor of Science, Computer Science",
            institution: "Michael Okpara University of Agriculture, Umudike",
            period: "2016 - 2021",
            icon: LuGraduationCap,
        },
        {
            title: "Java & Android Development",
            institution: "Aptech Computer Education",
            period: "2019",
            icon: LuAward,
        },
    ],
};