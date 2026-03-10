import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { HiMenuAlt3, HiX } from "react-icons/hi";
// import { RiCodeSSlashLine } from "react-icons/ri";

const links = [
    { to: "/", label: "Home" },
    { to: "/about", label: "About" },
    { to: "/skills", label: "Skills" },
    { to: "/projects", label: "Projects" },
    { to: "/contact", label: "Contact" },
];

const Navbar = () => {
    const [open, setOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 20) {
                setScrolled(true);
            } else {
                setScrolled(false);
            }
        };

        window.addEventListener("scroll", handleScroll);

        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    useEffect(() => {
        setOpen(false);
    }, [location.pathname]);

    return (
        <nav
            className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${scrolled
                ? "bg-slate-950/90 backdrop-blur-lg border-b border-white/10"
                : "bg-transparent"
                }`}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16">

                {/* Logo */}
                <Link to="/" className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-cyan-400 flex items-center justify-center">
                        RK
                    </div>

                    <span className="text-lg font-bold gradient-text">
                        Ravindra Kachariya
                    </span>
                </Link>

                {/* Desktop Menu */}
                <div className="hidden md:flex items-center gap-8">
                    {links.map((link) => (
                        <Link
                            key={link.to}
                            to={link.to}
                            className={`nav-link ${location.pathname === link.to ? "active" : ""
                                }`}
                        >
                            {link.label}
                        </Link>
                    ))}

                    <a
                        href="https://drive.google.com/file/d/1rJ55gpCxF8Ltser2TH1b71Vx0ssX0CK8/view"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-primary text-sm px-5 py-2"
                    >
                        Download CV
                    </a>
                </div>

                {/* Hamburger Button */}
                <button
                    onClick={() => setOpen(!open)}
                    className="md:hidden text-2xl text-slate-300"
                >
                    {open ? <HiX /> : <HiMenuAlt3 />}
                </button>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {open && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.3 }}
                        className="md:hidden w-full bg-slate-950 border-t border-white/10"
                    >
                        <div className="flex flex-col px-6 py-6 space-y-5">

                            {links.map((link) => (
                                <Link
                                    key={link.to}
                                    to={link.to}
                                    className={`text-sm font-medium ${location.pathname === link.to
                                        ? "text-indigo-400"
                                        : "text-slate-400"
                                        }`}
                                >
                                    {link.label}
                                </Link>
                            ))}

                            <a
                                href="https://drive.google.com/file/d/1rJ55gpCxF8Ltser2TH1b71Vx0ssX0CK8/view"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn-primary text-sm text-center"
                            >
                                Download CV
                            </a>

                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;