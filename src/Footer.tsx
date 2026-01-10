import { NavLink } from 'react-router-dom';
import { Shield, Twitter, Github, Terminal } from 'lucide-react';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-auron-bg/80 border-t border-white/5 pt-16 md:pt-24 pb-12 relative z-50">
            <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent" />

            <div className="content-wrapper">
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-12 md:gap-16 mb-16 md:mb-24">
                    {/* Brand Info */}
                    <div className="md:col-span-1 space-y-8">
                        <NavLink to="/" className="flex items-center space-x-2 xs:space-x-3 group">
                            <Shield className="w-7 h-7 xs:w-9 xs:h-9 text-auron-primary transition-transform group-hover:rotate-12" />
                            <span className="text-2xl xs:text-3xl font-black tracking-tighter text-white">AURON</span>
                        </NavLink>
                        <p className="text-auron-text-muted text-xs font-bold uppercase tracking-widest leading-loose border-l-2 border-white/5 pl-6 italic">
                            Institutional-grade self-custodial infrastructure. Designed for the indestructible digital future.
                        </p>
                        <div className="flex items-center space-x-3 font-mono text-[9px] text-auron-text-muted">
                            <Terminal className="w-3 h-3" />
                            <span>REV_4.02_STABLE</span>
                        </div>
                    </div>

                    {/* Navigation */}
                    <div className="space-y-6 md:space-y-8">
                        <h4 className="text-white font-black uppercase tracking-[0.4em] text-[10px] flex items-center space-x-2">
                            <div className="w-1 h-1 bg-auron-primary" />
                            <span>TERMINAL_MAP</span>
                        </h4>
                        <ul className="space-y-4 font-mono">
                            <li><NavLink to="/" className="text-[10px] font-black uppercase tracking-widest text-auron-text-muted hover:text-white transition-colors">[ HOME ]</NavLink></li>
                            <li><NavLink to="/dashboard" className="text-[10px] font-black uppercase tracking-widest text-auron-text-muted hover:text-white transition-colors">[ DASHBOARD ]</NavLink></li>
                            <li><NavLink to="/wallet" className="text-[10px] font-black uppercase tracking-widest text-auron-text-muted hover:text-white transition-colors">[ SECURE_VAULT ]</NavLink></li>
                            <li><NavLink to="/exchange" className="text-[10px] font-black uppercase tracking-widest text-auron-text-muted hover:text-white transition-colors">[ LIQUID_EXCHANGE ]</NavLink></li>
                        </ul>
                    </div>

                    {/* Resources */}
                    <div className="space-y-6 md:space-y-8">
                        <h4 className="text-white font-black uppercase tracking-[0.4em] text-[10px] flex items-center space-x-2">
                            <div className="w-1 h-1 bg-auron-secondary" />
                            <span>DATA_FEED</span>
                        </h4>
                        <ul className="space-y-4 font-mono">
                            <li><NavLink to="/about" className="text-[10px] font-black uppercase tracking-widest text-auron-text-muted hover:text-white transition-colors">[ ABOUT_CORE ]</NavLink></li>
                            <li><a href="#" className="text-[10px] font-black uppercase tracking-widest text-auron-text-muted hover:text-white transition-colors">[ PRIVACY_PROT ]</a></li>
                            <li><a href="#" className="text-[10px] font-black uppercase tracking-widest text-auron-text-muted hover:text-white transition-colors">[ TERM_DEPL ]</a></li>
                            <li><a href="#" className="text-[10px] font-black uppercase tracking-widest text-auron-text-muted hover:text-white transition-colors">[ FEEDBACK_LOOP ]</a></li>
                        </ul>
                    </div>

                    {/* Socials / Technical Contact */}
                    <div className="space-y-6 md:space-y-8">
                        <h4 className="text-white font-black uppercase tracking-[0.4em] text-[10px] flex items-center space-x-2">
                            <div className="w-1 h-1 bg-auron-success" />
                            <span>SIGNAL_BROADCAST</span>
                        </h4>
                        <div className="flex items-center space-x-3">
                            <a href="#" className="p-3 xs:p-4 bg-white/[0.03] border border-white/10 text-auron-text-muted hover:text-auron-primary hover:border-auron-primary/30 transition-all">
                                <Twitter className="w-5 h-5" />
                            </a>
                            <a href="#" className="p-3 xs:p-4 bg-white/[0.03] border border-white/10 text-auron-text-muted hover:text-auron-primary hover:border-auron-primary/30 transition-all">
                                <Github className="w-5 h-5" />
                            </a>
                        </div>
                    </div>
                </div>

                <div className="pt-8 md:pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center space-y-6 md:space-y-0 opacity-50">
                    <p className="text-[9px] xs:text-[11px] font-black text-auron-text-muted uppercase tracking-[0.2em] xs:tracking-[0.4em] font-mono text-center md:text-left">
                        © {currentYear} AURON_TECH_LTD // ALL_SETTLEMENTS_FINAL.
                    </p>
                    <div className="flex items-center space-x-4 xs:space-x-6 text-[9px] xs:text-[11px] font-black text-auron-text-muted uppercase tracking-[0.2em] xs:tracking-[0.4em] font-mono">
                        <span>LATENCY: 0.02ms</span>
                        <span className="flex items-center space-x-2 text-auron-success">
                            <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse" />
                            <span className="truncate max-w-[80px] xs:max-w-none">GRID_STABLE</span>
                        </span>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
