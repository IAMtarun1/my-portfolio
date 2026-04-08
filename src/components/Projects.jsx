import React from 'react';

const projects = [
    {
        name: "Ecommerce Platform",
        status: "Live",
        statusClass: "bg-emerald-500/15 text-emerald-400 border-emerald-500/30",
        desc: "A full-stack ecommerce web application where users can browse products, add to cart, manage orders, and complete purchases via Stripe. Admins can manage inventory and view customer orders. Built with JWT-based authentication and a modular Spring Boot backend.",
        tags: ["React", "Spring Boot", "PostgreSQL", "Stripe", "JWT", "Docker"],
        links: [
            { text: "Frontend repo", url: "https://github.com/IAMtarun1/ecommerce-frontend" },
            { text: "Backend repo", url: "https://github.com/IAMtarun1/EcommercePlatform" }
        ]
    },
    {
        name: "Personal Expense Manager",
        status: "In Progress",
        statusClass: "bg-amber-500/15 text-amber-400 border-amber-500/25",
        desc: "A personal finance tracker that helps users log daily expenses, visualize spending habits across categories, and generate monthly budget summaries with insightful charts.",
        tags: ["Python", "Flask", "SQLite", "Chart.js"],
        links: [
            { text: "GitHub repo", url: "https://github.com/IAMtarun1/PersonalExpanseTracker" }
        ]
    },
    {
        name: "Suno AI — WhatsApp Integration",
        status: "Research",
        statusClass: "bg-amber-500/15 text-amber-400 border-amber-500/25",
        desc: "Academic research project (CSIT 696, Montclair State) exploring how to democratize AI music creation by integrating Suno AI with WhatsApp. Uses a Flask middleware and Selenium automation to bridge the API gap and deliver AI-generated songs in chat.",
        tags: ["Python", "Flask", "Selenium", "Twilio", "Suno AI"],
        links: []
    }
];

const comingSoon = [
    { title: "AI Product Recommender", desc: "Collaborative filtering engine with FastAPI + React frontend" },
    { title: "Real-time Kafka Dashboard", desc: "Live streaming metrics pipeline with Kafka + Streamlit" },
    { title: "Churn Prediction ML API", desc: "End-to-end ML pipeline served via REST with CI/CD" }
];

function Projects() {
    return (
        <section id="projects" className="py-12 px-8 max-w-[900px] mx-auto">
            <div className="text-[11px] text-[#7c6cf0] tracking-[0.12em] uppercase mb-3">What I've built</div>
            <div className="text-[28px] font-medium text-[#f1f5f9] mb-12">Projects</div>

            <div className="flex flex-col gap-5">
                {projects.map((project, idx) => (
                    <div key={idx} className="bg-white/5 border border-white/10 rounded-xl p-7 hover:border-[#7c6cf0]/40 transition-colors">
                        <div className="flex justify-between items-start mb-3">
                            <div className="text-[17px] font-medium text-[#f1f5f9]">{project.name}</div>
                            <span className={`text-[11px] px-2.5 py-1 rounded-full border ${project.statusClass}`}>{project.status}</span>
                        </div>
                        <p className="text-[14px] text-[#94a3b8] leading-relaxed mb-5">{project.desc}</p>
                        <div className="flex flex-wrap gap-2 mb-5">
                            {project.tags.map((tag) => (
                                <span key={tag} className="px-2.5 py-1 rounded-md text-[11px] bg-[#7c6cf0]/10 text-[#a89cf5]">{tag}</span>
                            ))}
                        </div>
                        <div className="flex gap-3">
                            {project.links.map((link) => (
                                <a key={link.text} href={link.url} target="_blank" rel="noopener noreferrer"
                                   className="text-[12px] text-[#64748b] border border-white/10 px-3.5 py-1.5 rounded-md hover:text-[#e2e8f0] hover:border-white/25 transition-colors">
                                    {link.text} ↗
                                </a>
                            ))}
                        </div>
                    </div>
                ))}
            </div>

            {/* Coming Soon */}
            <div className="mt-10">
                <div className="text-[12px] text-[#475569] tracking-[0.08em] uppercase mb-4">Coming soon</div>
                <div className="grid md:grid-cols-3 gap-4">
                    {comingSoon.map((item) => (
                        <div key={item.title} className="bg-white/5 border border-dashed border-white/10 rounded-xl p-5">
                            <div className="text-[13px] font-medium text-[#7c6cf0] mb-1.5">{item.title}</div>
                            <div className="text-[12px] text-[#475569] leading-relaxed">{item.desc}</div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Projects;