
import { Bot, Users, Newspaper, Briefcase, Calendar, Compass, Store, BrainCircuit, Feather, GraduationCap, Search, Settings, LayoutDashboard, ClipboardList, RefreshCw, FlaskConical, LineChart, BookOpen, Video, Award, UserRound, HeartPulse, Camera, ZoomIn, Ghost, Shield, LifeBuoy, Route, Archive, Presentation } from 'lucide-react';

export const studentSidebarConfig = [
    {
      title: "Primary Features",
      items: [
        { path: '/student/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
        { path: '/student/dentforge', icon: Bot, label: 'DentForge' },
        { path: '/student/dentomedia', icon: Users, label: 'DentoMedia' },
        { path: '/student/dentafeed', icon: Newspaper, label: 'DentaFeed' },
        { path: '/student/dentahunt', icon: Briefcase, label: 'DentaHunt' },
        { path: '/student/dentaround', icon: Calendar, label: 'DentAround' },
        { path: '/student/dentradar', icon: Compass, label: 'DentRadar' },
        { path: '/student/dentamart', icon: Store, label: 'DentaMart' },
      ],
    },
    {
      title: "Student Tools",
      items: [
        { path: '/student/dentaversity', icon: BrainCircuit, label: 'Denta-versity' },
        { path: '/student/dentavault', icon: Archive, label: 'DentaVault' },
        { path: '/student/dentascribe', icon: Feather, label: 'DentaScribe' },
        { path: '/student/dentaslides', icon: Presentation, label: 'DentaSlides' },
        { path: '/student/prep-hub', icon: GraduationCap, label: 'Dent Prep Hub' },
        { path: '/student/search-engine', icon: Search, label: 'Search Engine' },
        { path: '/student/dentasim', icon: ClipboardList, label: 'DentaSim' },
        { path: '/student/settings', icon: Settings, label: 'Settings' },
      ],
    },
];

export const professionalSidebarConfig = [
    {
        title: "Primary Features",
        items: [
            { path: '/professional/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
            { path: '/professional/dentforge', icon: Bot, label: 'DentForge' },
            { path: '/professional/dentomedia', icon: Users, label: 'DentoMedia' },
            { path: '/professional/dentafeed', icon: Newspaper, label: 'DentaFeed' },
            { path: '/professional/dentahunt', icon: Briefcase, label: 'DentaHunt' },
            { path: '/professional/dentaround', icon: Calendar, label: 'DentAround' },
            { path: '/professional/dentradar', icon: Compass, label: 'DentRadar' },
            { path: '/professional/dentamart', icon: Store, label: 'DentaMart' },
        ]
    },
    {
        title: "Professional Tools",
        items: [
            { path: '/professional/dentsync', icon: RefreshCw, label: 'DentSync' },
            { path: '/professional/dentalab-connect', icon: FlaskConical, label: 'DentaLab Connect' },
            { path: '/professional/dentstats', icon: LineChart, label: 'DentStats' },
            { path: '/professional/dental-diary', icon: BookOpen, label: 'Clinical Diary' },
            { path: '/professional/teledent-ai', icon: Video, label: 'Tele-Dent AI' },
            { path: '/professional/cde-ai', icon: Award, label: 'CDE-AI' },
            { path: '/professional/settings', icon: Settings, label: 'Settings' },
        ]
    }
];

export const publicSidebarConfig = [
    {
        title: "Public & Patient",
        items: [
            { path: '/public/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
            { path: '/public/patient-companion', icon: UserRound, label: 'Patient Companion' },
            { path: '/public/dentajourney', icon: Route, label: 'DentaJourney' },
            { path: '/public/symptom-checker', icon: HeartPulse, label: 'Symptom Checker' },
            { path: '/public/ai-scanner', icon: Camera, label: 'AI Scanner' },
            { path: '/public/oralscreen', icon: ZoomIn, label: 'OralScreen AI' },
            { path: '/public/procedure-pedia', icon: ClipboardList, label: 'ProcedurePedia' },
            { path: '/public/myth-busters', icon: Ghost, label: 'Myth Busters' },
            { path: '/public/insurance-decoder', icon: Shield, label: 'Insurance Decoder' },
            { path: '/public/trauma-care', icon: LifeBuoy, label: 'Trauma Care Companion' },
            { path: '/public/settings', icon: Settings, label: 'Settings' },
        ]
    }
];
