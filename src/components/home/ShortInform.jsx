
"use client";

import { useState } from "react";
import { ChevronDown, BadgeCheck } from "lucide-react";

function WhyChooseC2C() {
    const reasons = [
        {
            title: "Genuine Products",
            body: "We stock only genuine tools and instruments from trusted brands and authorised distributors, backed by proper warranty.",
            icon: (
                <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6">
                    <path
                        d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6l7-3z"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinejoin="round"
                    />
                    <path
                        d="M9 12l2 2 4-4.5"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                </svg>
            ),
        },
        {
            title: "Fair Pricing",
            body: "Transparent pricing on every multimeter, power tool and hand tool, with no hidden charges and special rates for bulk orders.",
            icon: (
                <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6">
                    <path
                        d="M20 12L12 4H5a1 1 0 00-1 1v7l8 8a1 1 0 001.4 0l6.6-6.6a1 1 0 000-1.4z"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinejoin="round"
                    />
                    <circle cx="8.5" cy="8.5" r="1.4" fill="currentColor" />
                </svg>
            ),
        },
        {
            title: "Customer First",
            body: "Our team helps you pick the right tool for your job and budget, and stays with you for reliable after-sales support.",
            icon: (
                <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6">
                    <path
                        d="M12 20s-7-4.35-9.5-9A5.5 5.5 0 0112 6.5 5.5 5.5 0 0121.5 11c-2.5 4.65-9.5 9-9.5 9z"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinejoin="round"
                    />
                </svg>
            ),
        },
    ];

    return (
        <section className="w-full bg-slate-50 px-4 py-10">
            <div className="max-w-5xl mx-auto flex flex-col items-center gap-5 md:gap-10">
                <div className="flex flex-col items-center gap-4 text-center max-w-2xl">
                    <h1 className="text-3xl md:text-4xl font-bold text-slate-900 leading-tight">
                        Why choose Shakti Tools & Hardware Store®?
                    </h1>
                    <h2 className="text-slate-600 text-[15px] md:text-lg leading-relaxed">
                        For over 50 years, electricians, engineers, contractors and hobbyists
                        have trusted us for their tools. Shakti Tools & Hardware Store® stands on
                        three things: genuine tools, transparent pricing and reliable support.
                    </h2>
                </div>

                <div className="w-full grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-slate-200 gap-4">
                    {reasons.map((reason) => (
                        <div
                            key={reason.title}
                            className="flex flex-col items-center text-center gap-3 px-6"
                        >
                            <div className="flex justify-center items-center gap-2">
                                <div className="w-10 h-10 flex items-center justify-center rounded-full bg-[#E3A008] text-[#111111]">
                                    {reason.icon}
                                </div>
                                <p className="text-lg font-semibold text-slate-900">
                                    {reason.title}
                                </p>
                            </div>
                            <p className="text-sm text-slate-600 leading-relaxed max-w-full">
                                {reason.body}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

function ProductRange() {
    const productRangeName = ["Digital & Analog Multimeters", "Clamp Meters", "Measuring Instruments", "Impact Wrench & Drivers",
        "Drilling & Demolition Tools", "Grinding & Cutting Tools", "Soldering Stations & Irons", "Solder Wire & Soldering Products",
        "Crimping Tools", "Hydraulic Tools", "Screwdriver Sets", "Cutters & Strippers", "Pressure Washers",
        "Blowers, Vacuums & Pumps", "Gardening & Agricultural Machinery", "Tool Kits & Storage", "Mobile Repair Tools",
    ];

    return (
        <section className="w-full bg-slate-50 py-10 px-4">
            <div className="max-w-5xl mx-auto flex flex-col items-center gap-10">
                <div className="flex flex-col items-center gap-4 text-center max-w-2xl">
                    <p className="text-3xl md:text-4xl font-bold text-slate-900 leading-tight">
                        Wide range of products
                    </p>
                    <p className="text-slate-600 text-[15px] md:text-lg leading-relaxed">
                        We stock essential tools for electrical, electronics and industrial work, including:
                    </p>
                </div>

                <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                    {productRangeName.map((item, index) => (
                        <div
                            key={index}
                            className="flex items-center gap-3 bg-white border border-slate-200 border-l-4 border-l-[#E3A008] rounded-lg px-4 py-3 transition-shadow hover:shadow-md"
                        >
                            <p className="text-sm md:text-[15px] font-medium text-slate-800">
                                {item}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}


function Quality() {

    const qualityArray = ["Genuine branded tools", "Accurate readings", "Robust build quality",
        "Warranty-backed performance", "Transparent pricing", "Reliable after-sales support",
    ];

    return (
        <section className="w-full bg-slate-50 px-4 pt-10 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-6xl">
                <div className="mx-auto max-w-3xl text-center">
                    <span className="mb-3 inline-flex items-center rounded-full bg-yellow-50 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#E3A008]">
                        Our Standards
                    </span>

                    <p className="text-3xl font-bold leading-tight text-slate-900 sm:text-4xl lg:text-5xl">
                        Our Commitment to{" "}
                        <span className="text-[#E3A008]">Quality</span>
                    </p>

                    <h3 className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base md:text-lg">
                        Quality is the heart of everything we do. Shakti Tools & Hardware Store®
                        offers tools and measuring instruments from trusted brands, chosen for
                        accuracy, durability and safety on the job.
                    </h3>

                    <p className="mt-2 text-sm font-medium text-slate-800 sm:text-base">
                        We believe customers should have:
                    </p>
                </div>

                <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {qualityArray.map((item, index) => (
                        <div
                            key={index}
                            className="group flex items-center gap-4 rounded-xl border border-slate-200 bg-white px-5 py-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-yellow-200 hover:shadow-md"
                        >
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-yellow-50 transition-colors duration-300 group-hover:bg-[#E3A008]">
                                <BadgeCheck
                                    className="text-[#E3A008] transition-colors duration-300 group-hover:text-white"
                                    size={21}
                                    strokeWidth={2.3}
                                />
                            </div>

                            <span className="text-sm font-semibold text-slate-800 sm:text-[15px]">
                                {item}
                            </span>
                        </div>
                    ))}
                </div>

                <div className="mt-12">
                    <div className="mx-auto h-px w-full bg-slate-200" />

                    <div className="mx-auto mt-6 max-w-4xl text-center">
                        <div className="mb-3 flex justify-center">
                            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#E3A008]">
                                <BadgeCheck
                                    className="text-white"
                                    size={18}
                                    strokeWidth={2.5}
                                />
                            </div>
                        </div>

                        <p className="text-sm leading-7 text-slate-600 sm:text-base">
                            Our commitment is to help you choose the right tool for your job
                            and budget, with honest advice and no exaggerated promises.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}

function LifeStyle() {
    const liftStyleData = [{
        title: "Electricians",
        des: "Digital and analog multimeters, clamp meters, testers, crimping tools, cutters and strippers for safe and accurate electrical work."
    },
    {
        title: "Engineers",
        des: "Precision measuring instruments and testing equipment from trusted brands for installation, maintenance and troubleshooting."
    },
    {
        title: "Contractors & Panel Builders",
        des: "Drills, grinders, impact wrenches, hydraulic tools and tool kits built to handle heavy, everyday site work."
    },
    {
        title: "Repair Shops",
        des: "Soldering stations, solder wire, smoke absorbers, screwdriver sets and mobile repair tools for electronics repair benches."
    },
    {
        title: "Students & DIY Users",
        des: "Reliable, budget-friendly multimeters and hand tools to learn, experiment and handle home projects with confidence."
    }
    ];

    const inform = [{
        title: "Choosing the Right Tool",
        des: "The right tool makes the job faster, safer and more accurate. Before you buy, consider:",
        points: ["The type of work (electrical, electronics or industrial)", "Required accuracy and range", "Build quality and safety rating", "Power source: corded, cordless or manual", "Brand and warranty", "Your budget"],
        short: "Not sure what fits your job? Our team will help you select the right tool for your work and budget."
    },
    {
        title: "Why Genuine Tools Matter",
        des: "Duplicate and low-grade tools can cost you more in the long run. They may lead to:",
        points: ["Wrong or unstable readings", "Safety risks while working on live circuits", "Early breakdown and frequent replacement", "No warranty or service support", "Poor finish and wasted time on the job"],
        short: "That's why we only sell genuine, warranty-backed tools from trusted brands."
    }
    ]

    return (
        <section className="w-full bg-slate-50 px-4 pt-10 sm:px-6 sm:py-10 lg:px-8">
            <div className="mx-auto max-w-6xl">

                <div className="mx-auto max-w-3xl text-center">
                    <p className="text-3xl font-bold leading-tight text-slate-900 sm:text-4xl lg:text-5xl">
                        Tools for Every{" "}
                        <span className="text-[#E3A008]">Professional</span>
                    </p>

                    <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base md:text-lg">
                        Every job needs the right tool. Whether you are an electrician,
                        engineer, contractor, panel builder, repair shop owner, student or a
                        DIY user, we stock tools and instruments for your kind of work.
                    </p>
                </div>

                <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {liftStyleData.map((item, index) => (
                        <div
                            key={index}
                            className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-yellow-200 hover:shadow-lg"
                        >
                            <div className="mb-3 flex items-center gap-3">
                                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-yellow-50 text-[#E3A008]">
                                    <span className="text-sm font-bold">{index + 1}</span>
                                </div>

                                <h3 className="text-[17px] font-bold text-slate-900">
                                    {item.title}
                                </h3>
                            </div>

                            <p className="text-sm leading-6 text-slate-600 sm:text-[15px]">
                                {item.des}
                            </p>
                        </div>
                    ))}
                </div>

                <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
                    {inform.map((item, index) => (
                        <div
                            key={index}
                            className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-yellow-200 hover:shadow-lg"
                        >
                            <div className="mb-5 flex items-center gap-3">
                                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E3A008]">
                                    <span className="text-lg font-bold text-white">
                                        {index + 1}
                                    </span>
                                </div>

                                <h3 className="text-xl font-bold text-slate-900 sm:text-2xl">
                                    {item.title}
                                </h3>
                            </div>

                            <p className="mb-5 text-sm leading-6 text-slate-600 sm:text-[15px]">
                                {item.des}
                            </p>

                            <div className="space-y-3">
                                {item.points.map((point, pointIndex) => (
                                    <div
                                        key={pointIndex}
                                        className="flex items-start gap-3 rounded-lg"
                                    >
                                        <div className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#E3A008]" />

                                        <p className="text-sm font-medium leading-5 text-slate-700">
                                            {point}
                                        </p>
                                    </div>
                                ))}
                            </div>

                            <div className="mt-5 border-t border-slate-200 pt-4">
                                <p className="text-sm font-medium leading-6 text-slate-600">
                                    {item.short}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

function Trusted() {
    const trustPointArray = [
        {
            title: "Easy Product Selection",
            des: "Browse tools by category and brand to find exactly what your job needs.",
        },
        {
            title: "Secure Payment",
            des: "Cash on Delivery, UPI, cards, net banking and wallets via a secure gateway.",
        },
        {
            title: "Delivery Across India",
            des: "Orders dispatched within 48 hours and insured during transit, PAN India.",
        },
        {
            title: "Quick Assistance",
            des: "Call or WhatsApp us for product help, bulk orders or specific brand inquiries.",
        },
    ];

    return (
        <section className="w-full bg-slate-50 px-4 pt-10 sm:px-6 sm:py-10 lg:px-8">
            <div className="mx-auto max-w-6xl">

                <div className="mx-auto max-w-4xl text-center">
                    <p className="text-3xl font-bold leading-tight text-slate-900 sm:text-4xl lg:text-5xl">
                        Trusted Shopping{" "}
                        <span className="text-[#E3A008]">Experience</span>
                    </p>

                    <h5 className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base">
                        Buying tools online should be easy and safe. At Shakti Tools & Hardware Store®, we make sure you get:
                    </h5>
                </div>

                <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {trustPointArray.map((trust, index) => (
                        <div
                            key={trust.title}
                            className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-yellow-200 hover:shadow-lg"
                        >
                            <div className="flex items-center gap-4">
                                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-yellow-50 transition-colors duration-300 group-hover:bg-[#E3A008]">
                                    <span className="text-base font-bold text-[#E3A008] transition-colors duration-300 group-hover:text-white">
                                        {index + 1}
                                    </span>
                                </div>

                                <p className="flex-1 text-left text-base font-bold leading-6 text-slate-900 sm:text-lg">
                                    {trust.title}
                                </p>
                            </div>

                            {/* Description */}
                            <p className="mt-4 text-left text-sm leading-6 text-slate-600">
                                {trust.des}
                            </p>
                        </div>
                    ))}
                </div>

                <div className="mt-12 grid grid-cols-1 gap-5 lg:grid-cols-2">
                    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
                        <div className="mb-5 flex items-center gap-4">
                            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#E3A008]">
                                <span className="text-lg font-bold text-white">01</span>
                            </div>

                            <h3 className="text-xl font-bold text-slate-900 sm:text-2xl">
                                Benefits of Shopping with Shakti Tools & Hardware Store
                            </h3>
                        </div>

                        <p className="text-sm leading-7 text-slate-600 sm:text-base">
                            With over 50 years of experience and two stores in Old Lajpat Rai
                            Market, Chandni Chowk, we know tools. Our goal is not just to sell
                            tools, but to help you pick the right one, so you can shop online
                            with the same confidence as buying from our counter.
                        </p>

                        {/* <div className="mt-5 rounded-xl bg-slate-50 p-4">
              <p className="text-sm font-medium leading-6 text-slate-700">
                Discover quality products, transparent information, and a
                shopping experience designed around your needs.
              </p>
            </div> */}
                    </div>

                    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
                        <div className="mb-5 flex items-center gap-4">
                            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#E3A008]">
                                <span className="text-lg font-bold text-white">02</span>
                            </div>

                            <h3 className="text-xl font-bold text-slate-900 sm:text-2xl">
                                Affordable Price
                            </h3>
                        </div>

                        <p className="text-sm leading-7 text-slate-600 sm:text-base">
                            We believe professional-grade tools should be available at an
                            honest price. Shakti Tools & Hardware Store® offers transparent
                            pricing, competitive rates and special pricing for bulk orders.
                        </p>

                        {/* <div className="mt-5 rounded-xl bg-yellow-50 p-4">
              <p className="text-sm font-semibold leading-6 text-[#B8860B]">
                Quality products at competitive prices, helping you invest in
                your health without unnecessary overspending.
              </p>
            </div> */}
                    </div>
                </div>

            </div>
        </section>
    );
}

function Categories() {
    const categoryArray = [
        {
            name: "Multimeters & Clamp Meters",
            des: "Digital and analog multimeters, clamp meters and testers from trusted brands, with accurate readings for electricians, engineers and students.",
        },
        {
            name: "Measuring Instruments",
            des: "Testing and measuring equipment for installation, maintenance and troubleshooting across electrical and electronics work.",
        },
        {
            name: "Power Tools",
            des: "Drills, grinders, impact wrenches, drivers and demolition tools built for contractors and everyday site work.",
        },
        {
            name: "Hand Tools",
            des: "Screwdriver sets, pliers, cutters, strippers and crimping tools for precise, comfortable everyday use.",
        },
        {
            name: "Soldering",
            des: "Soldering stations, soldering irons, solder wire and smoke absorbers for electronics and repair benches.",
        },
        {
            name: "Hydraulic Tools",
            des: "Hydraulic crimping and cutting tools for heavy-duty cable and lug work by electricians and panel builders.",
        },
        {
            name: "Cleaning & Garden Machinery",
            des: "Pressure washers, blowers, vacuums, pumps and gardening and agricultural machinery for home and professional use.",
        },
        {
            name: "Tool Kits & Storage",
            des: "Ready tool kits and storage boxes to keep your tools organised, protected and ready for the next job.",
        },
    ];

    return (
        <section className="w-full bg-slate-50 pt-10 px-4 sm:py-10">
            <div className="max-w-6xl mx-auto flex flex-col items-center gap-10">
                <div className="flex flex-col items-center gap-4 text-center max-w-2xl">
                    <p className="text-3xl md:text-4xl font-bold text-slate-900 leading-tight">
                        Our Product Categories
                    </p>
                    <h4 className="text-slate-600 text-[15px] md:text-lg leading-relaxed">
                        From screwdrivers, pliers and cutters to drills, grinders, soldering
                        irons and smoke absorbers, Shakti Tools & Hardware Store® stocks
                        essential tools for electrical, electronics and industrial work.
                    </h4>
                </div>

                <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                    {categoryArray.map((category, index) => (
                        <div
                            key={category.name}
                            className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-yellow-200 hover:shadow-lg"
                        >
                            <div className="flex items-center justify-center gap-3">
                                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-yellow-50 transition-colors duration-300 group-hover:bg-[#E3A008]">
                                    <span className="text-sm font-bold text-[#E3A008] transition-colors duration-300 group-hover:text-white">
                                        {String(index + 1).padStart(2, "0")}
                                    </span>
                                </div>

                                <p className="text-lg font-semibold leading-6 text-slate-900 transition-colors duration-300 group-hover:text-[#E3A008]">
                                    {category.name}
                                </p>
                            </div>

                            <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                                {category.des}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

function Brands() {
    const brandsArray = [
        {
            title: "FLUKE",
            des: "A well-known name in electrical testing and measurement, trusted by professionals for accuracy, safety and durability.",
            best: "Digital multimeters, clamp meters, testers and professional measuring instruments.",
        },
        {
            title: "Taparia",
            des: "A popular Indian hand tools brand, widely used by electricians, mechanics and households for everyday work.",
            best: "Screwdriver sets, pliers, spanners, cutters and complete hand tool kits.",
        },
        {
            title: "Jainson",
            des: "A trusted choice for hydraulic and mechanical crimping tools used by electricians and panel builders.",
            best: "Hydraulic crimping tools, cable cutters and lug crimping for heavy-duty electrical work.",
        },
        {
            title: "Multitec",
            des: "A range of practical tools and instruments for electrical, electronics and repair work at affordable prices.",
            best: "Multimeters, soldering products, testers and everyday electronics tools.",
        },
    ];

    const inform = [
        {
            title: "Easy and Convenient Shopping",
            des: "Buying tools should be simple. At Shakti Tools & Hardware Store®, you can:",
            points: ["Browse tools by category", "Shop by brand", "Read detailed descriptions",
                "Compare products side by side", "Pay by COD or online", "Get delivery across India",
                "Track your order", "Call or WhatsApp for help",
            ],
            short:
                "Prefer to see it in person? Visit our store in Old Lajpat Rai Market, Chandni Chowk, Delhi-110006.",
        },
        {
            title: "Why Product Comparisons Matter",
            des: "Not all tools are the same. Different models may vary in:",
            points: ["Accuracy and range", "Power and speed", "Build quality", "Safety rating",
                "Features and accessories", "Brand and warranty", "Price",
            ],
            short:
                "Compare before you buy, or ask our team. We'll help you pick the right tool for your job and budget.",
        },
    ];

    return (
        <section className="w-full bg-slate-50 px-4 pt-10 sm:px-6 sm:py-10 lg:px-8">
            <div className="mx-auto max-w-6xl">
                <div className="mx-auto max-w-4xl text-center">
                    <span className="inline-block rounded-full bg-yellow-50 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-[#E3A008]">
                        Our Brand Partners
                    </span>

                    <h4 className="mt-4 text-3xl font-bold leading-tight text-slate-900 sm:text-4xl lg:text-5xl">
                        The Brands You'll Find at{" "}
                        <span className="text-[#E3A008]">Shakti Tools & Hardware Store</span>
                    </h4>

                    <p className="mx-auto mt-5 max-w-3xl text-sm leading-7 text-slate-600 sm:text-base md:text-lg">
                        Choose from trusted brands with accurate readings, robust build quality
                        and warranty-backed performance. We stock reputable Indian and
                        international tool brands so you can compare and find the right tool
                        for your work.
                    </p>
                </div>

                <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {brandsArray.map((brand, index) => (
                        <div
                            key={brand.title}
                            className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-yellow-200 hover:shadow-lg"
                        >
                            <div className="mb-5 flex items-center justify-between">
                                <div className="flex justify-center items-center w-full gap-2">
                                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-yellow-50 transition-colors duration-300 group-hover:bg-[#E3A008]">
                                        <span className="text-sm font-bold text-[#E3A008] transition-colors duration-300 group-hover:text-white">
                                            {String(index + 1).padStart(2, "0")}
                                        </span>
                                    </div>
                                    <p className="text-xl font-bold text-slate-900 transition-colors duration-300 group-hover:text-[#E3A008]">
                                        {brand.title}
                                    </p>
                                </div>

                                <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-500">
                                    Brand
                                </span>
                            </div>


                            <p className="mt-3 text-sm leading-6 text-slate-600">
                                {brand.des}
                            </p>

                            <div className="mt-5 rounded-xl bg-slate-50 p-4">
                                <p className="text-xs font-bold uppercase tracking-wide text-[#E3A008]">
                                    Best For
                                </p>

                                <p className="mt-2 text-sm leading-6 text-slate-700">
                                    {brand.best}
                                </p>
                            </div>
                        </div>
                    ))}

                    <div className="flex flex-col justify-center rounded-2xl border border-dashed border-yellow-300 bg-yellow-50/60 p-6 text-center">
                        {/* <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-[#E3A008]">
                            <span className="text-lg font-bold text-white">50+</span>
                        </div> */}

                        <h2 className="mt-4 text-lg font-bold text-slate-900">
                            And Many More Brands
                        </h2>

                        <p className="mt-2 text-sm leading-6 text-slate-600">
                            Looking for a specific brand or a bulk quantity? Contact us on
                            WhatsApp or call 9899588444 for quick assistance.
                        </p>
                    </div>
                </div>

                <div className="mt-12 grid grid-cols-1 gap-5 lg:grid-cols-2">
                    {inform.map((item, index) => (
                        <div
                            key={index}
                            className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-yellow-200 hover:shadow-lg sm:p-8"
                        >
                            <div className="flex items-start gap-4">
                                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E3A008]">
                                    <span className="text-sm font-bold text-white">
                                        {String(index + 1).padStart(2, "0")}
                                    </span>
                                </div>

                                <div>
                                    <p className="text-xl font-bold leading-tight text-slate-900 sm:text-2xl">
                                        {item.title}
                                    </p>

                                    <p className="mt-3 text-sm leading-6 text-slate-600">
                                        {item.des}
                                    </p>
                                </div>
                            </div>

                            <div className="mt-6 grid grid-cols-1 gap-2 sm:grid-cols-2">
                                {item.points.map((point, pointIndex) => (
                                    <div
                                        key={pointIndex}
                                        className="flex items-center gap-2.5 rounded-lg bg-slate-50 px-3 py-2.5"
                                    >
                                        <BadgeCheck
                                            className="text-[#E3A008] shrink-0"
                                            size={16}
                                            strokeWidth={2.5}
                                        />

                                        <p className="text-sm leading-5 text-slate-700">
                                            {point}
                                        </p>
                                    </div>
                                ))}
                            </div>

                            <div className="mt-6 border-t border-slate-200 pt-4">
                                <p className="text-sm font-medium leading-6 text-slate-600">
                                    {item.short}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

function Promise() {
    const promiseArray = ["Trusted brands", "Genuine tools", "Warranty-backed products", "Transparent pricing",
        "Expert guidance", "Safe payments", "Delivery across India", "Reliable after-sales support",
        "Bulk order support",
    ];

    return (
        <section className="w-full bg-slate-50 pt-10 px-4">
            <div className="max-w-5xl mx-auto flex flex-col items-center gap-10">
                <div className="flex flex-col items-center gap-4 text-center max-w-2xl">
                    <h6 className="text-3xl md:text-4xl font-bold text-slate-900 leading-tight">
                        The Shakti Tools & Hardware Store Promise
                    </h6>
                    <p className="text-slate-600 text-[15px] md:text-lg leading-relaxed">
                        You can expect Shakti Tools & Hardware Store to provide:
                    </p>
                </div>

                <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                    {promiseArray.map((promise) => (
                        <div
                            key={promise}
                            className="flex items-center gap-3 bg-white border border-slate-200 border-l-4 border-l-[#E3A008] rounded-lg px-4 py-3"
                        >
                            <BadgeCheck
                                className="text-[#E3A008] shrink-0"
                                size={20}
                                strokeWidth={2.5}
                            />
                            <span className="text-sm md:text-[15px] font-medium text-slate-800">
                                {promise}
                            </span>
                        </div>
                    ))}
                </div>

                <div className="w-full max-w-3xl border-l-4 border-[#E3A008] bg-white rounded-r-xl shadow-sm px-5 py-5 md:px-8 md:py-6">
                    <p className="text-[15px] md:text-lg text-slate-700 leading-relaxed">
                        For over 50 years, our promise has stayed the same: genuine tools,
                        honest prices and support you can rely on. Explore our range online
                        or visit us in Old Lajpat Rai Market, Chandni Chowk.
                    </p>
                </div>
            </div>
        </section>
    );
}


function FAQ() {
    const [openIndex, setOpenIndex] = useState(0);

    const FAQArray = [
        {
            question: "What is Shakti Tools & Hardware Store®?",
            answer: "Shakti Tools & Hardware Store® is a Delhi-based tools store with over 50 years of experience. We offer digital and analog multimeters, clamp meters, measuring instruments and essential tools for electrical, electronics and industrial work, online and at our two locations in Old Lajpat Rai Market, Chandni Chowk.",
        },
        {
            question: "Why should I choose Shakti Tools & Hardware Store®?",
            answer: "We provide genuine tools, transparent pricing and reliable after-sales support. Our team helps you select the right tools for your job and budget.",
        },
        {
            question: "Are the tools sold here genuine?",
            answer: "Yes. We stock genuine tools from trusted brands with accurate readings, robust build quality and warranty-backed performance.",
        },
        {
            question: "What types of tools are available?",
            answer: "We stock tools for electrical, electronics and industrial work, including:",
            point: [
                "Digital & analog multimeters",
                "Clamp meters & measuring instruments",
                "Drills, grinders & impact wrenches",
                "Soldering stations, irons & solder wire",
                "Smoke absorbers",
                "Screwdrivers, pliers & cutters",
                "Crimping & hydraulic tools",
                "Pressure washers, blowers & pumps",
                "Tool kits & storage",
            ],
        },
        {
            question: "Which brands do you carry?",
            answer: "We carry trusted brands such as FLUKE, Taparia, Jainson, Multitec and many more. For a specific brand, contact us via WhatsApp or call for quick assistance.",
        },
        {
            question: "Do you deliver across India?",
            answer: "Yes. You can order tools and multimeters online for delivery across India, or visit our physical store in Old Lajpat Rai Market, Delhi-110006.",
        },
        {
            question: "Do you take bulk orders?",
            answer: "Yes. For bulk or specific brand inquiries, contact us via WhatsApp or call 9899588444 for quick assistance.",
        },
    ];

    const toggle = (index) => {
        setOpenIndex((prev) => (prev === index ? -1 : index));
    };

    return (
        <section className="w-full bg-slate-50 py-14 px-4 sm:py-10">
            <div className="max-w-3xl mx-auto flex flex-col items-center gap-10">
                <div className="flex flex-col items-center gap-4 text-center max-w-2xl">
                    <p className="text-3xl md:text-4xl font-bold text-slate-900 leading-tight">
                        Frequently Asked Questions
                    </p>
                    <p className="text-slate-600 text-[15px] md:text-lg leading-relaxed">
                        Everything you need to know about shopping with Shakti Tools & Hardware Store.
                    </p>
                </div>

                <div className="w-full flex flex-col gap-3">
                    {FAQArray.map((faq, index) => {
                        const isOpen = openIndex === index;
                        return (
                            <div
                                key={faq.question}
                                className={`w-full bg-white border border-slate-200 border-l-4 rounded-lg overflow-hidden transition-colors duration-300 ${isOpen ? "border-l-[#E3A008]" : "border-l-slate-200"
                                    }`}
                            >
                                <button
                                    type="button"
                                    onClick={() => toggle(index)}
                                    aria-expanded={isOpen}
                                    className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left"
                                >
                                    <span className="text-sm md:text-base font-semibold text-slate-900">
                                        {faq.question}
                                    </span>
                                    <ChevronDown
                                        size={20}
                                        className={`shrink-0 text-[#E3A008] transition-transform duration-300 ${isOpen ? "rotate-180" : ""
                                            }`}
                                    />
                                </button>

                                {isOpen && (
                                    <div className="px-5 pb-5">
                                        <p className="text-sm md:text-[15px] text-slate-600 leading-relaxed">
                                            {faq.answer}
                                        </p>

                                        {faq.point && (
                                            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2">
                                                {faq.point.map((item) => (
                                                    <div
                                                        key={item}
                                                        className="flex items-center gap-2.5 rounded-lg bg-slate-50 px-3 py-2.5"
                                                    >
                                                        <BadgeCheck
                                                            className="text-[#E3A008] shrink-0"
                                                            size={16}
                                                            strokeWidth={2.5}
                                                        />
                                                        <p className="text-sm leading-5 text-slate-700">
                                                            {item}
                                                        </p>
                                                    </div>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}


export function ShortInform() {
    const [isExpanded, setIsExpanded] = useState(false);

    return (
        <div className="w-full bg-white">

            <div className="w-full bg-[#E3A008] px-4 py-3.5 text-center text-[#111111]">
                <p className="text-sm font-semibold tracking-tight sm:text-base md:text-lg">
                    Shakti Tools & Hardware Store® — Multimeters, Tools & Measuring
                    Instruments, Trusted for Over 50 Years
                </p>
            </div>

            <section className="w-full bg-gradient-to-b from-white to-slate-50 px-1 md:px-4 py-4 md:py-12 sm:px-6 sm:py-10 lg:px-8">
                <div className="mx-auto flex max-w-6xl flex-col items-center">

                    <div className="mx-auto max-w-4xl">
                        <div className="relative rounded-2xl border-l-4 border-[#E3A008] bg-white p-6 shadow-sm sm:p-8">

                            {/* <div className="absolute left-0 top-6 h-12 w-1 rounded-r-full bg-[#E3A008] sm:top-8" /> */}

                            <p className="text-sm leading-7 text-slate-700 sm:text-base md:text-lg md:leading-8">
                                Shakti Tools & Hardware Store® offers a wide range of digital and
                                analog multimeters, clamp meters and measuring instruments for
                                electricians, engineers, students and DIY users in Delhi. Choose
                                from trusted brands with accurate readings, robust build quality
                                and warranty-backed performance.
                            </p>
                        </div>
                    </div>

                    {isExpanded && (
                        <div className="mt-5 grid w-full max-w-4xl grid-cols-1 gap-4 md:grid-cols-2">
                            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-yellow-200 hover:shadow-md">
                                <div className="mb-4 flex items-center gap-3">
                                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-yellow-50">
                                        <span className="text-sm font-bold text-[#E3A008]">
                                            01
                                        </span>
                                    </div>

                                    <h3 className="text-base font-bold text-slate-900">
                                        Trusted Products
                                    </h3>
                                </div>

                                <p className="text-sm leading-6 text-slate-600">
                                    With over 50 years of experience and two convenient locations
                                    in Old Lajpat Rai Market, Chandni Chowk, we provide genuine
                                    tools, transparent pricing and reliable after-sales support.
                                </p>
                            </div>

                            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-yellow-200 hover:shadow-md">
                                <div className="mb-4 flex items-center gap-3">
                                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-yellow-50">
                                        <span className="text-sm font-bold text-[#E3A008]">
                                            02
                                        </span>
                                    </div>

                                    <h3 className="text-base font-bold text-slate-900">
                                        Complete Range
                                    </h3>
                                </div>

                                <p className="text-sm leading-6 text-slate-600">
                                    From screwdrivers, pliers and cutters to drills, grinders,
                                    soldering irons and smoke absorbers, we stock essential tools
                                    for electrical, electronics and industrial work.
                                </p>
                            </div>
                        </div>
                    )}
                </div>
            </section>

            {isExpanded && (
                <div className="w-full">
                    <WhyChooseC2C />
                    <ProductRange />
                    <Quality />
                    <LifeStyle />
                    <Trusted />
                    <Categories />
                    <Brands />
                    <Promise />
                    <FAQ />
                </div>
            )}

            <div className="flex justify-center bg-slate-50 px-4 pb-2 md:pb-12 md:pt-2 sm:pb-16">
                <button
                    type="button"
                    onClick={() => setIsExpanded(!isExpanded)}
                    className="group flex items-center gap-2 rounded-xl bg-[#E3A008] px-7 py-3 text-sm font-semibold text-[#111111] shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#B8860B] hover:shadow-lg active:translate-y-0 sm:px-8 sm:py-3.5 sm:text-base"
                >
                    <span>{isExpanded ? "Read Less" : "Read More"}</span>

                    <svg
                        className={`h-4 w-4 transition-transform duration-300 ${isExpanded ? "rotate-180" : ""
                            }`}
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    >
                        <path d="m6 9 6 6 6-6" />
                    </svg>
                </button>
            </div>
        </div>
    );
}
