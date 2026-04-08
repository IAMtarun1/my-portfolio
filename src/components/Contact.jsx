import React from 'react';

function Contact() {
    return (
        <section id="contact" className="py-12 px-8 max-w-[900px] mx-auto">
            <div className="text-[11px] text-[#7c6cf0] tracking-[0.12em] uppercase mb-3">Let's connect</div>
            <div className="text-[28px] font-medium text-[#f1f5f9] mb-12">Contact</div>

            <div className="grid md:grid-cols-2 gap-8">
                <div className="flex flex-col gap-4">
                    <a href="https://github.com/IAMtarun1" target="_blank" rel="noopener noreferrer"
                       className="flex items-center gap-3 p-4 bg-white/5 border border-white/10 rounded-lg hover:border-white/20 transition-colors">
                        <div className="w-9 h-9 rounded-lg bg-[#7c6cf0]/15 flex items-center justify-center">
                            <svg className="w-4 h-4 stroke-[#7c6cf0]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                                <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>
                            </svg>
                        </div>
                        <div>
                            <div className="text-[11px] text-[#64748b]">GitHub</div>
                            <div className="text-[13px] text-[#cbd5e1]">github.com/IAMtarun1</div>
                        </div>
                    </a>

                    <a href="https://linkedin.com/in/tarun-thakur-5a0336102" target="_blank" rel="noopener noreferrer"
                       className="flex items-center gap-3 p-4 bg-white/5 border border-white/10 rounded-lg hover:border-white/20 transition-colors">
                        <div className="w-9 h-9 rounded-lg bg-[#7c6cf0]/15 flex items-center justify-center">
                            <svg className="w-4 h-4 stroke-[#7c6cf0]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
                                <rect x="2" y="9" width="4" height="12"/>
                                <circle cx="4" cy="4" r="2"/>
                            </svg>
                        </div>
                        <div>
                            <div className="text-[11px] text-[#64748b]">LinkedIn</div>
                            <div className="text-[13px] text-[#cbd5e1]">linkedin.com/in/tarun-thakur-5a0336102</div>
                        </div>
                    </a>

                    <a href="mailto:tarunthakur.codes@gmail.com"
                       className="flex items-center gap-3 p-4 bg-white/5 border border-white/10 rounded-lg hover:border-white/20 transition-colors">
                        <div className="w-9 h-9 rounded-lg bg-[#7c6cf0]/15 flex items-center justify-center">
                            <svg className="w-4 h-4 stroke-[#7c6cf0]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                                <polyline points="22,6 12,13 2,6"/>
                            </svg>
                        </div>
                        <div>
                            <div className="text-[11px] text-[#64748b]">Email</div>
                            <div className="text-[13px] text-[#cbd5e1]">tarunthakur.codes@gmail.com</div>
                        </div>
                    </a>

                    <div className="flex items-center gap-3 p-4 bg-white/5 border border-white/10 rounded-lg">
                        <div className="w-9 h-9 rounded-lg bg-[#7c6cf0]/15 flex items-center justify-center">
                            <svg className="w-4 h-4 stroke-[#7c6cf0]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                                <circle cx="12" cy="10" r="3"/>
                            </svg>
                        </div>
                        <div>
                            <div className="text-[11px] text-[#64748b]">Location</div>
                            <div className="text-[13px] text-[#cbd5e1]">Harrison, New Jersey, US</div>
                        </div>
                    </div>
                </div>

                <div className="flex flex-col gap-4">
                    <input type="text" placeholder="Your name"
                           className="w-full bg-white/10 border border-white/15 rounded-lg px-3.5 py-2.5 text-[13px] text-[#e2e8f0] placeholder:text-[#475569] focus:border-[#7c6cf0]/50 outline-none transition-colors" />
                    <input type="email" placeholder="Your email"
                           className="w-full bg-white/10 border border-white/15 rounded-lg px-3.5 py-2.5 text-[13px] text-[#e2e8f0] placeholder:text-[#475569] focus:border-[#7c6cf0]/50 outline-none transition-colors" />
                    <textarea rows="4" placeholder="Your message..."
                              className="w-full bg-white/10 border border-white/15 rounded-lg px-3.5 py-2.5 text-[13px] text-[#e2e8f0] placeholder:text-[#475569] focus:border-[#7c6cf0]/50 outline-none transition-colors resize-none"></textarea>
                    <button className="px-7 py-3 bg-[#7c6cf0] text-white rounded-lg text-[14px] font-medium hover:bg-[#6a5be0] transition-colors cursor-pointer self-start">
                        Send message
                    </button>
                </div>
            </div>
        </section>
    );
}

export default Contact;