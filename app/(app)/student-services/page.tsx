
"use client";

import { useMemo, useState } from "react";
import {
    Search,
    SlidersHorizontal,
    Clock3,
    Star,
    ShieldCheck,
    CheckCircle2,
    ArrowRight,
    X,
    Upload,
    FileText,
    PenLine,
    BookOpen,
    Palette,
    Languages,
    Sparkles,
    CalendarDays,
    MessageCircle,
    ChevronDown,
    Plus,
    Heart,
    GraduationCap,
    AlertCircle,
} from "lucide-react";

type Service = {
    id: number;
    title: string;
    category: string;
    provider: string;
    initials: string;
    branch: string;
    year: string;
    description: string;
    price: number;
    unit: string;
    rating: number;
    reviews: number;
    completed: number;
    delivery: string;
    availability: "Available" | "Busy";
    languages: string[];
    subjects: string[];
    tags: string[];
    color: string;
    featured?: boolean;
};

const services: Service[] = [
    {
        id: 1,
        title: "Handwritten Notes & Transcription",
        category: "Handwriting",
        provider: "Aarav Sharma",
        initials: "AS",
        branch: "Computer Science",
        year: "3rd Year",
        description:
            "Neat and well-organised handwritten content with clean headings, proper spacing and readable presentation.",
        price: 12,
        unit: "page",
        rating: 4.9,
        reviews: 28,
        completed: 42,
        delivery: "2–3 days",
        availability: "Available",
        languages: ["English", "Hindi"],
        subjects: ["Computer Science", "Mathematics"],
        tags: ["Neat handwriting", "A4 sheets", "Diagrams"],
        color: "from-violet-500 to-indigo-600",
        featured: true,
    },
    {
        id: 2,
        title: "Digital Notes to Handwritten Format",
        category: "Handwriting",
        provider: "Priya Verma",
        initials: "PV",
        branch: "Information Technology",
        year: "2nd Year",
        description:
            "Convert your own notes and reference material into organised handwritten pages.",
        price: 10,
        unit: "page",
        rating: 4.8,
        reviews: 19,
        completed: 31,
        delivery: "3 days",
        availability: "Available",
        languages: ["English"],
        subjects: ["Programming", "DBMS"],
        tags: ["Clean layout", "Colour headings"],
        color: "from-pink-500 to-rose-500",
    },
    {
        id: 3,
        title: "Notes Formatting & PDF Organisation",
        category: "Digital",
        provider: "Rahul Singh",
        initials: "RS",
        branch: "Computer Science",
        year: "4th Year",
        description:
            "Organise your existing notes into structured PDFs with headings, page numbers and tables.",
        price: 80,
        unit: "document",
        rating: 4.7,
        reviews: 15,
        completed: 24,
        delivery: "1–2 days",
        availability: "Busy",
        languages: ["English", "Hindi"],
        subjects: ["All subjects"],
        tags: ["PDF", "Formatting", "Digital delivery"],
        color: "from-cyan-500 to-blue-600",
    },
    {
        id: 4,
        title: "Academic Diagrams & Flowcharts",
        category: "Creative",
        provider: "Sana Khan",
        initials: "SK",
        branch: "Electronics",
        year: "3rd Year",
        description:
            "Clean diagrams, labelled illustrations and flowcharts based on your supplied references.",
        price: 25,
        unit: "diagram",
        rating: 5.0,
        reviews: 12,
        completed: 18,
        delivery: "2 days",
        availability: "Available",
        languages: ["English"],
        subjects: ["Science", "Engineering"],
        tags: ["Diagrams", "Flowcharts", "Neat labels"],
        color: "from-amber-500 to-orange-500",
    },
    {
        id: 5,
        title: "Hindi & English Transcription",
        category: "Transcription",
        provider: "Ananya Gupta",
        initials: "AG",
        branch: "Management",
        year: "2nd Year",
        description:
            "Transcription of your provided handwritten or digital reference material.",
        price: 15,
        unit: "page",
        rating: 4.8,
        reviews: 21,
        completed: 35,
        delivery: "2 days",
        availability: "Available",
        languages: ["Hindi", "English"],
        subjects: ["General", "Literature"],
        tags: ["Bilingual", "Proofreading"],
        color: "from-emerald-500 to-teal-600",
    },
    {
        id: 6,
        title: "Presentation & Document Design",
        category: "Creative",
        provider: "Dev Mehta",
        initials: "DM",
        branch: "Computer Science",
        year: "3rd Year",
        description:
            "Visually organised presentation and document layouts based on your own content.",
        price: 150,
        unit: "project",
        rating: 4.9,
        reviews: 16,
        completed: 22,
        delivery: "3–4 days",
        availability: "Available",
        languages: ["English"],
        subjects: ["Technology", "Business"],
        tags: ["PowerPoint", "Design", "Layout"],
        color: "from-fuchsia-500 to-purple-600",
    },
];

