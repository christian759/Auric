import { useEffect, useRef } from 'react';
import { NavLink } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import KineticText from './KineticText';
import { Lock, Database, Terminal, Activity, Share2, Server, Search, ChevronRight } from 'lucide-react';

// Import local assets 
import schematic from './assets/schematic.png';
import vault from './assets/vault.png';

gsap.registerPlugin(ScrollTrigger);

const Home = () => {
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Hero Reveal
            gsap.from(".hero-content", { duration: 1.5, y: 50, opacity: 0, ease: "power4.out" });

            // Section Reveals
            gsap.utils.toArray<HTMLElement>(".reveal-section").forEach(section => {
                gsap.from(section, {
                    scrollTrigger: {
                        trigger: section,
                        start: "top 80%",
                        toggleActions: "play none none reverse"
                    },
                    y: 60,
                    opacity: 0,
                    duration: 1.2,
                    ease: "power3.out"
                });
            });

            // Parallax on images
            gsap.to(".parallax-img", {
                scrollTrigger: {
                    trigger: ".parallax-img",
                    start: "top bottom",
                    end: "bottom top",
                    scrub: true
                },
                y: -100,
                ease: "none"
            });
        }, containerRef);
        return () => ctx.revert();
    }, []);

    return (
        <div ref={containerRef} className="bg-auron-bg selection:bg-auron-primary/30">
            {/* HER0 / INTRO */}
            <section className="min-h-screen pt-24 md:pt-40 pb-16 md:pb-20 relative overflow-hidden flex flex-col justify-center">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(10,183,165,0.03),transparent_70%)]" />
                <div className="content-wrapper">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <div className="hero-content relative z-10">
                            <div className="flex items-center space-x-3 mb-8">
                                <div className="p-2 border border-auron-primary/30 bg-auron-primary/5">
                                    <Terminal className="w-4 h-4 text-auron-primary" />
                                </div>
                                <span className="text-[9px] md:text-[10px] font-black uppercase tracking-[0.4em] text-auron-primary">PROTOCOL_STATE: ACTIVE</span>
                            </div>

                            <h1 className="text-2xl xs:text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-black text-white leading-[0.9] tracking-tighter uppercase mb-6 md:mb-10">
                                <KineticText type="chars">SOVEREIGN</KineticText><br />
                                <span className="text-auron-primary italic">LIQUIDITY</span><br />
                                <KineticText type="chars" delay={0.4}>CONTROL.</KineticText>
                            </h1>

                            <p className="text-sm xs:text-base md:text-xl text-auron-text-secondary leading-relaxed font-medium max-w-xl mb-8 md:mb-12 italic border-l-2 border-auron-primary/30 pl-4 md:pl-8">
                                "The indestructible digital protocol for high-velocity capital.
                                No middleman. No custody. Just pure cryptographic intent."
                            </p>

                            <div className="flex flex-col sm:flex-row gap-3 md:gap-4">
                                <NavLink to="/exchange" className="bg-auron-primary text-white px-6 xs:px-10 py-4 xs:py-5 text-[10px] xs:text-[11px] font-black uppercase tracking-[0.3em] group flex items-center justify-center space-x-3 transition-all hover:bg-auron-primary-dark">
                                    <span>INITIALIZE_MANIFEST</span>
                                    <ChevronRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
                                </NavLink>
                                <NavLink to="/wallet" className="border border-white/10 text-white px-6 xs:px-10 py-4 xs:py-5 text-[10px] xs:text-[11px] font-black uppercase tracking-[0.3em] hover:bg-white/5 transition-all text-center">
                                    SYNC_SECURE_VAULT
                                </NavLink>
                            </div>
                        </div>

                        <div className="relative group perspective-1000">
                            <div className="absolute -inset-10 bg-auron-primary/10 blur-[120px] rounded-full opacity-50" />
                            <img
                                src={schematic}
                                alt="Technical Schematic"
                                className="w-full h-auto border border-white/10 rounded-[2px] shadow-2xl parallax-img grayscale hover:grayscale-0 transition-all duration-1000 rotate-y-6 group-hover:rotate-y-0"
                            />
                            <div className="absolute top-4 left-4 bg-auron-bg/80 backdrop-blur-md border border-white/10 px-4 py-1">
                                <span className="text-[9px] font-mono font-black text-white italic">FIG.01 // CORE_ROUTING_ARCHITECTURE</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* LIVE SYSTEM TELEMETRY */}
            <section className="py-12 md:py-20 border-y border-white/5 bg-white/[0.01]">
                <div className="content-wrapper">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                        {[
                            { label: 'TPS_THROUGHPUT', value: '14,281', unit: 'OPS/S' },
                            { label: 'BLOCK_LATENCY', value: '422', unit: 'MS' },
                            { label: 'NODES_SYNCHED', value: '24,801', unit: 'SIG' },
                            { label: 'TOTAL_VALUE_LOCKED', value: '$842M', unit: 'USD' }
                        ].map((stat) => (
                            <div key={stat.label} className="flex flex-col space-y-2">
                                <span className="text-[9px] font-black text-auron-primary uppercase tracking-[0.4em]">{stat.label}</span>
                                <div className="flex items-baseline space-x-2">
                                    <span className="text-2xl xs:text-3xl font-black text-white font-mono">{stat.value}</span>
                                    <span className="text-[9px] xs:text-[10px] text-auron-text-muted font-black uppercase">{stat.unit}</span>
                                </div>
                                <div className="h-[2px] bg-white/5 w-full relative">
                                    <div className="absolute inset-0 bg-auron-primary/40 animate-pulse" style={{ width: '60%' }} />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ARCHITECTURE LAYERS */}
            <section className="py-20 md:py-40 reveal-section">
                <div className="content-wrapper">
                    <div className="text-center mb-32 max-w-3xl mx-auto">
                        <h2 className="text-5xl font-black text-white uppercase tracking-tighter mb-8 italic">STRICT_HIERARCHY</h2>
                        <p className="text-lg text-auron-text-muted uppercase tracking-[0.2em] font-black">Building security through intentional complexity.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-24 items-center">
                        <div className="order-2 md:order-1 space-y-16">
                            {[
                                { layer: "LAYER_01", title: "HARDWARE_ENCLAVE", desc: "Execution occurs within logically isolated TEE environments. Keys never touch standard RAM.", icon: Server },
                                { layer: "LAYER_02", title: "MPC_AUTH_PROTO", desc: "Multi-Party Computation shards identity across 4 independent geographic nodes.", icon: Lock },
                                { layer: "LAYER_03", title: "GRID_ROUTING", desc: "Proprietary pathfinding logic extracts maximum capital efficiency from fragmented liquidity pools.", icon: Share2 }
                            ].map((item, i) => (
                                <div key={i} className="flex space-x-10 group cursor-default">
                                    <div className="shrink-0">
                                        <div className="w-12 h-12 xs:w-16 xs:h-16 border border-white/10 bg-white/[0.02] flex items-center justify-center group-hover:border-auron-primary/50 transition-all">
                                            <item.icon className="w-5 h-5 xs:w-7 xs:h-7 text-auron-text-muted group-hover:text-auron-primary transition-colors" />
                                        </div>
                                    </div>
                                    <div className="space-y-3">
                                        <span className="text-[10px] font-black text-auron-primary tracking-[0.5em]">{item.layer}</span>
                                        <h3 className="text-xl xs:text-2xl font-black text-white tracking-widest uppercase">{item.title}</h3>
                                        <p className="text-xs xs:text-sm text-auron-text-muted font-black uppercase leading-relaxed tracking-wider">{item.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <div className="order-1 md:order-2">
                            <img
                                src={vault}
                                alt="Vault Internal"
                                className="w-full h-auto border border-white/10 rounded-[2px] shadow-2xl grayscale hover:grayscale-0 transition-all duration-700"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* LIVE FEED / LOGS */}
            <section className="py-20 md:py-40 reveal-section border-t border-white/5">
                <div className="content-wrapper">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
                        <div className="lg:col-span-2 space-y-10">
                            <div className="flex items-center justify-between border-b border-white/5 pb-8">
                                <h3 className="text-3xl font-black text-white uppercase tracking-tighter italic">PROTOCOL_FEED</h3>
                                <Activity className="w-6 h-6 text-auron-primary" />
                            </div>
                            <div className="space-y-4 font-mono">
                                {[
                                    { time: "02:14:11", msg: "SIGNER_ROUTINE_INITIALIZED [NOD_04]", status: "OK" },
                                    { time: "02:14:15", msg: "LIQUIDITY_DEPTH_RESCANNED (42_POOLS)", status: "OK" },
                                    { time: "02:14:18", msg: "MPC_SHARD_QUORUM_REACHED [3/4]", status: "OK" },
                                    { time: "02:14:22", msg: "BLOCK_PROXIMITY_ALERT: NEW_BLOCK_REF", status: "WARN" },
                                    { time: "02:14:25", msg: "ROUTING_OPTIMIZATION_COMPLETE", status: "OK" }
                                ].map((log, i) => (
                                    <div key={i} className="flex justify-between items-center text-[11px] p-4 bg-white/[0.02] border border-white/5 hover:bg-white/[0.04] transition-all">
                                        <div className="flex space-x-6">
                                            <span className="text-auron-text-muted">[{log.time}]</span>
                                            <span className="text-white font-black uppercase tracking-widest">{log.msg}</span>
                                        </div>
                                        <span className={`font-black tracking-[0.2em] ${log.status === 'OK' ? 'text-auron-success' : 'text-auron-warning'}`}>[{log.status}]</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="space-y-10">
                            <h3 className="text-2xl font-black text-white uppercase tracking-tighter">TRUST_VERIFICATION</h3>
                            <div className="p-8 bg-auron-bg-secondary border border-white/10 relative">
                                <Search className="absolute bottom-4 right-4 w-12 h-12 text-white opacity-5" />
                                <Database className="w-8 h-8 text-auron-primary mb-6" />
                                <p className="text-sm text-auron-text-secondary leading-relaxed font-medium mb-8">
                                    Our smart contracts are formally verified and audited by 3 independent firms.
                                    View our full manifest of signed technical reports on-chain.
                                </p>
                                <button className="w-full py-4 border border-white/10 text-[10px] font-black uppercase tracking-widest hover:bg-white/5 transition-all">ACCESS_AUDIT_LOGS</button>
                            </div>
                            <div className="p-8 bg-auron-bg-secondary border border-white/10">
                                <Lock className="w-8 h-8 text-auron-secondary mb-6" />
                                <p className="text-sm text-auron-text-secondary leading-relaxed font-medium mb-8">
                                    The protocol logic is immutable by design. No owner keys, no upgrade proxies,
                                    no single point of capture.
                                </p>
                                <button className="w-full py-4 border border-white/10 text-[10px] font-black uppercase tracking-widest hover:bg-white/5 transition-all">VERIFY_IMMUTABILITY</button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* FINAL CALL TO ACTION */}
            <section className="py-32 md:py-60 reveal-section relative overflow-hidden text-center">
                <div className="absolute inset-0 bg-auron-primary/5 opacity-40" />
                <div className="content-wrapper relative z-10">
                    <h2 className="text-3xl sm:text-6xl md:text-8xl font-black text-white tracking-tighter uppercase leading-[0.8] mb-12 italic">
                        ENTER THE <br />
                        <span className="text-auron-primary">SOVEREIGN ERA.</span>
                    </h2>
                    <p className="text-xl text-auron-text-muted uppercase font-black tracking-[0.3em] mb-16 italic">
                         // PROTOCOL_SYNCHRONIZATION_PENDING //
                    </p>
                    <NavLink to="/exchange" className="inline-block bg-white text-black px-20 py-6 text-xs font-black uppercase tracking-[0.5em] transition-all hover:bg-auron-primary hover:text-white shadow-2xl shadow-white/10">
                        ESTABLISH_CONNECTION
                    </NavLink>
                </div>
            </section>
        </div>
    );
};

export default Home;
