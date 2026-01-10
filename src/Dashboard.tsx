import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import KineticText from './KineticText';
import { tokens, transactions, walletInfo } from './mockData';
import { RefreshCcw, PieChart, ShieldCheck, Terminal, BarChart3, Activity, Cpu, Zap, Box, Share2, Vote, TrendingUp, Layout } from 'lucide-react';

const Dashboard = () => {
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from(".dash-title", { duration: 1.2, x: -30, opacity: 0, ease: "power4.out" });
            gsap.utils.toArray<HTMLElement>(".metric-card").forEach(card => {
                gsap.from(card, {
                    duration: 1,
                    y: 40,
                    opacity: 0,
                    stagger: 0.1,
                    ease: "power3.out"
                });
            });
        }, containerRef);
        return () => ctx.revert();
    }, []);

    return (
        <div ref={containerRef} className="bg-auron-bg-secondary/10 pt-32 pb-40 selection:bg-auron-primary/30">
            <div className="content-wrapper">
                {/* Header Section */}
                <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end mb-20 gap-8">
                    <div className="dash-title">
                        <div className="text-[10px] font-mono text-auron-primary font-black uppercase tracking-[0.5em] mb-4 flex items-center space-x-2">
                            <Terminal className="w-4 h-4" />
                            <span>AURON_CONTROL_MODULE_V4.02</span>
                        </div>
                        <h2 className="text-[clamp(1.5rem,7vw,5rem)] font-black text-white tracking-tighter uppercase leading-[0.85] italic">
                            <KineticText type="chars">CENTRAL</KineticText><br />
                            <KineticText type="chars" delay={0.2} className="text-auron-primary">TELEMETRY.</KineticText>
                        </h2>
                    </div>

                    <div className="flex flex-col items-end gap-3 font-mono text-right">
                        <div className="flex items-center space-x-4 xs:space-x-6 p-3 xs:p-4 bg-white/5 border border-white/10 rounded-[2px] w-full xs:w-auto">
                            <div className="flex flex-col">
                                <span className="text-[8px] xs:text-[9px] text-auron-text-muted uppercase tracking-widest font-black">GRID_STATUS</span>
                                <span className="text-auron-success text-[10px] xs:text-xs font-black">STABLE_001</span>
                            </div>
                            <div className="flex flex-col">
                                <span className="text-[8px] xs:text-[9px] text-auron-text-muted uppercase tracking-widest font-black">NETWORK_LATENCY</span>
                                <span className="text-white text-[10px] xs:text-xs font-black truncate max-w-[50px] xs:max-w-none">18.42_MS</span>
                            </div>
                        </div>
                        <button className="flex items-center space-x-3 text-[10px] font-black text-white hover:text-auron-primary transition-colors uppercase tracking-[0.4em] px-4 py-2 border border-white/10 hover:border-auron-primary/30">
                            <RefreshCcw className="w-3.5 h-3.5" />
                            <span>FORCE_RESCAN_LEDGER</span>
                        </button>
                    </div>
                </div>

                {/* Primary Metrics Grid */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 xs:gap-6 mb-12">
                    <div className="metric-card md:col-span-2 card p-4 xs:p-6 sm:p-10 bg-auron-bg border-white/10 relative overflow-hidden group">
                        <div className="absolute top-0 right-0 p-4 opacity-5">
                            <BarChart3 className="w-48 h-48" />
                        </div>
                        <p className="text-[10px] font-black text-auron-text-muted uppercase tracking-[0.5em] mb-4">TOTAL_LIQUID_VALUE</p>
                        <div className="flex items-baseline space-x-2 xs:space-x-3 mb-6 xs:mb-8">
                            <span className="text-[clamp(2rem,10vw,5rem)] font-black text-white font-mono leading-none tracking-tighter">
                                {walletInfo.totalBalanceUsd}
                            </span>
                            <span className="text-base xs:text-lg md:text-xl font-black text-auron-primary">USD</span>
                        </div>
                        <div className="flex items-center space-x-8 border-t border-white/5 pt-8">
                            <div className="flex flex-col">
                                <span className="text-[9px] font-black text-auron-text-muted uppercase mb-1">24H_CHANGE</span>
                                <span className="text-auron-success font-black text-lg font-mono">+$842.12</span>
                            </div>
                            <div className="flex flex-col">
                                <span className="text-[9px] font-black text-auron-text-muted uppercase mb-1">AVG_PRICE_DELTA</span>
                                <span className="text-white font-black text-lg font-mono">$0.42</span>
                            </div>
                        </div>
                    </div>

                    <div className="metric-card card p-4 xs:p-6 sm:p-10 bg-auron-bg border-white/10 flex flex-col justify-between">
                        <div className="flex justify-between items-start">
                            <p className="text-[10px] font-black text-auron-text-muted uppercase tracking-[0.5em]">VAULT_INTEGRITY</p>
                            <ShieldCheck className="w-5 h-5 text-auron-success" />
                        </div>
                        <div className="my-6 xs:my-8">
                            <span className="text-[clamp(1.5rem,8vw,4rem)] font-black text-white font-mono">98</span>
                            <span className="text-base xs:text-lg font-black text-auron-text-muted">/100</span>
                        </div>
                        <div className="w-full bg-white/5 h-1 rounded-full overflow-hidden">
                            <div className="bg-auron-success h-full w-[98%]" />
                        </div>
                    </div>

                    <div className="metric-card card p-4 xs:p-6 sm:p-10 bg-auron-bg border-white/10 flex flex-col justify-between">
                        <div className="flex justify-between items-start">
                            <p className="text-[10px] font-black text-auron-text-muted uppercase tracking-[0.5em]">NODES_LOCAL</p>
                            <Cpu className="w-5 h-5 text-auron-primary" />
                        </div>
                        <div className="my-6 xs:my-8">
                            <span className="text-[clamp(1.5rem,8vw,4rem)] font-black text-white font-mono">12</span>
                            <span className="text-base xs:text-lg font-black text-auron-text-muted">SIG</span>
                        </div>
                        <p className="text-[10px] text-auron-text-muted italic font-mono uppercase tracking-widest text-right">SYNC_CURRENT</p>
                    </div>
                </div>

                {/* STAKING & YIELD OPTIMIZATION */}
                <div className="mb-24 reveal-block border-t border-white/5 pt-20">
                    <div className="flex flex-col lg:flex-row gap-12">
                        <div className="lg:w-1/3 space-y-8">
                            <div>
                                <div className="flex items-center space-x-3 text-auron-secondary mb-4">
                                    <Zap className="w-5 h-5" />
                                    <span className="text-[10px] font-black uppercase tracking-[0.4em]">YIELD_ENGINE</span>
                                </div>
                                <h3 className="text-3xl font-black text-white uppercase tracking-tighter mb-4 italic">CAPITAL_EFFICIENCY.</h3>
                                <p className="text-sm text-auron-text-muted font-black uppercase tracking-widest leading-relaxed">
                                    Auron dynamically allocates stagnant vault capital to the highest-depth yield
                                    providers, auto-compounding gains every 128 blocks while maintaining zero-custody.
                                </p>
                            </div>
                            <div className="bg-white/[0.02] border border-white/5 p-8 flex flex-col justify-center items-center text-center">
                                <TrendingUp className="w-10 h-10 text-auron-success mb-6 opacity-40" />
                                <span className="text-[9px] font-black text-auron-text-muted uppercase tracking-widest mb-1">PROJECTED_ANNUAL_YIELD</span>
                                <span className="text-5xl font-black text-white font-mono">14.22%</span>
                                <span className="text-[10px] font-black text-auron-success uppercase tracking-widest mt-2">REAL_TIME_ORACLE_VAR</span>
                            </div>
                        </div>
                        <div className="flex-1 space-y-4">
                            {[
                                { label: 'AURON_NATIVE_STAKING', value: '8.42%', status: 'STABLE', icon: Box },
                                { label: 'CURVE_LIQUIDITY_MESH', value: '11.12%', status: 'HIGH_DEPTH', icon: Share2 },
                                { label: 'BALANCER_INDEX_VAULT', value: '6.20%', status: 'LOW_RISK', icon: Layout }
                            ].map((pool, i) => (
                                <div key={i} className="bg-auron-bg-secondary border border-white/5 p-4 xs:p-8 flex items-center justify-between group hover:bg-white/[0.03] transition-all">
                                    <div className="flex items-center space-x-6">
                                        <div className="p-3 bg-white/5 border border-white/10 group-hover:border-auron-primary/30 transition-all">
                                            <pool.icon className="w-6 h-6 text-white opacity-40 group-hover:text-auron-primary transition-colors" />
                                        </div>
                                        <div>
                                            <h4 className="text-lg font-black text-white uppercase tracking-tight">{pool.label}</h4>
                                            <span className="text-[9px] font-black text-auron-text-muted uppercase tracking-[0.3em]">{pool.status}</span>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <span className="text-xl xs:text-3xl font-black text-white font-mono">{pool.value}</span>
                                        <p className="text-[8px] xs:text-[9px] font-black text-auron-primary uppercase tracking-widest mt-1">APY_EST_NET</p>
                                    </div>
                                </div>
                            ))}
                            <button className="w-full py-5 bg-white/5 border border-white/10 text-[10px] font-black uppercase tracking-widest text-white hover:bg-auron-primary transition-all">REBALANCE_VAULT_ALLOCATION</button>
                        </div>
                    </div>
                </div>

                {/* GOVERNANCE & COUNCIL */}
                <div className="mb-24 reveal-block border-y border-white/5 py-12 md:py-24 bg-white/[0.01]">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
                        <div className="lg:col-span-2 space-y-10">
                            <div className="flex items-center justify-between border-b border-white/5 pb-8">
                                <div className="flex items-center space-x-3">
                                    <Vote className="w-6 h-6 text-auron-primary" />
                                    <h3 className="text-2xl font-black text-white uppercase tracking-tighter italic">PROTOCOL_GOVERNANCE</h3>
                                </div>
                                <span className="text-[10px] font-black text-auron-primary uppercase tracking-[0.4em]">ACTIVE_PROPOSALS: 02</span>
                            </div>
                            <div className="space-y-4">
                                {[
                                    { id: "AIP_042", title: "OPTIMIZE_MEV_BURN_RELAYER", votes: "84%", time: "12H REMAINING", color: "bg-auron-primary" },
                                    { id: "AIP_043", title: "EXPAND_HARDWARE_SIGNER_WHITELIST", votes: "22%", time: "3D REMAINING", color: "bg-auron-secondary" }
                                ].map((p, i) => (
                                    <div key={i} className="bg-auron-bg p-8 border border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
                                        <div className="space-y-2">
                                            <span className="text-[9px] font-black text-auron-text-muted tracking-widest font-mono">ID: {p.id}</span>
                                            <h4 className="text-lg font-black text-white uppercase tracking-tighter">{p.title}</h4>
                                        </div>
                                        <div className="flex items-center space-x-10">
                                            <div className="text-right w-32">
                                                <span className="text-xl font-black text-white font-mono">{p.votes}</span>
                                                <div className="w-full bg-white/5 h-[3px] mt-2"><div className={`${p.color} h-full`} style={{ width: p.votes }} /></div>
                                            </div>
                                            <div className="text-right whitespace-nowrap">
                                                <span className="text-[10px] font-black text-white uppercase tracking-widest block mb-1">{p.time}</span>
                                                <button className="text-[9px] font-black text-auron-primary uppercase tracking-[0.4em] border-b border-auron-primary/20 hover:border-auron-primary transition-all">CAST_SIGNATURE</button>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="space-y-8">
                            <h3 className="text-xl font-black text-white uppercase tracking-tighter">VOTING_ENTITY_STATS</h3>
                            <div className="p-8 border border-white/10 bg-auron-bg-secondary flex flex-col items-center text-center space-y-6">
                                <TrendingUp className="w-12 h-12 text-auron-primary opacity-20" />
                                <div>
                                    <span className="text-[9px] font-black text-auron-text-muted uppercase tracking-[0.4em] block mb-2">LOCAL_POWER_SHARE</span>
                                    <span className="text-4xl font-black text-white font-mono">0.042%</span>
                                </div>
                                <div className="grid grid-cols-2 gap-4 w-full pt-6 border-t border-white/5">
                                    <div className="text-center">
                                        <span className="text-[8px] font-black text-auron-text-muted uppercase tracking-widest block">DELEGATED</span>
                                        <span className="text-sm font-black text-white font-mono">0.00</span>
                                    </div>
                                    <div className="text-center border-l border-white/5">
                                        <span className="text-[8px] font-black text-auron-text-muted uppercase tracking-widest block">RANK</span>
                                        <span className="text-sm font-black text-white font-mono">#1,482</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
                    {/* Asset Inventory */}
                    <div className="lg:col-span-1 space-y-8">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="text-2xl font-black uppercase tracking-tighter">ASSET_INVENTORY</h3>
                            <PieChart className="w-5 h-5 text-auron-text-muted" />
                        </div>
                        <div className="space-y-3">
                            {tokens.map((token) => (
                                <div key={token.id} className="card p-6 flex items-center justify-between hover:bg-white/[0.05] transition-all cursor-crosshair group border-white/5 hover:border-auron-primary/30">
                                    <div className="flex items-center space-x-4">
                                        <div className="w-12 h-12 bg-auron-bg border border-white/10 p-2 grayscale group-hover:grayscale-0 transition-all flex items-center justify-center">
                                            <img src={token.icon} alt={token.name} className="w-full h-full object-contain" />
                                        </div>
                                        <div>
                                            <h4 className="font-black text-white text-lg leading-none mb-1">{token.symbol}</h4>
                                            <span className="text-[9px] font-black text-auron-text-muted uppercase tracking-widest">{token.name}</span>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <p className="font-black text-white text-lg font-mono">{token.balance}</p>
                                        <p className="text-[10px] font-bold text-auron-text-muted">${token.valueUsd}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Operational Logs */}
                    <div className="lg:col-span-2 space-y-8">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="text-2xl font-black uppercase tracking-tighter">OPERATIONAL_LOGS</h3>
                            <Activity className="w-5 h-5 text-auron-primary" />
                        </div>
                        <div className="card p-0 overflow-hidden border-white/5 bg-auron-bg rounded-[2px] shadow-2xl overflow-x-auto">
                            <div className="overflow-x-auto">
                                <table className="w-full text-left">
                                    <thead className="bg-white/[0.03] border-b border-white/10">
                                        <tr>
                                            <th className="px-6 py-5 text-[10px] font-black text-auron-text-muted uppercase tracking-[0.4em]">TIMESTAMP</th>
                                            <th className="px-6 py-5 text-[10px] font-black text-auron-text-muted uppercase tracking-[0.4em]">PROCESS</th>
                                            <th className="px-6 py-5 text-[10px] font-black text-auron-text-muted uppercase tracking-[0.4em]">OUTCOME</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-white/[0.05]">
                                        {transactions.map((tx) => (
                                            <tr key={tx.id} className="hover:bg-white/[0.02] transition-colors group">
                                                <td className="px-6 py-6 font-mono text-[10px] text-auron-text-muted group-hover:text-white">
                                                    {new Date().toISOString().split('T')[1].slice(0, 8)} // {tx.id.toString().slice(0, 4)}
                                                </td>
                                                <td className="px-6 py-6">
                                                    <div className="flex flex-col">
                                                        <span className="text-sm font-black text-white uppercase tracking-tight">{tx.type}</span>
                                                        <span className="text-[9px] text-auron-text-muted font-mono">{tx.hash.slice(0, 16)}...</span>
                                                    </div>
                                                </td>
                                                <td className="px-6 py-6">
                                                    <div className={`text-[10px] font-black uppercase tracking-widest flex items-center space-x-2 ${tx.status === 'Success' ? 'text-auron-success' : 'text-auron-warning'}`}>
                                                        <div className="w-1.5 h-1.5 rounded-full bg-current" />
                                                        <span>{tx.status}</span>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
