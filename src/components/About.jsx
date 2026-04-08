import React from 'react';

function About() {
    return (
        <section id="about" className="py-12 px-8 max-w-[900px] mx-auto">
            <div className="text-[11px] text-[#7c6cf0] tracking-[0.12em] uppercase mb-3">Who I am</div>
            <div className="text-[28px] font-medium text-[#f1f5f9] mb-12">About me</div>

            <div className="grid md:grid-cols-2 gap-8">
                <div className="text-[15px] text-[#94a3b8] leading-relaxed space-y-4">
                    <p>I'm a full stack developer with a passion for building end-to-end products — from robust backend APIs to polished user interfaces. I enjoy solving real-world problems through clean, maintainable code.</p>
                    <p>Currently in my third semester of an MS in Computer Science at Montclair State University, NJ. I'm actively looking for internship and full-time opportunities in software development.</p>
                    <p>Outside of code, I'm fascinated by AI/ML applications and love exploring how emerging tech can be integrated into practical tools — like my Suno AI x WhatsApp research project.</p>
                </div>

                <div className="flex flex-col gap-4">
                    <div className="bg-white/5 border border-white/10 rounded-xl p-5">
                        <div className="text-[26px] font-medium text-[#7c6cf0]">3rd</div>
                        <div className="text-[12px] text-[#64748b] mt-1">Semester — MSc Computer Science, Montclair State University</div>
                    </div>
                    <div className="bg-white/5 border border-white/10 rounded-xl p-5">
                        <div className="text-[26px] font-medium text-[#7c6cf0]">3+</div>
                        <div className="text-[12px] text-[#64748b] mt-1">Years building full stack applications</div>
                    </div>
                    <div className="bg-white/5 border border-white/10 rounded-xl p-5">
                        <div className="text-[26px] font-medium text-[#7c6cf0]">5+</div>
                        <div className="text-[12px] text-[#64748b] mt-1">Projects shipped across web & backend</div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default About;