import React from 'react';

const skillsData = {
    Backend: ["Java", "Spring Boot", "Python", "Django", "Flask", "REST APIs", "JWT Auth"],
    Frontend: ["React", "JavaScript", "Tailwind CSS", "HTML/CSS"],
    "Data & Cloud": ["PostgreSQL", "MongoDB", "Docker", "Git", "Stripe API", "Hibernate"]
};

function Skills() {
    return (
        <section id="skills" className="py-12 px-8 max-w-[900px] mx-auto">
            <div className="text-[11px] text-[#7c6cf0] tracking-[0.12em] uppercase mb-3">What I work with</div>
            <div className="text-[28px] font-medium text-[#f1f5f9] mb-12">Skills</div>

            <div className="grid md:grid-cols-3 gap-4">
                {Object.entries(skillsData).map(([category, items]) => (
                    <div key={category} className="bg-white/5 border border-white/10 rounded-xl p-5">
                        <div className="text-[12px] text-[#7c6cf0] tracking-[0.08em] uppercase mb-4">{category}</div>
                        <div className="flex flex-wrap gap-2">
                            {items.map((skill) => (
                                <span key={skill} className="px-3 py-1.5 rounded-md text-[12px] bg-white/5 text-[#cbd5e1] border border-white/10">
                  {skill}
                </span>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}

export default Skills;