const categories = [
    "All Services",
    "Handwriting",
    "Transcription",
    "Digital",
    "Creative",
];

export default function StudentServicesPage() {
    const [activeCategory, setActiveCategory] = useState("All Services");
    const [search, setSearch] = useState("");
    const [sortBy, setSortBy] = useState("recommended");
    const [availabilityOnly, setAvailabilityOnly] = useState(false);
    const [selectedService, setSelectedService] = useState<Service | null>(null);
    const [liked, setLiked] = useState<number[]>([]);
    const [requestSent, setRequestSent] = useState(false);
    const [files, setFiles] = useState<File[]>([]);

    const filteredServices = useMemo(() => {
        let result = services.filter((service) => {
            const matchesCategory =
                activeCategory === "All Services" ||
                service.category === activeCategory;

            const term = search.toLowerCase();

            const matchesSearch =
                !term ||
                service.title.toLowerCase().includes(term) ||
                service.provider.toLowerCase().includes(term) ||
                service.subjects.some((subject) =>
                    subject.toLowerCase().includes(term)
                ) ||
                service.tags.some((tag) => tag.toLowerCase().includes(term));

            const matchesAvailability =
                !availabilityOnly || service.availability === "Available";

            return matchesCategory && matchesSearch && matchesAvailability;
        });

        if (sortBy === "price-low") {
            result = [...result].sort((a, b) => a.price - b.price);
        } else if (sortBy === "rating") {
            result = [...result].sort((a, b) => b.rating - a.rating);
        } else if (sortBy === "completed") {
            result = [...result].sort((a, b) => b.completed - a.completed);
        }

        return result;
    }, [activeCategory, search, sortBy, availabilityOnly]);

    function toggleLike(id: number) {
        setLiked((previous) =>
            previous.includes(id)
                ? previous.filter((item) => item !== id)
                : [...previous, id]
        );
    }

    function openBooking(service: Service) {
        setSelectedService(service);
        setRequestSent(false);
        setFiles([]);
    }

    function submitRequest(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();
        setRequestSent(true);
    }

    return (
        <main className="min-h-screen bg-[#f8f7ff] text-slate-900 dark:bg-[#0b1020] dark:text-white">
            <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">

                {/* Page heading */}
                <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
                    <div>
                        <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-violet-200 bg-violet-50 px-3 py-1.5 text-xs font-semibold text-violet-700 dark:border-violet-400/20 dark:bg-violet-400/10 dark:text-violet-300">
                            <Sparkles size={14} />
                            THE NESTORA CAMPUS MARKETPLACE
                        </div>

                        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
                            Student <span className="text-violet-600 dark:text-violet-400">Services.</span>
                        </h1>

                        <p className="mt-2 max-w-xl text-sm leading-6 text-slate-500 dark:text-slate-400 sm:text-base">
                            Find talented students, get help with your work, and discover
                            services within your campus community.
                        </p>
                    </div>

                    <button
                        type="button"
                        className="inline-flex items-center justify-center gap-2 rounded-xl bg-violet-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-600/20 transition hover:bg-violet-700"
                    >
                        <Plus size={18} />
                        Offer a Service
                    </button>
                </div>

                {/* Hero banner */}
                <section className="relative mb-9 overflow-hidden rounded-3xl bg-gradient-to-br from-[#27205e] via-[#4935a6] to-[#7c3aed] p-6 text-white shadow-xl sm:p-9">
                    <div className="pointer-events-none absolute -right-12 -top-24 h-72 w-72 rounded-full border-[35px] border-white/10" />
                    <div className="pointer-events-none absolute -bottom-28 right-40 h-64 w-64 rounded-full bg-violet-300/10 blur-3xl" />

                    <div className="relative z-10 max-w-2xl">
                        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-violet-200">
                            Skills meet opportunity
                        </span>

                        <h2 className="mt-3 text-2xl font-bold leading-tight sm:text-3xl">
                            Your skills have value.
                            <br />
                            Let your campus discover them.
                        </h2>

                        <p className="mt-3 max-w-lg text-sm leading-6 text-violet-100">
                            Offer your skills, showcase your work samples, and earn through
                            genuine student-to-student services.
                        </p>

                        <div className="mt-6 flex flex-wrap gap-3">
                            <button
                                type="button"
                                className="rounded-xl bg-white px-5 py-3 text-sm font-bold text-violet-800 transition hover:bg-violet-50"
                            >
                                Become a provider <ArrowRight className="ml-2 inline" size={16} />
                            </button>
                            <span className="flex items-center gap-2 text-xs text-violet-100">
                                <ShieldCheck size={16} />
                                Campus-focused community
                            </span>
                        </div>
                    </div>
                </section>

                {/* Quick stats */}
                <section className="mb-9 grid grid-cols-2 gap-3 md:grid-cols-4">
                    {[
                        { label: "Active services", value: "120+", icon: BookOpen },
                        { label: "Student providers", value: "85+", icon: GraduationCap },
                        { label: "Completed orders", value: "450+", icon: CheckCircle2 },
                        { label: "Average rating", value: "4.8/5", icon: Star },
                    ].map((item) => {
                        const Icon = item.icon;
                        return (
                            <div
                                key={item.label}
                                className="rounded-2xl border border-violet-100 bg-white p-4 dark:border-white/10 dark:bg-[#151b30]"
                            >
                                <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-xl bg-violet-100 text-violet-700 dark:bg-violet-400/10 dark:text-violet-300">
                                    <Icon size={18} />
                                </div>
                                <p className="text-xl font-bold">{item.value}</p>
                                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                                    {item.label}
                                </p>
                            </div>
                        );
                    })}
                </section>

                {/* Search */}
                <section className="mb-6 rounded-2xl border border-violet-100 bg-white p-4 dark:border-white/10 dark:bg-[#151b30]">
                    <div className="flex flex-col gap-3 lg:flex-row">
                        <div className="relative flex-1">
                            <Search
                                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                                size={19}
                            />
                            <input
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                placeholder="Search handwriting, transcription, diagrams, providers..."
                                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3.5 pl-12 pr-4 text-sm outline-none transition focus:border-violet-400 focus:ring-4 focus:ring-violet-500/10 dark:border-white/10 dark:bg-[#0e1426]"
                            />
                        </div>

                        <div className="flex flex-wrap items-center gap-2">
                            <label className="flex items-center gap-2 rounded-xl border border-slate-200 px-3 py-3 text-xs font-medium dark:border-white/10">
                                <input
                                    type="checkbox"
                                    checked={availabilityOnly}
                                    onChange={(e) => setAvailabilityOnly(e.target.checked)}
                                    className="accent-violet-600"
                                />
                                Available now
                            </label>

                            <div className="relative">
                                <select
                                    value={sortBy}
                                    onChange={(e) => setSortBy(e.target.value)}
                                    className="appearance-none rounded-xl border border-slate-200 bg-white py-3 pl-4 pr-9 text-xs font-medium outline-none dark:border-white/10 dark:bg-[#0e1426]"
                                >
                                    <option value="recommended">Recommended</option>
                                    <option value="price-low">Price: Low to High</option>
                                    <option value="rating">Top Rated</option>
                                    <option value="completed">Most Completed</option>
                                </select>
                                <ChevronDown
                                    className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
                                    size={14}
                                />
                            </div>
                        </div>
                    </div>
                </section>

                {/* Categories */}
                <section className="mb-7">
                    <div className="mb-3 flex items-center justify-between">
                        <h2 className="text-sm font-bold">Explore categories</h2>
                        <span className="text-xs text-slate-400">
                            {filteredServices.length} services found
                        </span>
                    </div>

                    <div className="flex gap-2 overflow-x-auto pb-2">
                        {categories.map((category) => (
                            <button
                                key={category}
                                type="button"
                                onClick={() => setActiveCategory(category)}
                                className={`shrink-0 rounded-full px-4 py-2.5 text-xs font-semibold transition ${activeCategory === category
                                    ? "bg-violet-600 text-white shadow-lg shadow-violet-600/20"
                                    : "border border-slate-200 bg-white text-slate-600 hover:border-violet-300 dark:border-white/10 dark:bg-[#151b30] dark:text-slate-300"
                                    }`}
                            >
                                {category}
                            </button>
                        ))}
                    </div>
                </section>

                {/* Service cards */}
                <section>
                    <div className="mb-5 flex items-center justify-between">
                        <div>
                            <h2 className="text-xl font-bold">Discover services</h2>
                            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                                Explore what your fellow students are offering.
                            </p>
                        </div>
                        <SlidersHorizontal className="text-slate-400" size={19} />
                    </div>

                    {filteredServices.length === 0 ? (
                        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center dark:border-white/10 dark:bg-[#151b30]">
                            <Search className="mx-auto mb-3 text-slate-400" size={28} />
                            <h3 className="font-semibold">No services found</h3>
                            <p className="mt-2 text-sm text-slate-500">
                                Try another keyword or category.
                            </p>
                            <button
                                type="button"
                                onClick={() => {
                                    setSearch("");
                                    setActiveCategory("All Services");
                                    setAvailabilityOnly(false);
                                }}
                                className="mt-4 text-sm font-semibold text-violet-600"
                            >
                                Clear filters
                            </button>
                        </div>
                    ) : (
                        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                            {filteredServices.map((service) => (
                                <article
                                    key={service.id}
                                    className="group overflow-hidden rounded-2xl border border-violet-100 bg-white transition duration-300 hover:-translate-y-1 hover:border-violet-300 hover:shadow-xl hover:shadow-violet-900/5 dark:border-white/10 dark:bg-[#151b30] dark:hover:border-violet-400/40"
                                >
                                    {/* Card visual */}
                                    <div className={`relative flex h-36 items-center justify-center bg-gradient-to-br ${service.color}`}>
                                        <div className="absolute inset-0 opacity-20">
                                            <div className="absolute -right-8 -top-10 h-36 w-36 rounded-full border-[18px] border-white" />
                                            <div className="absolute -bottom-12 -left-8 h-36 w-36 rounded-full border-[18px] border-white" />
                                        </div>

                                        <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl border border-white/30 bg-white/20 text-white shadow-lg backdrop-blur-md">
                                            {service.category === "Handwriting" ? (
                                                <PenLine size={30} />
                                            ) : service.category === "Transcription" ? (
                                                <Languages size={30} />
                                            ) : service.category === "Digital" ? (
                                                <FileText size={30} />
                                            ) : (
                                                <Palette size={30} />
                                            )}
                                        </div>

                                        {service.featured && (
                                            <span className="absolute left-4 top-4 rounded-full bg-white px-3 py-1 text-[10px] font-bold text-violet-700">
                                                <Sparkles className="mr-1 inline" size={11} />
                                                FEATURED
                                            </span>
                                        )}

                                        <button
                                            type="button"
                                            onClick={() => toggleLike(service.id)}
                                            aria-label="Save service"
                                            className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-md transition hover:bg-white/40"
                                        >
                                            <Heart
                                                size={17}
                                                fill={liked.includes(service.id) ? "currentColor" : "none"}
                                            />
                                        </button>
                                    </div>

                                    <div className="p-5">
                                        <div className="mb-3 flex items-center justify-between gap-2">
                                            <span className="rounded-full bg-violet-50 px-3 py-1 text-[10px] font-bold text-violet-700 dark:bg-violet-400/10 dark:text-violet-300">
                                                {service.category}
                                            </span>
                                            <span
                                                className={`flex items-center gap-1.5 text-[10px] font-semibold ${service.availability === "Available"
                                                    ? "text-emerald-600 dark:text-emerald-400"
                                                    : "text-amber-600 dark:text-amber-400"
                                                    }`}
                                            >
                                                <span className={`h-1.5 w-1.5 rounded-full ${service.availability === "Available" ? "bg-emerald-500" : "bg-amber-500"
                                                    }`} />
                                                {service.availability}
                                            </span>
                                        </div>

                                        <h3 className="min-h-[48px] text-base font-bold leading-6 transition group-hover:text-violet-600 dark:group-hover:text-violet-400">
                                            {service.title}
                                        </h3>

                                        <p className="mt-2 line-clamp-2 min-h-[40px] text-xs leading-5 text-slate-500 dark:text-slate-400">
                                            {service.description}
                                        </p>

                                        {/* Provider */}
                                        <div className="mt-4 flex items-center gap-3 border-t border-slate-100 pt-4 dark:border-white/10">
                                            <div className={`flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br ${service.color} text-xs font-bold text-white`}>
                                                {service.initials}
                                            </div>
                                            <div className="min-w-0 flex-1">
                                                <div className="flex items-center gap-1">
                                                    <p className="truncate text-xs font-bold">{service.provider}</p>
                                                    <ShieldCheck className="shrink-0 text-violet-500" size={13} />
                                                </div>
                                                <p className="mt-1 truncate text-[10px] text-slate-400">
                                                    {service.branch} · {service.year}
                                                </p>
                                            </div>
                                            <div className="flex items-center gap-1 text-xs font-bold">
                                                <Star size={13} className="fill-amber-400 text-amber-400" />
                                                {service.rating}
                                                <span className="font-normal text-slate-400">
                                                    ({service.reviews})
                                                </span>
                                            </div>
                                        </div>

                                        {/* Price and delivery */}
                                        <div className="mt-4 flex items-end justify-between">
                                            <div>
                                                <p className="text-[10px] text-slate-400">Starting from</p>
                                                <p className="mt-1 text-xl font-bold text-violet-700 dark:text-violet-300">
                                                    ₹{service.price}
                                                    <span className="text-xs font-medium text-slate-400">
                                                        /{service.unit}
                                                    </span>
                                                </p>
                                            </div>
                                            <p className="flex items-center gap-1 text-[10px] text-slate-500 dark:text-slate-400">
                                                <Clock3 size={13} />
                                                {service.delivery}
                                            </p>
                                        </div>

                                        <button
                                            type="button"
                                            onClick={() => openBooking(service)}
                                            className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-violet-600 py-3 text-xs font-bold text-white transition hover:bg-violet-700"
                                        >
                                            View details & request
                                            <ArrowRight size={15} />
                                        </button>
                                    </div>
                                </article>
                            ))}
                        </div>
                    )}
                </section>

                {/* Trust section */}
                <section className="mt-12 rounded-3xl border border-violet-100 bg-white p-6 dark:border-white/10 dark:bg-[#151b30] sm:p-8">
                    <div className="grid gap-6 md:grid-cols-3">
                        <div className="flex gap-3">
                            <ShieldCheck className="shrink-0 text-violet-600" size={25} />
                            <div>
                                <h3 className="text-sm font-bold">Student-first trust</h3>
                                <p className="mt-1 text-xs leading-5 text-slate-500 dark:text-slate-400">
                                    Check provider profiles, samples, ratings and completed orders.
                                </p>
                            </div>
                        </div>
                        <div className="flex gap-3">
                            <MessageCircle className="shrink-0 text-violet-600" size={25} />
                            <div>
                                <h3 className="text-sm font-bold">Clear communication</h3>
                                <p className="mt-1 text-xs leading-5 text-slate-500 dark:text-slate-400">
                                    Discuss requirements and revisions through an order-specific chat.
                                </p>
                            </div>
                        </div>
                        <div className="flex gap-3">
                            <CalendarDays className="shrink-0 text-violet-600" size={25} />
                            <div>
                                <h3 className="text-sm font-bold">Deadline awareness</h3>
                                <p className="mt-1 text-xs leading-5 text-slate-500 dark:text-slate-400">
                                    Review turnaround times before sending a service request.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                <p className="mt-6 text-center text-[11px] leading-5 text-slate-400">
                    NESTORA Student Services is intended for legitimate peer-to-peer
                    support, transcription, formatting and creative work. It must not
                    be used to outsource graded assignments, examinations or academic
                    misconduct.
                </p>
            </div>

            {/* Booking modal */}
            {selectedService && (
                <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-950/70 p-3 backdrop-blur-sm sm:p-6">
                    <div className="my-auto max-h-[95vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-white shadow-2xl dark:bg-[#151b30]">
                        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-100 bg-white p-5 dark:border-white/10 dark:bg-[#151b30]">
                            <div>
                                <p className="text-[10px] font-bold uppercase tracking-widest text-violet-600">
                                    NESTORA · SERVICE REQUEST
                                </p>
                                <h2 className="mt-1 text-lg font-bold">Request a service</h2>
                            </div>
                            <button
                                type="button"
                                onClick={() => setSelectedService(null)}
                                className="rounded-full bg-slate-100 p-2 text-slate-600 transition hover:bg-slate-200 dark:bg-white/10 dark:text-white"
                                aria-label="Close request"
                            >
                                <X size={18} />
                            </button>
                        </div>

                        <div className="p-5 sm:p-7">
                            {requestSent ? (
                                <div className="py-10 text-center">
                                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 dark:bg-emerald-400/10 dark:text-emerald-400">
                                        <CheckCircle2 size={34} />
                                    </div>
                                    <h3 className="mt-5 text-xl font-bold">Request prepared!</h3>
                                    <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-slate-500 dark:text-slate-400">
                                        This prototype has captured your form submission locally.
                                        Connect the form to your backend to send it to the provider.
                                    </p>
                                    <button
                                        type="button"
                                        onClick={() => setSelectedService(null)}
                                        className="mt-6 rounded-xl bg-violet-600 px-6 py-3 text-sm font-bold text-white"
                                    >
                                        Close
                                    </button>
                                </div>
                            ) : (
                                <>
                                    <div className="mb-6 flex items-center gap-3 rounded-2xl bg-violet-50 p-4 dark:bg-violet-400/10">
                                        <div className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${selectedService.color} text-white`}>
                                            <PenLine size={22} />
                                        </div>
                                        <div className="min-w-0 flex-1">
                                            <h3 className="text-sm font-bold">{selectedService.title}</h3>
                                            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                                                By {selectedService.provider}
                                            </p>
                                        </div>
                                        <p className="shrink-0 text-sm font-bold text-violet-700 dark:text-violet-300">
                                            ₹{selectedService.price}/{selectedService.unit}
                                        </p>
                                    </div>

                                    <form onSubmit={submitRequest} className="space-y-5">
                                        <div className="grid gap-4 sm:grid-cols-2">
                                            <div>
                                                <label className="mb-2 block text-xs font-semibold">
                                                    Subject / Topic *
                                                </label>
                                                <input
                                                    required
                                                    placeholder="e.g. Database Management"
                                                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-violet-400 dark:border-white/10 dark:bg-[#0e1426]"
                                                />
                                            </div>
                                            <div>
                                                <label className="mb-2 block text-xs font-semibold">
                                                    Service type *
                                                </label>
                                                <select
                                                    required
                                                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-violet-400 dark:border-white/10 dark:bg-[#0e1426]"
                                                >
                                                    <option value="">Select type</option>
                                                    <option>Handwriting / transcription</option>
                                                    <option>Notes formatting</option>
                                                    <option>Diagrams / flowcharts</option>
                                                    <option>Document organisation</option>
                                                    <option>Other legitimate support</option>
                                                </select>
                                            </div>
                                            <div>
                                                <label className="mb-2 block text-xs font-semibold">
                                                    Language *
                                                </label>
                                                <select
                                                    required
                                                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none dark:border-white/10 dark:bg-[#0e1426]"
                                                >
                                                    <option value="">Choose language</option>
                                                    {selectedService.languages.map((language) => (
                                                        <option key={language}>{language}</option>
                                                    ))}
                                                </select>
                                            </div>
                                            <div>
                                                <label className="mb-2 block text-xs font-semibold">
                                                    Number of pages / items *
                                                </label>
                                                <input
                                                    required
                                                    type="number"
                                                    min="1"
                                                    placeholder="e.g. 10"
                                                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none dark:border-white/10 dark:bg-[#0e1426]"
                                                />
                                            </div>
                                            <div>
                                                <label className="mb-2 block text-xs font-semibold">
                                                    Required by *
                                                </label>
                                                <input
                                                    required
                                                    type="date"
                                                    min={new Date().toISOString().split("T")[0]}
                                                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none dark:border-white/10 dark:bg-[#0e1426]"
                                                />
                                            </div>
                                            <div>
                                                <label className="mb-2 block text-xs font-semibold">
                                                    Delivery method *
                                                </label>
                                                <select
                                                    required
                                                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none dark:border-white/10 dark:bg-[#0e1426]"
                                                >
                                                    <option value="">Select delivery</option>
                                                    <option>Digital scan / PDF</option>
                                                    <option>Physical campus handover</option>
                                                    <option>Discuss with provider</option>
                                                </select>
                                            </div>
                                            <div>
                                                <label className="mb-2 block text-xs font-semibold">
                                                    Paper / format preference
                                                </label>
                                                <select className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none dark:border-white/10 dark:bg-[#0e1426]">
                                                    <option>Not applicable</option>
                                                    <option>A4 ruled</option>
                                                    <option>A4 plain</option>
                                                    <option>Digital PDF</option>
                                                    <option>As per reference</option>
                                                </select>
                                            </div>
                                            <div>
                                                <label className="mb-2 block text-xs font-semibold">
                                                    Your budget (₹)
                                                </label>
                                                <input
                                                    type="number"
                                                    min="0"
                                                    placeholder="Enter your budget"
                                                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none dark:border-white/10 dark:bg-[#0e1426]"
                                                />
                                            </div>
                                        </div>

                                        <div>
                                            <label className="mb-2 block text-xs font-semibold">
                                                Instructions & requirements *
                                            </label>
                                            <textarea
                                                required
                                                rows={4}
                                                placeholder="Explain what you need, preferred writing style, diagrams, tables, formatting and any other instructions..."
                                                className="w-full resize-y rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-violet-400 dark:border-white/10 dark:bg-[#0e1426]"
                                            />
                                        </div>

                                        <div>
                                            <label className="mb-2 block text-xs font-semibold">
                                                Upload reference material
                                            </label>
                                            <label className="flex cursor-pointer flex-col items-center rounded-2xl border-2 border-dashed border-violet-200 bg-violet-50/60 p-6 text-center transition hover:border-violet-400 dark:border-violet-400/20 dark:bg-violet-400/5">
                                                <Upload className="mb-2 text-violet-600" size={24} />
                                                <span className="text-xs font-bold">
                                                    Click to upload reference files
                                                </span>
                                                <span className="mt-1 text-[10px] text-slate-500">
                                                    Images or PDF · Maximum 5 files · 10 MB each
                                                </span>
                                                <input
                                                    type="file"
                                                    accept="image/*,.pdf"
                                                    multiple
                                                    className="hidden"
                                                    onChange={(e) =>
                                                        setFiles(Array.from(e.target.files || []).slice(0, 5))
                                                    }
                                                />
                                            </label>
                                            {files.length > 0 && (
                                                <div className="mt-3 space-y-2">
                                                    {files.map((file, index) => (
                                                        <div
                                                            key={`${file.name}-${index}`}
                                                            className="flex items-center gap-2 rounded-lg bg-slate-100 px-3 py-2 text-xs dark:bg-white/5"
                                                        >
                                                            <FileText size={14} className="text-violet-500" />
                                                            <span className="flex-1 truncate">{file.name}</span>
                                                            <span className="text-slate-400">
                                                                {(file.size / 1024 / 1024).toFixed(1)} MB
                                                            </span>
                                                        </div>
                                                    ))}
                                                </div>
                                            )}
                                        </div>

                                        <div className="flex gap-2 rounded-xl bg-amber-50 p-3 text-xs leading-5 text-amber-800 dark:bg-amber-400/10 dark:text-amber-200">
                                            <AlertCircle className="mt-0.5 shrink-0" size={16} />
                                            <p>
                                                Requests must be for legitimate transcription,
                                                formatting or creative support using material you
                                                are permitted to provide. Do not request exam answers
                                                or outsourced graded work.
                                            </p>
                                        </div>

                                        <button
                                            type="submit"
                                            className="flex w-full items-center justify-center gap-2 rounded-xl bg-violet-600 py-3.5 text-sm font-bold text-white shadow-lg shadow-violet-600/20 transition hover:bg-violet-700"
                                        >
                                            Send booking request
                                            <ArrowRight size={17} />
                                        </button>

                                        <p className="text-center text-[10px] text-slate-400">
                                            The provider can accept, decline or send you a quotation.
                                        </p>
                                    </form>
                                </>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </main>
    );
}
