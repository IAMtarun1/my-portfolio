import React, { useState } from 'react';

function Resume() {
    const [showModal, setShowModal] = useState(false);

    return (
        <>
            <section id="resume" className="py-12 px-8 max-w-[900px] mx-auto">
                <div className="text-[11px] text-[#7c6cf0] tracking-[0.12em] uppercase mb-3">Background</div>
                <div className="text-[28px] font-medium text-[#f1f5f9] mb-12">Resume</div>

                <div className="flex flex-col">
                    {/* Timeline Item 1 */}
                    <div className="grid grid-cols-[100px_1fr] gap-6">
                        <div className="text-[12px] text-[#64748b] text-right pt-1">2024 — now</div>
                        <div className="pb-8">
                            <div className="flex items-center gap-3">
                                <div className="w-2.5 h-2.5 rounded-full bg-[#7c6cf0]"></div>
                                <div className="h-px flex-1 bg-white/10"></div>
                            </div>
                            <div className="mt-3">
                                <div className="text-[15px] font-medium text-[#f1f5f9]">MS Computer Science</div>
                                <div className="text-[13px] text-[#7c6cf0] my-1">Montclair State University, NJ</div>
                                <div className="text-[13px] text-[#64748b] leading-relaxed">Research Methods, Systems Design, Advanced Algorithms. Current GPA and research project: Suno AI x WhatsApp integration.</div>
                            </div>
                        </div>
                    </div>

                    {/* Timeline Item 2 */}
                    <div className="grid grid-cols-[100px_1fr] gap-6">
                        <div className="text-[12px] text-[#64748b] text-right pt-1">2020 — 2024</div>
                        <div className="pb-8">
                            <div className="flex items-center gap-3">
                                <div className="w-2.5 h-2.5 rounded-full bg-[#4a4a6a]"></div>
                                <div className="h-px flex-1 bg-white/10"></div>
                            </div>
                            <div className="mt-3">
                                <div className="text-[15px] font-medium text-[#f1f5f9]">BE Computer Engineering</div>
                                <div className="text-[13px] text-[#7c6cf0] my-1">Undergraduate — India</div>
                                <div className="text-[13px] text-[#64748b] leading-relaxed">Built foundational skills in software engineering, data structures, and web development. Graduated and pursued further education in the US.</div>
                            </div>
                        </div>
                    </div>

                    {/* Timeline Item 3 */}
                    <div className="grid grid-cols-[100px_1fr] gap-6">
                        <div className="text-[12px] text-[#64748b] text-right pt-1">Ongoing</div>
                        <div>
                            <div className="flex items-center gap-3">
                                <div className="w-2.5 h-2.5 rounded-full bg-[#4a4a6a]"></div>
                            </div>
                            <div className="mt-3">
                                <div className="text-[15px] font-medium text-[#f1f5f9]">Independent Projects</div>
                                <div className="text-[13px] text-[#7c6cf0] my-1">Self-directed</div>
                                <div className="text-[13px] text-[#64748b] leading-relaxed">Ecommerce Platform, Personal Expense Manager, AI research. Actively building portfolio projects while seeking internship opportunities.</div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="mt-4">
                    <button
                        onClick={() => setShowModal(true)}
                        className="px-7 py-3 bg-transparent text-[#e2e8f0] rounded-lg text-[13px] font-medium border border-white/20 hover:border-white/40 transition-colors cursor-pointer"
                    >
                        Generate resume ↗
                    </button>
                </div>
            </section>

            {/* Modal */}
            {showModal && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
                    onClick={() => setShowModal(false)}
                >
                    <div
                        className="relative w-full max-w-4xl h-[85vh] bg-[#0a0a0f] rounded-xl border border-white/10 overflow-hidden"
                        onClick={(e) => e.stopPropagation()}
                    >
                        {/* Modal Header */}
                        <div className="flex justify-between items-center px-6 py-4 border-b border-white/10">
                            <h3 className="text-[#f1f5f9] font-medium">Tarun Thakur - Resume</h3>
                            <button
                                onClick={() => setShowModal(false)}
                                className="text-[#94a3b8] hover:text-[#e2e8f0] text-2xl leading-none"
                            >
                                ✕
                            </button>
                        </div>

                        {/* PDF Viewer */}
                        <div className="w-full h-[calc(85vh-57px)]">
                            <iframe
                                src="/resume.pdf"
                                className="w-full h-full"
                                title="Resume"
                            />
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}

export default Resume;