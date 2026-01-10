import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import KineticText from './KineticText';
import { Shield, Lock, Zap, Cpu, Terminal, Globe, Fingerprint, CheckSquare, Github, MessageSquare, Twitter, Layers, Activity, Box } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const About = () => {
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.utils.toArray<HTMLElement>(".reveal-block").forEach(block => {
                gsap.from(block, {
                    scrollTrigger: {
                        trigger: block,
                        start: "top 85%",
                        toggleActions: "play none none reverse"
                    },
                    y: 40,
                    opacity: 0,
                    duration: 1,
                    ease: "power3.out"
                });
            });

            // Timelines animate on scrub
            gsap.from(".timeline-track", {
                scrollTrigger: {
                    trigger: ".timeline-container",
                    start: "top bottom",
                    end: "bottom center",
                    scrub: 1
                },
                scaleY: 0,
                transformOrigin: "top",
                ease: "none"
            });
        }, containerRef);
        return () => ctx.revert();
    }, []);

    return (
        <div ref={containerRef} className="bg-auron-bg pt-24 md:pt-32 pb-24 md:pb-40 selection:bg-auron-primary/30 min-h-screen">
            <div className="content-wrapper">
                {/* Hero Section */}
                <div className="mb-40 reveal-block">
                    <div className="flex items-center space-x-4 mb-8">
                        <Terminal className="w-5 h-5 text-auron-secondary" />
                        <span className="text-[10px] font-black uppercase tracking-[0.5em] text-auron-text-muted">ORIGIN_MANIFESTO_V4.0</span>
                    </div>
                    <h2 className="text-2xl xs:text-3xl sm:text-6xl md:text-8xl lg:text-9xl font-black text-white mb-8 md:mb-12 tracking-tighter uppercase leading-[0.8] italic">
                        <KineticText type="chars">PURE</KineticText><br />
                        <KineticText type="chars" delay={0.2} className="text-auron-primary">SOVEREIGNTY.</KineticText>
                    </h2>
                    <p className="text-lg md:text-2xl text-auron-text-secondary leading-relaxed font-medium max-w-4xl border-l-2 border-auron-primary/30 pl-6 md:pl-10 italic">
                        Auron was born from the realization that institutional-grade security is
                        incompatible with centralized trust. We build for the indestructible digital future,
                        where code is the only master and the user is the only sovereign.
                    </p>
                </div>

                {/* Core Pillars Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24 md:mb-40">
                    {[
                        { icon: Lock, title: "ZERO_CUSTODY", desc: "We never hold your keys. We never reconstruct them. Your assets are gated by mathematical shard consensus." },
                        { icon: Zap, title: "GRID_VELOCITY", desc: "Engineered for speed without compromising integrity. Real-time routing across 200+ liquidity channels." },
                        { icon: Shield, title: "MPC_ENCLAVE", desc: "Identity sharding across geo-isolated hardware enclaves prevents single-point failure." }
                    ].map((pillar, i) => (
                        <div key={i} className="reveal-block p-4 xs:p-8 md:p-12 bg-white/[0.02] border border-white/5 hover:border-auron-primary/30 transition-all flex flex-col group">
                            <div className="w-14 h-14 bg-auron-bg border border-white/10 flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
                                <pillar.icon className="w-7 h-7 text-auron-primary" />
                            </div>
                            <h3 className="text-xl md:text-2xl font-black text-white mb-6 tracking-tighter">{pillar.title}</h3>
                            <p className="text-sm text-auron-text-muted leading-relaxed font-black uppercase tracking-widest">{pillar.desc}</p>
                        </div>
                    ))}
                </div>

                {/* Technical Deep Dive */}
                <div className="mb-24 xs:mb-40 reveal-block bg-white/[0.01] border-y border-white/5 py-20 xs:py-40">
                    <div className="max-w-4xl mx-auto space-y-20">
                        <div className="text-center">
                            <h3 className="text-xl xs:text-2xl sm:text-4xl md:text-5xl font-black text-white mb-6 xs:mb-8 tracking-tighter uppercase italic">TECHNICAL_CORE</h3>
                            <div className="w-16 md:w-24 h-[1px] bg-auron-primary mx-auto" />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
                            <div className="space-y-8">
                                <div className="flex items-center space-x-4">
                                    <div className="p-3 bg-auron-primary/10 border border-auron-primary/20"><Cpu className="w-5 h-5 text-auron-primary" /></div>
                                    <h4 className="text-xl font-black text-white uppercase tracking-widest">ENCLAVE_ISOLATION</h4>
                                </div>
                                <p className="text-sm text-auron-text-secondary leading-relaxed font-medium">
                                    Our hardware layer utilizes TEE (Trusted Execution Environments) to ensure that code execution is logically isolated
                                    at the CPU level. Even with physical access to the server, the encrypted memory remains impenetrable.
                                </p>
                                <ul className="space-y-4">
                                    {[
                                        "Mathematical proof of isolation (EAL7+)",
                                        "Secure boot attestation on every login",
                                        "Anti-tamper hardware sensor network"
                                    ].map((item, i) => (
                                        <li key={i} className="flex items-center space-x-3 text-[10px] font-black text-auron-text-muted uppercase tracking-[0.2em]">
                                            <CheckSquare className="w-3.5 h-3.5 text-auron-success" />
                                            <span>{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div className="space-y-8">
                                <div className="flex items-center space-x-4">
                                    <div className="p-3 bg-auron-secondary/10 border border-auron-secondary/20"><Globe className="w-5 h-5 text-auron-secondary" /></div>
                                    <h4 className="text-xl font-black text-white uppercase tracking-widest">NETWORK_CONSENSUS</h4>
                                </div>
                                <p className="text-sm text-auron-text-secondary leading-relaxed font-medium">
                                    Transaction authorization is never a single event. It requires concurrent signatures from 3 out of 4 geo-isolated
                                    nodes, distributed across continents to guard against regional outages.
                                </p>
                                <ul className="space-y-4">
                                    {[
                                        "Byzantine Fault Tolerant (BFT) architecture",
                                        "0.02ms latency across global mesh",
                                        "Independent regional power redundancy"
                                    ].map((item, i) => (
                                        <li key={i} className="flex items-center space-x-3 text-[10px] font-black text-auron-text-muted uppercase tracking-[0.2em]">
                                            <CheckSquare className="w-3.5 h-3.5 text-auron-primary" />
                                            <span>{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>

                {/* DEVELOPMENT ROADMAP */}
                <div className="mb-40 reveal-block timeline-container relative">
                    <div className="text-center mb-24 md:mb-32">
                        <h3 className="text-2xl sm:text-4xl md:text-5xl font-black text-white uppercase tracking-tighter mb-4 italic">STRATEGIC_TIMELINE</h3>
                        <p className="text-[10px] font-black text-auron-primary uppercase tracking-[0.5em]">Future_Proofing_The_Grid</p>
                    </div>

                    <div className="absolute left-1/2 -translate-x-[1px] top-40 bottom-20 w-[2px] bg-white/5 timeline-track overflow-hidden hidden md:block">
                        <div className="w-full h-full bg-auron-primary/30" />
                    </div>

                    <div className="space-y-40 relative z-10">
                        {[
                            { step: "PHASE_01", date: "Q1_2026", title: "MPC_ENCLAVE_UPGRADE", desc: "Migration to next-gen silicon for 10x faster signature generation without compromising entropy.", side: "left", icon: Box },
                            { step: "PHASE_02", date: "Q2_2026", title: "INSTITUTIONAL_LIQUIDITY_BRIDGE", desc: "Establishing private dark-pool routing for nine-figure order execution with zero market impact.", side: "right", icon: MessageSquare },
                            { step: "PHASE_03", date: "Q3_2026", title: "SOVEREIGN_MOBILE_STACK", desc: "Releasing the first mobile-native TEE wallet secured by biometrically-derived cryptographic shards.", side: "left", icon: Layers },
                            { step: "PHASE_04", date: "Q4_2026", title: "GOVERNANCE_AUTONOMY", desc: "Transitioning to a fully autonomous, immutable protocol controlled by shard-vote consensus.", side: "right", icon: Globe }
                        ].map((item, i) => (
                            <div key={i} className={`flex flex-col md:flex-row items-center justify-between gap-12 ${item.side === 'right' ? 'md:flex-row-reverse' : ''}`}>
                                <div className="md:w-[45%] bg-white/[0.01] border border-white/5 p-4 xs:p-6 md:p-10 relative group hover:bg-white/[0.03] transition-all w-full">
                                    <div className="absolute top-0 left-0 w-16 md:w-20 h-1 bg-auron-primary mb-4" />
                                    <div className="flex items-center justify-between mb-8">
                                        <span className="text-[9px] md:text-[10px] font-black text-auron-primary uppercase tracking-widest">{item.step} // {item.date}</span>
                                        <item.icon className="w-5 h-5 md:w-6 md:h-6 text-white opacity-20 group-hover:text-auron-primary group-hover:opacity-100 transition-all" />
                                    </div>
                                    <h4 className="text-xl md:text-2xl font-black text-white uppercase tracking-widest mb-6">{item.title}</h4>
                                    <p className="text-xs md:text-sm text-auron-text-muted leading-relaxed font-black uppercase tracking-widest">{item.desc}</p>
                                </div>
                                <div className="hidden md:flex w-12 h-12 bg-auron-bg-secondary border-2 border-auron-primary items-center justify-center rounded-sm z-20">
                                    <div className="w-3 h-3 bg-auron-primary animate-pulse" />
                                </div>
                                <div className="md:w-[45%] hidden md:block" />
                            </div>
                        ))}
                    </div>
                </div>

                {/* OPEN SOURCE MANIFESTO */}
                <div className="mb-40 reveal-block bg-auron-bg-secondary border border-white/10 p-8 md:p-24 relative overflow-hidden">
                    <Github className="absolute top-10 right-10 w-48 h-48 text-white opacity-5" />
                    <div className="relative z-10 max-w-3xl">
                        <h3 className="text-2xl md:text-4xl font-black text-white uppercase tracking-tighter mb-10 italic">OPEN_SYSTEM_MANIFESTO</h3>
                        <p className="text-lg md:text-xl text-auron-text-secondary leading-relaxed font-medium mb-12 italic border-l-4 border-auron-primary pl-6 md:pl-8">
                            Auron is Built in Public. We believe that security through obscurity is a lie. Every line of our routing logic
                            and MPC coordinate system is open for inspection, verification, and audit.
                        </p>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-16">
                            <div className="space-y-4">
                                <h4 className="text-[12px] font-black text-white uppercase tracking-widest flex items-center space-x-3">
                                    <Activity className="w-4 h-4 text-auron-success" />
                                    <span>REAL_TIME_AUDIT_STREAM</span>
                                </h4>
                                <p className="text-[11px] text-auron-text-muted font-black uppercase leading-relaxed tracking-wider">
                                    Our build system automatically generates zero-knowledge proofs (ZKPs) for every production release, proving the source code matches the deployed byte-code.
                                </p>
                            </div>
                            <div className="space-y-4">
                                <h4 className="text-[12px] font-black text-white uppercase tracking-widest flex items-center space-x-3">
                                    <Fingerprint className="w-4 h-4 text-auron-primary" />
                                    <span>VERIFIABLE_REPRODUCIBILITY</span>
                                </h4>
                                <p className="text-[11px] text-auron-text-muted font-black uppercase leading-relaxed tracking-wider">
                                    Developers can reproduce our binary outputs bit-for-bit to ensure no backdoors were injected during compilation.
                                </p>
                            </div>
                        </div>
                        <div className="flex flex-col sm:flex-row gap-6">
                            <button className="bg-white text-black px-12 py-5 text-[11px] font-black uppercase tracking-[0.3em] flex items-center space-x-3 hover:bg-auron-primary hover:text-white transition-all">
                                <Github className="w-4 h-4" />
                                <span>INSPECT_GITHUB_REPOS</span>
                            </button>
                            <button className="border border-white/10 text-white px-12 py-5 text-[11px] font-black uppercase tracking-[0.3em] hover:bg-white/5 transition-all">
                                READ_AUDIT_ARCHIVE
                            </button>
                        </div>
                    </div>
                </div>

                {/* Final Communication Footer */}
                <div className="reveal-block text-center max-w-3xl mx-auto space-y-12">
                    <Fingerprint className="w-16 h-16 text-auron-primary mx-auto mb-8 opacity-20" />
                    <h3 className="text-3xl md:text-4xl font-black text-white uppercase tracking-tighter leading-none italic">
                        "If you don't own your keys, <br />
                        <span className="text-auron-primary">you don't own your future."</span>
                    </h3>
                    <p className="text-lg text-auron-text-muted font-black uppercase tracking-[0.2em] leading-relaxed">
                        Auron is more than code. It is a shared infrastructure for the sovereign individual.
                        Join the 24,801 nodes currently verifying the truth of on-chain capital.
                    </p>
                    <div className="pt-12 flex justify-center space-x-12">
                        <button className="text-[10px] font-black text-auron-text-muted hover:text-auron-primary uppercase tracking-[0.4em] flex items-center space-x-3 group">
                            <Twitter className="w-4 h-4 group-hover:rotate-12 transition-transform" />
                            <span>TWITTER_X</span>
                        </button>
                        <button className="text-[10px] font-black text-auron-text-muted hover:text-auron-primary uppercase tracking-[0.4em] flex items-center space-x-3 group">
                            <MessageSquare className="w-4 h-4 group-hover:scale-110 transition-transform" />
                            <span>COMMUNITY_SIGNAL</span>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default About;
