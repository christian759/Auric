import { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import KineticText from './KineticText';
import { tokens } from './mockData';
import { ArrowDown, RefreshCcw, Info, CheckCircle2, ChevronDown, ShieldCheck, History, Target, ArrowRight, BarChart, Box, Compass, Layers, Globe } from 'lucide-react';

// Import local assets
import depthImg from './assets/depth.png';

const Exchange = () => {
    const [fromToken, setFromToken] = useState(tokens[0]);
    const [toToken, setToToken] = useState(tokens[1]);
    const [fromAmount, setFromAmount] = useState('');
    const [toAmount, setToAmount] = useState('');
    const [showConfirmation, setShowConfirmation] = useState(false);
    const [processingStage, setProcessingStage] = useState('initial');

    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from(".exchange-title", { duration: 1.2, x: -50, opacity: 0, ease: "power4.out" });
            gsap.from(".swap-pad", { duration: 1, scaleX: 0.9, opacity: 0, ease: "power3.out", delay: 0.2 });

            const bars = gsap.utils.toArray<HTMLElement>(".chart-bar");
            bars.forEach((bar, i) => {
                gsap.to(bar, {
                    scaleY: () => 0.5 + Math.random(),
                    duration: 0.8 + Math.random(),
                    repeat: -1,
                    yoyo: true,
                    ease: "sine.inOut",
                    delay: (i as number) * 0.05
                });
            });
        }, containerRef);
        return () => ctx.revert();
    }, []);

    useEffect(() => {
        if (fromAmount) {
            const val = parseFloat(fromAmount) * (fromToken.symbol === 'ETH' ? 12.5 : 0.08);
            setToAmount(val.toFixed(4));
        } else {
            setToAmount('');
        }
    }, [fromAmount, fromToken]);

    const handleSwap = () => {
        setShowConfirmation(true);
        setProcessingStage('confirming');
    };

    const confirmSwap = () => {
        setProcessingStage('processing');
        gsap.to(".processing-ring", { rotate: 360, duration: 1, repeat: -1, ease: "none" });
        setTimeout(() => {
            setProcessingStage('success');
        }, 2500);
    };

    return (
        <div ref={containerRef} className="bg-auron-bg pt-24 md:pt-32 pb-24 md:pb-40 selection:bg-auron-primary/30">
            <div className="content-wrapper">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-start mb-40">
                    {/* Left Side: Market Intel */}
                    <div className="exchange-title space-y-12">
                        <div>
                            <div className="text-[10px] font-mono text-auron-secondary font-black uppercase tracking-[0.5em] mb-6 flex items-center space-x-3">
                                <Target className="w-5 h-5" />
                                <span>MARKET_ROUTING_GATEWAY_V4.1</span>
                            </div>
                            <h2 className="text-2xl xs:text-3xl sm:text-5xl md:text-7xl font-black text-white leading-[0.85] tracking-tighter uppercase mb-8 xs:mb-10 italic">
                                <KineticText type="chars">LIQUIDITY</KineticText><br />
                                <KineticText type="chars" delay={0.2} className="text-auron-secondary">INTERFACE.</KineticText>
                            </h2>
                            <p className="text-lg text-auron-text-secondary leading-relaxed font-medium border-l-2 border-auron-secondary/30 pl-4 md:pl-8 italic mb-10">
                                "Access curated, institutional-grade liquidity from over 42 decentralized pools.
                                Our routing system computes 1,024 potential paths per second to ensure zero-slippage execution."
                            </p>

                            <div className="flex items-center space-x-4">
                                <span className="bg-auron-secondary/10 text-auron-secondary text-[10px] font-black border border-auron-secondary/20 px-3 py-1">OPTIMAL_PATH_FOUND</span>
                                <span className="text-[10px] font-mono text-auron-text-muted">GRID_REF: 001_ALPHA // SIG: 0x92...F2</span>
                            </div>
                        </div>

                        {/* Live Market Condition Block */}
                        <div className="grid grid-cols-2 gap-4">
                            <div className="bg-white/[0.02] border border-white/5 p-4 xs:p-8 space-y-4 xs:space-y-6">
                                <div className="flex items-center space-x-3 text-auron-success">
                                    <BarChart className="w-5 h-5" />
                                    <span className="text-[10px] font-black uppercase tracking-widest">ORDER_BOOK_DEPTH</span>
                                </div>
                                <div>
                                    <p className="text-2xl xs:text-4xl font-black text-white font-mono leading-none mb-2">$42.8M</p>
                                    <p className="text-[8px] xs:text-[9px] text-auron-text-muted font-black uppercase tracking-widest">INSTANT_LIQUIDITY_VAL</p>
                                </div>
                                <div className="h-1 bg-white/5 w-full"><div className="bg-auron-success h-full w-[80%]" /></div>
                            </div>
                            <div className="bg-white/[0.02] border border-white/5 p-4 xs:p-8 space-y-4 xs:space-y-6">
                                <div className="flex items-center space-x-3 text-auron-primary">
                                    <Box className="w-5 h-5" />
                                    <span className="text-[10px] font-black uppercase tracking-widest">BLOCK_FINALITY</span>
                                </div>
                                <div>
                                    <p className="text-2xl xs:text-4xl font-black text-white font-mono leading-none mb-2">1.2S</p>
                                    <p className="text-[8px] xs:text-[9px] text-auron-text-muted font-black uppercase tracking-widest">PROJECTED_SETTLE_TIME</p>
                                </div>
                                <div className="h-1 bg-white/5 w-full"><div className="bg-auron-primary h-full w-[40%]" /></div>
                            </div>
                        </div>

                        {/* Market Depth Visualization */}
                        <div className="relative group grayscale hover:grayscale-0 transition-all duration-700">
                            <div className="absolute inset-0 bg-auron-secondary/5 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity" />
                            <img
                                src={depthImg}
                                alt="Market Depth"
                                className="w-full h-auto border border-white/10 rounded-[2px] shadow-2xl"
                            />
                            <div className="absolute top-4 right-4 bg-auron-bg/90 backdrop-blur-md px-4 py-1 border border-white/10">
                                <span className="text-[10px] font-black text-white uppercase tracking-widest font-mono italic">DATA_SET: FIG_04.X</span>
                            </div>
                        </div>
                    </div>

                    {/* Right Side: Execution Pad */}
                    <div className="swap-pad md:sticky md:top-32">
                        <div className="card w-full max-w-lg shadow-2xl border-white/10 p-4 xs:p-6 md:p-10 bg-auron-bg-secondary relative">
                            <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-auron-primary to-transparent opacity-50" />

                            <div className="flex items-center justify-between mb-10">
                                <h3 className="text-2xl font-black uppercase tracking-widest">MATCH_ENGINE</h3>
                                <div className="flex space-x-3">
                                    <button className="p-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-sm transition-all"><History className="w-5 h-5 text-white" /></button>
                                    <button className="p-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-sm transition-all"><RefreshCcw className="w-5 h-5 text-white" /></button>
                                </div>
                            </div>

                            <div className="space-y-3">
                                {/* Input Box */}
                                <div className="bg-auron-bg p-8 border border-white/10 hover:border-auron-primary/30 transition-all group">
                                    <div className="flex justify-between items-center mb-6">
                                        <span className="text-[10px] font-black text-auron-text-muted uppercase tracking-[0.4em]">SOURCE_ASSET</span>
                                        <div className="flex items-center space-x-3">
                                            <span className="text-[9px] font-black text-auron-text-muted">BAL: {fromToken.balance}</span>
                                            <button className="text-[9px] font-black text-auron-primary hover:text-white transition-colors uppercase">MAX</button>
                                        </div>
                                    </div>
                                    <div className="flex items-baseline space-x-4">
                                        <input
                                            type="number"
                                            placeholder="0.00"
                                            value={fromAmount}
                                            onChange={(e) => setFromAmount(e.target.value)}
                                            className="bg-transparent text-2xl xs:text-3xl sm:text-4xl md:text-5xl font-black text-white w-full outline-none placeholder-white/5 font-mono"
                                        />
                                        <button className="flex items-center space-x-3 bg-white/5 border border-white/10 px-4 py-2 hover:bg-white/10 transition-all">
                                            <img src={fromToken.icon} alt={fromToken.symbol} className="w-7 h-7 grayscale" />
                                            <span className="font-black text-xl text-white font-mono">{fromToken.symbol}</span>
                                            <ChevronDown className="w-4 h-4 text-auron-text-muted" />
                                        </button>
                                    </div>
                                </div>

                                {/* Invert Button */}
                                <div className="flex justify-center -my-8 relative z-10">
                                    <button
                                        onClick={() => {
                                            const temp = fromToken;
                                            setFromToken(toToken);
                                            setToToken(temp);
                                        }}
                                        className="bg-auron-bg p-4 border border-white/10 text-white hover:text-auron-primary hover:rotate-180 transition-all duration-700 shadow-2xl rounded-full"
                                    >
                                        <ArrowDown className="w-6 h-6" />
                                    </button>
                                </div>

                                {/* Target Box */}
                                <div className="bg-auron-bg p-8 border border-white/10 hover:border-auron-secondary/30 transition-all group">
                                    <div className="flex justify-between items-center mb-6">
                                        <span className="text-[10px] font-black text-auron-text-muted uppercase tracking-[0.4em]">TARGET_OUTCOME</span>
                                        <span className="text-[10px] font-mono text-auron-text-muted uppercase italic opacity-40">EST_VAL</span>
                                    </div>
                                    <div className="flex items-baseline space-x-4">
                                        <input
                                            type="text"
                                            readOnly
                                            placeholder="0.00"
                                            value={toAmount}
                                            className="bg-transparent text-2xl xs:text-3xl sm:text-4xl md:text-5xl font-black text-white w-full outline-none placeholder-white/5 font-mono"
                                        />
                                        <button className="flex items-center space-x-3 bg-white/5 border border-white/10 px-4 py-2 hover:bg-white/10 transition-all">
                                            <img src={toToken.icon} alt={toToken.symbol} className="w-7 h-7 grayscale" />
                                            <span className="font-black text-xl text-white font-mono">{toToken.symbol}</span>
                                            <ChevronDown className="w-4 h-4 text-auron-text-muted" />
                                        </button>
                                    </div>
                                </div>
                            </div>

                            <div className="py-10 space-y-4">
                                <div className="flex items-center justify-between text-[11px] font-black font-mono border-b border-white/5 pb-4">
                                    <span className="text-auron-text-muted uppercase tracking-widest flex items-center">NETWORK_FEE <Info className="w-3.5 h-3.5 ml-2 opacity-30" /></span>
                                    <span className="text-white">$12.42 // 0.004 ETH</span>
                                </div>
                                <div className="flex items-center justify-between text-[11px] font-black font-mono border-b border-white/5 pb-4">
                                    <span className="text-auron-text-muted uppercase tracking-widest">GUARANTEED_OUT</span>
                                    <span className="text-white">{(+toAmount * 0.99).toFixed(4)} {toToken.symbol}</span>
                                </div>
                            </div>

                            <button
                                disabled={!fromAmount || processingStage === 'processing'}
                                onClick={handleSwap}
                                className="w-full bg-auron-primary text-white py-6 text-[11px] font-black uppercase tracking-[0.4em] transition-all hover:bg-auron-primary-dark shadow-2xl shadow-auron-primary/20"
                            >
                                <div className="relative z-10 flex items-center justify-center space-x-4">
                                    <span>INITIATE_SWAP_ROUTINE</span>
                                    <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-2" />
                                </div>
                            </button>
                        </div>
                    </div>
                </div>

                {/* PROTOCOL AGGREGATION & CROSS-CHAIN */}
                <div className="mb-40 reveal-block">
                    <div className="flex items-center justify-between border-b border-white/10 pb-12 mb-20">
                        <div>
                            <h3 className="text-4xl font-black text-white uppercase tracking-tighter italic">GRID_AGGREGATION.</h3>
                            <p className="text-sm text-auron-text-muted uppercase font-black tracking-[0.3em] mt-2">Connecting 200+ Liquidity Nodes Across 8 Chains.</p>
                        </div>
                        <Globe className="w-12 h-12 text-auron-primary opacity-20" />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            { title: "BRIDGE_SYNTHESIS", icon: Compass, desc: "Auron abstracts cross-chain complexity. Swap assets between L1 and L2 with a single cryptographic signature.", chains: ["ETH", "SOL", "ARB", "OPT"] },
                            { title: "SLIPPAGE_DEFLECTION", icon: ShieldCheck, desc: "Dynamic intent-based routing prevents predatory block buildings from extracting value from your trades.", chains: ["MEV_P", "LVR_S", "T_GUARD"] },
                            { title: "MULTI_POOLS_INDEX", icon: Layers, desc: "We pull depth from Uniswap, Curve, Balancer, and private enclaves to give you the exact mid-market rate.", chains: ["UNI_V3", "CURVE_V2", "BAL_V2"] }
                        ].map((card, i) => (
                            <div key={i} className="bg-white/[0.01] border border-white/5 p-10 hover:bg-white/[0.03] transition-all group">
                                <div className="p-4 bg-auron-bg border border-white/10 w-fit mb-8 group-hover:border-auron-primary/50 transition-all">
                                    <card.icon className="w-8 h-8 text-white opacity-40 group-hover:text-auron-primary transition-colors" />
                                </div>
                                <h4 className="text-2xl font-black text-white uppercase tracking-widest mb-6">{card.title}</h4>
                                <p className="text-sm text-auron-text-muted leading-relaxed font-black uppercase tracking-widest mb-10">{card.desc}</p>
                                <div className="flex flex-wrap gap-2">
                                    {card.chains.map(c => (
                                        <span key={c} className="text-[10px] font-mono text-white/40 border border-white/10 px-2 py-0.5">{c}</span>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* YIELD_BOOST INTEGRATION */}
                <div className="reveal-block bg-auron-secondary/5 border border-auron-secondary/20 p-8 md:p-20 flex flex-col lg:flex-row items-center gap-12 md:gap-16">
                    <div className="flex-1 space-y-10">
                        <div>
                            <span className="text-[10px] font-black text-auron-secondary uppercase tracking-[0.5em] mb-4 block">MODULE_09 // YIELD_INDEX</span>
                            <h3 className="text-3xl md:text-5xl font-black text-white tracking-tighter uppercase leading-none mb-6">AUTOMATED_YIELD <br /> <span className="text-auron-secondary">HARVESTING.</span></h3>
                            <p className="text-lg text-auron-text-muted font-black uppercase tracking-widest leading-relaxed">
                                Enable 'Auto-Harvest' to have your swapped assets immediately allocated
                                to high-efficiency yield enclaves, earning up to 12% APR while you sleep.
                            </p>
                        </div>
                        <div className="flex gap-12">
                            <div>
                                <span className="text-3xl md:text-4xl font-black text-auron-secondary font-mono">+4.28%</span>
                            </div>
                            <div>
                                <span className="text-[10px] font-black text-white uppercase mb-2 block">HARVEST_INTERVAL</span>
                                <span className="text-3xl md:text-4xl font-black text-white font-mono">128B</span>
                            </div>
                        </div>
                    </div>
                    <div className="w-full lg:w-1/3">
                        <button className="w-full py-8 bg-auron-secondary text-white text-[12px] font-black uppercase tracking-[0.5em] shadow-2xl shadow-auron-secondary/30 hover:scale-105 transition-all">ENABLE_AUTO_HARVEST</button>
                        <p className="text-center mt-6 text-[10px] text-auron-text-muted uppercase font-black tracking-widest italic opacity-40">"ZERO_CUSTODY_YIELD_LOCK_ENABLED"</p>
                    </div>
                </div>
            </div>

            {/* Confirmation Modal */}
            {showConfirmation && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
                    <div className="absolute inset-0 bg-auron-bg/98 backdrop-blur-3xl" onClick={() => processingStage !== 'processing' && setShowConfirmation(false)} />
                    <div className="card relative w-full max-w-xl border-white/10 p-12 bg-auron-bg">
                        {processingStage === 'confirming' && (
                            <div className="space-y-12">
                                <h3 className="text-4xl font-black text-center uppercase tracking-tighter italic">REVIEW_MANIFEST</h3>
                                <div className="space-y-4">
                                    <div className="p-8 bg-white/[0.02] border border-white/10 flex justify-between items-center text-center">
                                        <div className="text-left">
                                            <span className="text-[10px] uppercase font-black text-auron-text-muted tracking-[0.3em] block mb-2">SOURCE</span>
                                            <span className="text-3xl font-black text-white font-mono">{fromAmount} {fromToken.symbol}</span>
                                        </div>
                                        <img src={fromToken.icon} alt={fromToken.symbol} className="w-10 h-10 grayscale" />
                                    </div>
                                    <div className="flex justify-center"><ArrowDown className="text-auron-primary w-10 h-10" /></div>
                                    <div className="p-8 bg-white/[0.02] border border-white/10 flex justify-between items-center text-center">
                                        <div className="text-left">
                                            <span className="text-[10px] uppercase font-black text-auron-text-muted tracking-[0.3em] block mb-2">TARGET</span>
                                            <span className="text-3xl font-black text-white font-mono">{toAmount} {toToken.symbol}</span>
                                        </div>
                                        <img src={toToken.icon} alt={toToken.symbol} className="w-10 h-10 grayscale" />
                                    </div>
                                </div>
                                <div className="flex gap-4">
                                    <button onClick={() => setShowConfirmation(false)} className="flex-1 font-black uppercase tracking-[0.2em] py-6 border border-white/10 hover:bg-white/5 transition-all text-[10px]">ABORT_MANIFEST</button>
                                    <button onClick={confirmSwap} className="flex-1 bg-auron-primary text-white py-6 text-[10px] font-black uppercase tracking-[0.2em] shadow-xl shadow-auron-primary/20">COMMIT_SIGNATURE</button>
                                </div>
                            </div>
                        )}
                        {processingStage === 'processing' && (
                            <div className="py-24 flex flex-col items-center">
                                <div className="processing-ring w-24 h-24 border-2 border-white/10 border-t-auron-primary mb-12" />
                                <h3 className="text-2xl font-black text-white uppercase tracking-[0.4em] animate-pulse italic">GENERATING_ZKP_PROOFS</h3>
                                <p className="text-[10px] text-auron-text-muted mt-6 font-mono uppercase">BROADCASTING_TO_4_NODES...</p>
                            </div>
                        )}
                        {processingStage === 'success' && (
                            <div className="py-12 flex flex-col items-center text-center">
                                <div className="w-20 h-20 bg-auron-success/10 border border-auron-success/30 flex items-center justify-center mb-10">
                                    <CheckCircle2 className="w-10 h-10 text-auron-success" />
                                </div>
                                <h3 className="text-4xl font-black text-white uppercase tracking-tighter mb-4 italic">MANIFEST_COMMITTED</h3>
                                <p className="text-base text-auron-text-secondary font-medium mb-12 leading-relaxed font-mono uppercase bg-white/5 p-8 border border-white/5 text-sm italic">
                                    "Cryptographic swap verified on block 182419X. Assets settled into hardware isolation. Proof of execution broadcasted."
                                </p>
                                <button onClick={() => setShowConfirmation(false)} className="w-full bg-white/10 text-white py-5 text-[10px] font-black uppercase tracking-widest border border-white/10 hover:bg-white/20 transition-all">CLOSE_HUD_ROUTINE</button>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};

export default Exchange;
