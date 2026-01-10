import { useState, useEffect, useRef } from 'react';
import { NavLink } from 'react-router-dom';
import { gsap } from 'gsap';
import { Menu, X, Wallet, Shield } from 'lucide-react';

interface NavbarProps {
    isConnected: boolean;
    onConnect: () => void;
}

const Navbar = ({ isConnected, onConnect }: NavbarProps) => {
    const [isOpen, setIsOpen] = useState(false);
    const navRef = useRef<HTMLElement>(null);

    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'Dashboard', path: '/dashboard' },
        { name: 'Exchange', path: '/exchange' },
        { name: 'Wallet', path: '/wallet' },
        { name: 'About', path: '/about' },
    ];

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from(".nav-item", {
                y: -10,
                opacity: 0,
                duration: 0.8,
                stagger: 0.05,
                ease: "power3.out"
            });
        }, navRef);
        return () => ctx.revert();
    }, []);

    return (
        <nav ref={navRef} className="fixed top-0 left-0 right-0 h-20 bg-auron-bg/95 border-b border-white/10 z-[9999] px-4 md:px-6">
            <div className="max-w-7xl mx-auto h-full flex items-center justify-between gap-4">
                {/* Logo */}
                <NavLink to="/" className="flex items-center space-x-2 group nav-item shrink-0">
                    <Shield className="w-7 h-7 text-auron-primary transition-transform group-hover:rotate-12" />
                    <span className="text-xl font-black tracking-tighter text-white">AURON</span>
                </NavLink>

                {/* Desktop Navigation - Higher visibility, lower breakpoint for mobile menu */}
                <div className="hidden sm:flex items-center flex-1 justify-center">
                    <div className="flex items-center space-x-0.5 md:space-x-1">
                        {navLinks.map((link) => (
                            <NavLink
                                key={link.name}
                                to={link.path}
                                className={({ isActive }) =>
                                    `nav-item text-[10px] md:text-[11px] font-black uppercase tracking-[0.15em] md:tracking-[0.2em] px-2 md:px-5 py-2 transition-all hover:bg-white/5 rounded-[2px] ${isActive ? 'text-auron-primary border-b border-auron-primary' : 'text-white'}`
                                }
                            >
                                {link.name}
                            </NavLink>
                        ))}
                    </div>
                </div>

                {/* Right Actions */}
                <div className="flex items-center space-x-4">
                    <button
                        onClick={(e) => { e.stopPropagation(); onConnect(); }}
                        className={`nav-item hidden sm:flex items-center space-x-2 px-5 py-2 rounded-[1px] border transition-all duration-300 font-black uppercase tracking-widest text-[9px] ${isConnected
                            ? 'bg-auron-success/20 text-auron-success border-auron-success/40'
                            : 'bg-auron-primary text-white border-auron-primary/50 hover:bg-auron-primary-dark'
                            }`}
                    >
                        <Wallet className="w-3.5 h-3.5" />
                        <span className="whitespace-nowrap">
                            {isConnected ? 'LIVE' : 'CONNECT'}
                        </span>
                    </button>

                    {/* Mobile Menu Toggle */}
                    <button
                        className="sm:hidden text-white p-2 hover:bg-white/5 transition-colors"
                        onClick={() => setIsOpen(!isOpen)}
                    >
                        {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                    </button>
                </div>
            </div>

            {/* Mobile Navigation */}
            {isOpen && (
                <div className="sm:hidden absolute top-20 left-0 right-0 bg-auron-bg border-b border-white/10 p-6 flex flex-col space-y-4 animate-in slide-in-from-top duration-200">
                    {navLinks.map((link) => (
                        <NavLink
                            key={link.name}
                            to={link.path}
                            className={({ isActive }) =>
                                `text-sm font-black uppercase tracking-widest p-4 border border-white/5 rounded-[1px] ${isActive ? 'text-auron-primary bg-white/5' : 'text-white'}`
                            }
                            onClick={() => setIsOpen(false)}
                        >
                            {link.name}
                        </NavLink>
                    ))}
                    <button
                        onClick={() => { onConnect(); setIsOpen(false); }}
                        className="w-full flex items-center justify-center space-x-3 py-4 bg-auron-primary text-white font-black uppercase tracking-widest text-xs rounded-[1px]"
                    >
                        <Wallet className="w-4 h-4" />
                        <span>{isConnected ? 'PORTAL ACTIVE' : 'CONNECT VAULT'}</span>
                    </button>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
