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
    bio: 'Software engineer and data annotator. I build digital products across industries and markets.',
    location: 'Lagos, Nigeria',
    email: 'elefuechima@gmail.com',
    phone: '+234 906 576 3853',
    whatsapp: 'https://wa.me/2349065763853',
    linkedin: 'https://www.linkedin.com/in/chima-elefue-46b4a4235/',
    github: 'https://github.com/elefuechima',

    projects: [
        {
            title: "COM",
            subtitle: "Customer Order Management",
            description: "Merchants use it to take orders, track stock and deliveries, and handle customers and finance. Orders come in from the webshop, POS, and WhatsApp.",
            fullDescription: "I built the frontend for Customer Order Management at Crown Interactive. A merchant can create an order, follow it through delivery, manage products and suppliers, and keep customers, promotions, and finance in the same product. Sales arrive from the webshop, the point of sale, and WhatsApp.",
            tech: ["Next.js", "React", "TypeScript", "Tailwind CSS", "TanStack Query"],
            impact: "Orders, stock, and finance in one workspace",
            metrics: [
                { label: "Sales channels", value: "Web, POS, WhatsApp" },
                { label: "Back office", value: "Stock to finance" },
                { label: "Product", value: "SaaS" }
            ],
            features: [
                "Order creation, history, returns, and refunds",
                "Deliveries and fulfilment tracking",
                "Inventory, variants, received stock, and suppliers",
                "Customers, credit, loyalty, and promotions",
                "Finance from ledger and invoices through tax",
                "Sales targets, commissions, and role-based admin"
            ],
            images: ["/com-sample.jpg"],
            liveUrl: null,
            duration: "Oct 2026 - Present",
            role: "Software Engineer"
        },
        {
            title: "LPP",
            subtitle: "Logistics Partner Portal",
            description: "Logistics partners use it to create CICOD and in-house shipments, keep customer records, set rate cards, and manage their vehicles.",
            fullDescription: "I built the frontend for the Logistics Partner Portal at Crown Interactive. A partner can watch CICOD and in-house deliveries, create a shipment, manage customers and rate cards, and set delivery slots, vehicle capacity, and fleet details.",
            tech: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Zustand"],
            impact: "Shipments, rates, and fleet in one portal",
            metrics: [
                { label: "Shipment desks", value: "CICOD + in-house" },
                { label: "Partner setup", value: "Slots, fleet, rates" },
                { label: "Product", value: "SaaS" }
            ],
            features: [
                "Dashboard for CICOD and in-house delivery volume",
                "Shipment creation across both order desks",
                "Customer records for partner accounts",
                "Rate cards with coverage and pricing tiers",
                "Delivery slots and vehicle capacity",
                "Fleet setup for partner vehicles"
            ],
            images: ["/lpp-sample.jpg"],
            liveUrl: null,
            duration: "Jun 2026 - Present",
            role: "Software Engineer"
        },
        {
            title: "Gov EAM",
            subtitle: "Enterprise Asset Management",
            description: "An enterprise system that follows an asset from the day it is bought until it is disposed of.",
            fullDescription: "I led the frontend for Gov EAM. Teams use it to track assets, calculate depreciation, and reconcile what is actually on the shelf. That reconciliation takes about 30–35% less time, and there are fewer mistakes from typing the same record by hand.",
            tech: ["React", "TypeScript", "Next.js", "Redux Toolkit", "Tailwind CSS"],
            impact: "30-35% reduction in processing time",
            metrics: [
                { label: "Processing Time Reduced", value: "30-35%" },
                { label: "Manual Errors Eliminated", value: "~40%" },
                { label: "Organisations", value: "6+" }
            ],
            features: [
                "Real-time asset tracking and lifecycle management",
                "Automated depreciation calculations",
                "Intuitive dashboards for inventory reconciliation",
                "Cross-departmental asset visibility",
                "Structured validation to minimize errors"
            ],
            images: [
                "https://res.cloudinary.com/dyu76ha5j/image/upload/v1768661465/Screenshot_2026-01-17_at_3.44.46_PM_mrs4qa.png",
                "https://res.cloudinary.com/dyu76ha5j/image/upload/v1768666411/Screenshot_2026-01-17_at_5.11.40_PM_c1irm3.png",
                "https://res.cloudinary.com/dyu76ha5j/image/upload/v1768669447/Screenshot_2026-01-17_at_5.52.04_PM_wiftnl.png"
            ],
            liveUrl: null as string | null,
            duration: "June 2023 - Present",
            role: "Software Engineer"
        },
        {
            title: "Gov ECMS",
            subtitle: "Enterprise Content Management",
            description: "An enterprise system for filing documents, sending work for approval, and finding something that was already submitted. Used in Nigeria and Kenya.",
            fullDescription: "I built the frontend for Gov ECMS. Staff store documents, route a task to the next person, and keep a record of who approved what. Finding a document is about 40% faster, and an approval comes back about 30% sooner. It connects with e-sign and asset management.",
            tech: ["React", "TypeScript", "Redux", "Context API", "CSS"],
            impact: "40% faster document retrieval, 30% faster approvals",
            metrics: [
                { label: "Document Retrieval Time", value: "-40%" },
                { label: "Approval Turnaround", value: "-30%" },
                { label: "Organisations", value: "6+" }
            ],
            features: [
                "Workflow dashboards and approval pipelines",
                "Document lifecycle management",
                "Advanced search and organization",
                "Compliance and audit trail tracking",
                "Integration with E-Sign and Asset Management"
            ],
            images: [
                "https://res.cloudinary.com/dyu76ha5j/image/upload/v1768677930/Screenshot_2026-01-17_at_7.45.17_PM_g69alv.png",
                "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=800&q=80",
                "https://images.unsplash.com/photo-1554224154-26032ffc0d07?w=800&q=80"
            ],
            liveUrl: null,
            duration: "June 2023 - Present",
            role: "Software Engineer"
        },
        {
            title: "Gov InMail",
            subtitle: "Internal Communication",
            description: "Internal mail, so one office can write to another without an outside email account.",
            fullDescription: "I built the main screens for Gov InMail. Staff get an inbox, with drafts, sent, trash, starred, and flagged, plus reply and messages sent to a whole group. Departments use it for official conversations, and it connects with e-sign and Gov Drive.",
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
                "https://res.cloudinary.com/dyu76ha5j/image/upload/v1768670273/Screenshot_2026-01-17_at_6.09.03_PM_mgzwbr.png",
                "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=800&q=80",
                "https://images.unsplash.com/photo-1423666639041-f56000c27a9a?w=800&q=80"
            ],
            liveUrl: null,
            duration: "June 2023 - Present",
            role: "Software Engineer"
        },
        {
            title: "SolarPrimex",
            subtitle: "Renewable Energy Platform",
            description: "Connects solar project developers in Africa with people who can fund the work, and can match a project with a community that needs power.",
            fullDescription: "I led SolarPrimex. Developers list solar products and projects, financiers see what they can fund, and a donation can be matched with a community. The product covers the listings, the match between developer and financier, and the funding screens.",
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
                "https://res.cloudinary.com/dyu76ha5j/image/upload/v1768672178/Screenshot_2026-01-17_at_6.48.54_PM_udqrn5.png",
                "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=800&q=80",
                "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?w=800&q=80"
            ],
            liveUrl: null,
            duration: "Dec 2023 - Dec 2024",
            role: "Project Lead"
        },
        {
            title: "God Made Homes",
            subtitle: "Process Management",
            description: "An internal system for sales, ICT, subscribers, and investments, with the data kept in sync through GraphQL.",
            fullDescription: "I built the frontend for God Made Homes. Sales, ICT, subscribers, and investments live in one system, and React Query keeps them in sync through GraphQL. People spend about 45% less time typing records in by hand, and finding a record is about 60% faster.",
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
                "https://res.cloudinary.com/dyu76ha5j/image/upload/v1768673002/Screenshot_2026-01-17_at_6.57.30_PM_g0zkux.png",
                "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80",
                "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80"
            ],
            liveUrl: null,
            duration: "Dec 2024 - Jan 2025",
            role: "Frontend Developer"
        },
        {
            title: "Kwik Access",
            subtitle: "Event and Facility Management",
            description: "People use it to list events, book a facility, control who can enter, and send invitations by email.",
            fullDescription: "I built the frontend for Kwik Access. The product covers event listings, facility booking, access control, and email invitations, built as reusable screens in Next.js. Pages load about 40% faster, and completing a booking takes about 35% less time.",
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
                "Led frontend development for Gov EAM, used by 6+ organisations",
                "Built the CICOD SaaS frontends for Customer Order Management and the Logistics Partner Portal",
                "Reduced processing times by up to 60% with E-Sign integration",
                "Improved communication efficiency by 30% across government agencies",
                "Mentored interns in React and TypeScript development"
            ]
        },
        {
            role: "Data Annotator",
            company: "Independent",
            period: "Ongoing",
            location: "Online",
            highlights: [
                "Contribute on Luel, CrowdGen by Appen, and Maven by Appen",
                "Listen to audio, check the transcript, and correct it when it is wrong",
                "Record speech for models to learn from",
                "Make motion videos used to train models",
                "Label audio"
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

export type Project = (typeof portfolioData.projects)[number];