import React from 'react';

function Navbar() {
    const scrollTo = (id) => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <nav className="sticky top-0 z-50 bg-[#0a0a0f]/85 backdrop-blur-sm border-b border-white/10 px-8 h-14 flex items-center justify-between max-w-[900px] mx-auto">
            <span className="text-[16px] font-medium text-[#e2e8f0] tracking-wide">TT</span>
            <div className="flex gap-8">
                <button onClick={() => scrollTo('about')} className="text-[13px] text-[#94a3b8] hover:text-[#e2e8f0] transition-colors">About</button>
                <button onClick={() => scrollTo('skills')} className="text-[13px] text-[#94a3b8] hover:text-[#e2e8f0] transition-colors">Skills</button>
                <button onClick={() => scrollTo('projects')} className="text-[13px] text-[#94a3b8] hover:text-[#e2e8f0] transition-colors">Projects</button>
                <button onClick={() => scrollTo('resume')} className="text-[13px] text-[#94a3b8] hover:text-[#e2e8f0] transition-colors">Resume</button>
                <button onClick={() => scrollTo('contact')} className="text-[13px] text-[#94a3b8] hover:text-[#e2e8f0] transition-colors">Contact</button>
            </div>
        </nav>
    );
}

export default Navbar;