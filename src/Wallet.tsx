import { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import KineticText from './KineticText';
import { walletInfo, transactions } from './mockData';
import { Shield, Copy, Check, LogOut, Key, Zap, ShieldAlert, Fingerprint, Activity, Lock, Database, Cpu, Smartphone, Globe, Box, Save, HelpCircle, AlertTriangle } from 'lucide-react';

interface WalletProps {
    isConnected: boolean;
    onConnect: () => void;
}

const Wallet = ({ isConnected, onConnect }: WalletProps) => {
    const [copied, setCopied] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from(".wallet-header", { duration: 1.2, x: -30, opacity: 0, ease: "power4.out" });
            gsap.from(".vault-card", { duration: 1, y: 30, opacity: 0, stagger: 0.2, ease: "power3.out" });
        }, containerRef);

        return () => ctx.revert();
    }, []);

    const copyAddress = () => {
        navigator.clipboard.writeText(walletInfo.address);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div ref={containerRef} className="bg-auron-bg pt-32 pb-48 selection:bg-auron-primary/30 min-h-screen">
            <div className="content-wrapper">
                {/* Header Subsystem */}
                <div className="wallet-header mb-20 relative z-10">
                    <div className="text-[10px] font-mono text-auron-primary font-black uppercase tracking-[0.5em] mb-4 flex items-center space-x-3">
                        <Fingerprint className="w-5 h-5" />
                        <span>AUTH_VAULT_GATEWAY_V4.02</span>
                    </div>
                    <h2 className="text-2xl xs:text-3xl sm:text-5xl md:text-7xl lg:text-8xl font-black text-white tracking-tighter uppercase leading-[0.85] mb-8 md:mb-12 italic">
                        <KineticText type="chars">SECURE</KineticText><br />
                        <KineticText type="chars" delay={0.2} className="text-auron-primary">ISOLATION.</KineticText>
                    </h2>
                    <div className="flex items-center space-x-6">
                        <div className="flex items-center space-x-2 bg-auron-primary/10 border border-auron-primary/20 px-3 py-1">
                            <Activity className="w-3 h-3 text-auron-primary" />
                            <span className="text-[9px] font-black uppercase tracking-widest text-auron-primary">VAULT_PULSE: ACTIVE_HEARTBEAT</span>
                        </div>
                        <span className="text-[10px] text-auron-text-muted font-mono uppercase tracking-[0.3em] font-black">HASH_REF: 8X_0411_Z</span>
                    </div>
                </div>

                {!isConnected ? (
                    /* Initial Gate */
                    <div className="flex flex-col space-y-16">
                        <div className="vault-card card p-4 xs:p-8 md:p-20 text-center bg-auron-bg-secondary border-white/10 group relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-64 h-64 bg-auron-primary/5 blur-[100px]" />
                            <div className="w-24 h-24 bg-auron-bg border border-white/10 mx-auto flex items-center justify-center mb-10 transition-transform group-hover:rotate-[22.5deg] relative z-10 shadow-2xl">
                                <Lock className="w-12 h-12 text-auron-primary" />
                            </div>
                            <h3 className="text-xl xs:text-2xl md:text-4xl font-black text-white uppercase tracking-tighter mb-4 xs:mb-6 relative z-10">VAULT_LOCK_PENDING</h3>
                            <p className="text-sm md:text-base text-auron-text-secondary max-w-2xl mx-auto mb-10 md:mb-16 font-mono uppercase tracking-[0.2em] leading-loose italic relative z-10">
                                Cryptographic signature required to reconstruct local identity shards.
                                Secure boot attestation check in progress. All keystrokes are logically isolated.
                            </p>
                            <button
                                onClick={onConnect}
                                className="w-full sm:w-auto bg-auron-primary text-white px-10 md:px-20 py-6 md:py-8 text-xs font-black uppercase tracking-[0.4em] rounded-[1px] shadow-2xl shadow-auron-primary/30 hover:scale-[1.05] transition-all relative z-10"
                            >
                                INITIATE_SECURE_AUTH_SEQUENCE
                            </button>
                        </div>

                        {/* Security Pre-Flight Check */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {[
                                { icon: Shield, label: 'MPC_STATE_QUORUM', status: 'READY', desc: '4/4 Shard nodes reachable and synched across geo-regions.' },
                                { icon: Cpu, label: 'HARDWARE_ENCLAVE', status: 'ACTIVE', desc: 'Secure memory execution layer (TEE) verified at CPU level.' },
                                { icon: Database, label: 'GLOBAL_LOCAL_HASH', status: 'SYNCED', desc: 'Local state hash matches global mesh distribution.' }
                            ].map((check, i) => (
                                <div key={i} className="vault-card p-6 md:p-10 bg-white/[0.02] border border-white/5 space-y-6 flex flex-col justify-between">
                                    <div className="space-y-6">
                                        <div className="flex justify-between items-center">
                                            <check.icon className="w-6 h-6 text-white opacity-40" />
                                            <span className="text-[9px] font-black uppercase px-2 py-0.5 border border-white/20 text-white">{check.status}</span>
                                        </div>
                                        <h4 className="text-xl font-black text-white tracking-widest uppercase">{check.label}</h4>
                                        <p className="text-[11px] text-auron-text-muted font-black uppercase tracking-widest leading-relaxed">{check.desc}</p>
                                    </div>
                                    <div className="w-full h-1 bg-white/5 mt-6"><div className="bg-auron-primary h-full w-[100%]" /></div>
                                </div>
                            ))}
                        </div>

                        {/* RECOVERY SYSTEMS */}
                        <div className="vault-card bg-auron-bg-secondary border border-white/10 p-16">
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                                <div className="space-y-8">
                                    <div className="flex items-center space-x-3 text-auron-secondary">
                                        <Save className="w-6 h-6" />
                                        <h3 className="text-xl md:text-2xl font-black uppercase tracking-tighter italic">SHARD_RECOVERY_PROTO</h3>
                                    </div>
                                    <p className="text-lg text-auron-text-secondary leading-relaxed font-medium italic mb-10">
                                        "Losing a device should not mean losing your future. Our Social Shard system
                                        allows for key reconstruction through trusted guardians or hardware-level backups."
                                    </p>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                        <div className="p-4 md:p-6 bg-white/[0.02] border border-white/5 space-y-3">
                                            <Smartphone className="w-6 h-6 text-white opacity-40" />
                                            <span className="text-[10px] font-black text-white uppercase tracking-widest block">SOCIAL_GUARDIANS</span>
                                            <p className="text-[9px] text-auron-text-muted font-black uppercase tracking-widest">Reconstruct keys through 3/5 trusted network contacts.</p>
                                        </div>
                                        <div className="p-4 md:p-6 bg-white/[0.02] border border-white/5 space-y-3">
                                            <Box className="w-6 h-6 text-white opacity-40" />
                                            <span className="text-[10px] font-black text-white uppercase tracking-widest block">COLD_COLD_BACKUP</span>
                                            <p className="text-[9px] text-auron-text-muted font-black uppercase tracking-widest">Encrypted seed shards stored on physical NFC titanium cards.</p>
                                        </div>
                                    </div>
                                </div>
                                <div className="p-12 border border-white/10 bg-auron-bg relative overflow-hidden group">
                                    <AlertTriangle className="absolute top-4 right-4 w-12 h-12 text-auron-warning opacity-10" />
                                    <HelpCircle className="w-10 h-10 text-auron-secondary mb-8" />
                                    <h4 className="text-xl font-black text-white uppercase tracking-widest mb-6">RECOVERY_ASSIST_MODULE</h4>
                                    <p className="text-sm text-auron-text-muted font-black uppercase leading-relaxed mb-10">
                                        Need to migrate an existing protocol ID? Our migration engine ensures
                                        zero-leak shard transfer between hardware enclaves.
                                    </p>
                                    <button className="w-full py-5 border border-white/10 text-[10px] font-black text-white uppercase tracking-[0.4em] hover:bg-auron-secondary transition-all">INITIALIZE_MIGRATION</button>
                                </div>
                            </div>
                        </div>
                    </div>
                ) : (
                    /* Active Session */
                    <div className="flex flex-col space-y-16">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                            {/* Primary Identity Subsystem */}
                            <div className="vault-card card p-4 xs:p-6 sm:p-12 bg-auron-bg-secondary flex flex-col justify-between relative overflow-hidden group">
                                <div className="absolute top-0 right-0 p-8 opacity-5"><Shield className="w-48 h-48" /></div>
                                <div className="mb-12 relative z-10">
                                    <div className="flex items-center space-x-3 mb-10">
                                        <div className="w-3 h-3 bg-auron-success rounded-full animate-pulse shadow-[0_0_15px_rgba(34,197,94,1)]" />
                                        <span className="text-[10px] font-black uppercase tracking-[0.5em] text-auron-success truncate">VAULT_GATE_OPEN_S3</span>
                                    </div>

                                    <div className="space-y-4 mb-10">
                                        <label className="text-[10px] font-black text-auron-text-muted uppercase tracking-[0.5em] block">PROTOCOL_ID_MANIFEST</label>
                                        <div className="flex items-center justify-between bg-auron-bg p-6 border border-white/10 group-hover:border-auron-primary/30 transition-all font-mono">
                                            <span className="text-xs xs:text-sm sm:text-lg md:text-xl text-white truncate max-w-[120px] xs:max-w-[150px] sm:max-w-none font-black">
                                                {walletInfo.address.toUpperCase()}
                                            </span>
                                            <button onClick={copyAddress} className="p-4 bg-white/5 hover:bg-auron-primary/20 text-auron-primary border border-white/10 transition-all">
                                                {copied ? <Check className="w-6 h-6" /> : <Copy className="w-6 h-6" />}
                                            </button>
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 font-mono">
                                        <div className="p-4 md:p-6 bg-white/[0.03] border border-white/5">
                                            <p className="text-[9px] text-auron-text-muted uppercase font-black tracking-widest mb-2">AUTH_NET_FABRIC</p>
                                            <p className="font-black text-white text-base md:text-xl tracking-tighter uppercase">{walletInfo.network}</p>
                                        </div>
                                        <div className="p-4 md:p-6 bg-white/[0.03] border border-white/5">
                                            <p className="text-[9px] text-auron-text-muted uppercase font-black tracking-widest mb-2">AUTH_SIG_VER</p>
                                            <p className="font-black text-auron-success text-base md:text-xl tracking-tighter">SEC_ED25519</p>
                                        </div>
                                    </div>
                                </div>

                                <button onClick={onConnect} className="relative z-10 w-full text-[10px] font-black text-auron-text-muted hover:text-auron-error transition-all uppercase tracking-[0.5em] flex items-center justify-center space-x-3 border border-white/5 py-4 hover:bg-auron-error/5 group">
                                    <LogOut className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                                    <span>TERMINATE_SECURE_SESSION_CLEAN</span>
                                </button>
                            </div>

                            {/* Threat Surveillance Layer */}
                            <div className="vault-card card p-4 xs:p-6 sm:p-12 space-y-8 xs:space-y-10 bg-white/[0.01] relative overflow-hidden">
                                <div className="flex justify-between items-center border-b border-white/5 pb-8">
                                    <h3 className="text-2xl font-black uppercase tracking-tighter italic">THREAT_SURVEILLANCE</h3>
                                    <ShieldAlert className="w-6 h-6 text-auron-error animate-pulse" />
                                </div>

                                <div className="space-y-6">
                                    {[
                                        { icon: Key, title: "MPC_SHARD_HEALTH", status: "NOMINAL", desc: "4/4 Geo-isolated shards synched with zero delta.", color: "text-auron-primary" },
                                        { icon: Zap, title: "VELOCITY_THROTTLE", status: "ACTIVE", desc: "Outbound capital limited to 1,000 ETH / 24H.", color: "text-auron-secondary" },
                                        { icon: Globe, title: "GRID_SCAN_CONTINUOUS", status: "OK", desc: "No malicious mempool builders targeting local SIG.", color: "text-auron-success" }
                                    ].map((s, i) => (
                                        <div key={i} className="flex items-start space-x-6 p-6 bg-white/[0.02] border border-white/5 group hover:bg-white/[0.04] transition-all">
                                            <div className={`p-4 bg-auron-bg border border-white/10 ${s.color}`}>
                                                <s.icon className="w-8 h-8" />
                                            </div>
                                            <div className="flex-grow">
                                                <div className="flex justify-between items-center mb-2">
                                                    <h4 className="font-black text-sm text-white uppercase tracking-widest">{s.title}</h4>
                                                    <span className="text-[8px] font-mono font-black border border-current px-2 py-0.5 opacity-50 uppercase tracking-widest">{s.status}</span>
                                                </div>
                                                <p className="text-[10px] text-auron-text-muted font-black uppercase font-mono tracking-widest leading-relaxed italic">{s.desc}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* HARDWARE_SECURITY_STACK */}
                        <div className="vault-card border border-white/5 bg-white/[0.01] p-6 md:p-12">
                            <div className="flex items-center space-x-4 mb-10">
                                <h3 className="text-2xl font-black uppercase tracking-tighter italic">HARDWARE_SECURITY_STACK</h3>
                                <div className="flex-1 h-[1px] bg-white/10" />
                            </div>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
                                {[
                                    { label: 'YUBIKEY_FIDO2', status: 'PAIRED', icon: Key },
                                    { label: 'LEDGER_NANO_X', status: 'GATED', icon: Shield },
                                    { label: 'NFC_AUR_TAG', status: 'PENDING', icon: Smartphone },
                                    { label: 'BIOMETRIC_TEE', status: 'ACTIVE', icon: Fingerprint }
                                ].map((h, i) => (
                                    <div key={i} className="p-8 bg-auron-bg border border-white/10 flex flex-col items-center text-center group hover:border-auron-primary/30 transition-all">
                                        <h.icon className="w-10 h-10 text-white opacity-20 mb-6 group-hover:text-auron-primary transition-colors" />
                                        <span className="text-[10px] font-black text-white uppercase tracking-widest mb-1">{h.label}</span>
                                        <span className={`text-[9px] font-black uppercase px-2 py-0.5 border border-current ${h.status === 'PAIRED' || h.status === 'ACTIVE' ? 'text-auron-success' : 'text-auron-text-muted'}`}>{h.status}</span>
                                    </div>
                                ))}
                            </div>
                            <button className="w-full py-4 mt-8 bg-white/5 border border-white/10 text-[9px] font-black text-white uppercase tracking-[0.4em] hover:bg-auron-primary transition-all">MANAGE_HARDWARE_DEVICES</button>
                        </div>

                        {/* Session Audit Stream */}
                        <div className="vault-card relative overflow-hidden">
                            <div className="flex items-center space-x-4 mb-8">
                                <h3 className="text-2xl font-black uppercase tracking-tighter">SESSION_AUDIT_STREAM</h3>
                                <div className="flex-1 h-[1px] bg-white/10" />
                            </div>
                            <div className="bg-auron-bg border border-white/5 p-4 md:p-8 rounded-[2px]">
                                <div className="space-y-6 max-h-[400px] overflow-y-auto font-mono scrollbar-hide">
                                    {transactions.map((tx, i) => (
                                        <div key={i} className="flex items-center justify-between text-[11px] py-4 border-b border-white/[0.02] hover:bg-white/[0.01] transition-colors group">
                                            <div className="flex items-center space-x-6">
                                                <span className="text-auron-text-muted group-hover:text-auron-primary">[{new Date().toISOString().slice(11, 19)}]</span>
                                                <span className="text-white font-black uppercase tracking-widest italic">{tx.type}_EVENT // SUCCESS_SIG</span>
                                                <span className="hidden md:block text-auron-text-muted">SIG: {tx.hash.slice(0, 24).toUpperCase()}...</span>
                                            </div>
                                            <div className="flex items-center space-x-4">
                                                <span className="text-white font-black">{tx.amount} {tx.asset}</span>
                                                <span className="px-2 py-0.5 bg-auron-success/10 text-auron-success border border-auron-success/30 text-[9px] font-black uppercase tracking-widest">VERIFIED</span>
                                            </div>
                                        </div>
                                    ))}
                                    <div className="mt-8 text-center">
                                        <p className="text-[10px] text-auron-text-muted uppercase tracking-[0.4em] font-black animate-pulse italic">LISTENING_FOR_GRID_BROADCASTS_ON_PORT_443...</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Wallet;
