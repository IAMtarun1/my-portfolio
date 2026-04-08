import React from 'react';

function Hero() {
    const scrollTo = (id) => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <section className="min-h-[90vh] flex flex-col justify-center pt-8 max-w-[900px] mx-auto px-8">
            <div className="hero-tag flex items-center gap-2 text-[12px] text-[#7c6cf0] tracking-wide uppercase mb-6">
                <span className="w-6 h-px bg-[#7c6cf0]"></span>
                Available for opportunities
            </div>
            <h1 className="text-[clamp(2.5rem,6vw,4rem)] font-medium leading-[1.1] text-[#f1f5f9] mb-6">
                Hi, I'm <span className="text-[#7c6cf0]">Tarun Thakur</span> —<br />Full Stack Developer
            </h1>
            <p className="text-[17px] text-[#94a3b8] leading-relaxed max-w-[560px] mb-10">
                I build scalable web applications with modern backend systems and clean, responsive frontends. Currently pursuing my Master's at Montclair State University.
            </p>
            <div className="flex gap-4 flex-wrap">
                <button onClick={() => scrollTo('projects')} className="px-7 py-3 bg-[#7c6cf0] text-white rounded-lg text-[14px] font-medium hover:bg-[#6a5be0] transition-colors cursor-pointer">
                    View Projects
                </button>
                <button onClick={() => scrollTo('contact')} className="px-7 py-3 bg-transparent text-[#e2e8f0] rounded-lg text-[14px] font-medium border border-white/20 hover:border-white/40 transition-colors cursor-pointer">
                    Get in Touch
                </button>
            </div>
            <div className="flex gap-3 flex-wrap mt-16">
                <span className="px-3.5 py-1.5 rounded-full text-[12px] bg-[#7c6cf0]/10 text-[#a89cf5] border border-[#7c6cf0]/25">Java</span>
                <span className="px-3.5 py-1.5 rounded-full text-[12px] bg-[#7c6cf0]/10 text-[#a89cf5] border border-[#7c6cf0]/25">Spring Boot</span>
                <span className="px-3.5 py-1.5 rounded-full text-[12px] bg-[#7c6cf0]/10 text-[#a89cf5] border border-[#7c6cf0]/25">React</span>
                <span className="px-3.5 py-1.5 rounded-full text-[12px] bg-[#7c6cf0]/10 text-[#a89cf5] border border-[#7c6cf0]/25">Python</span>
                <span className="px-3.5 py-1.5 rounded-full text-[12px] bg-[#7c6cf0]/10 text-[#a89cf5] border border-[#7c6cf0]/25">Django</span>
                <span className="px-3.5 py-1.5 rounded-full text-[12px] bg-[#7c6cf0]/10 text-[#a89cf5] border border-[#7c6cf0]/25">PostgreSQL</span>
                <span className="px-3.5 py-1.5 rounded-full text-[12px] bg-[#7c6cf0]/10 text-[#a89cf5] border border-[#7c6cf0]/25">Docker</span>
            </div>
        </section>
    );
}

export default Hero;