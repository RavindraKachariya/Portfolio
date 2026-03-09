import { Link } from "react-router-dom"
import { FaGithub, FaLinkedin, FaTwitter, FaHeart } from "react-icons/fa"
import { RiCodeSSlashLine } from "react-icons/ri"

const socialLinks = [
    { icon: <FaGithub />, href: "https://github.com/RavindraKachariya", label: "GitHub" },
    { icon: <FaLinkedin />, href: "https://linkedin.com/in/ravindra-kachariya", label: "LinkedIn" },
]

const navLinks = [
    { to: "/", label: "Home" },
    { to: "/about", label: "About" },
    { to: "/skills", label: "Skills" },
    { to: "/projects", label: "Projects" },
    { to: "/contact", label: "Contact" },
]

const Footer = () => {
    return (
        <footer className="bg-slate-950 border-t border-white/5 mt-0">
            <div className="max-w-6xl mx-auto px-6 py-12">

                <div className="grid md:grid-cols-3 gap-8 mb-10">

                    {/* Brand */}
                    <div className="sm:col-span-2 md:col-span-1">
                        <div className="flex items-center gap-2 mb-3 md:mb-4">
                            <div className="w-7 h-7 md:w-8 md:h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-cyan-400 flex items-center justify-center">
                                <RiCodeSSlashLine className="text-white text-xs md:text-sm" />
                            </div>
                            <span className="text-base md:text-lg font-bold gradient-text">Ravindra.dev</span>
                        </div>
                        <p className="text-slate-400 text-xs md:text-sm leading-relaxed">
                            Full Stack Developer building modern, scalable web applications with a passion for clean code and great UX.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-white font-semibold mb-3 md:mb-4 text-sm md:text-base">Quick Links</h4>
                        <ul className="space-y-1.5 md:space-y-2">
                            {navLinks.map((l) => (
                                <li key={l.to}>
                                    <Link
                                        to={l.to}
                                        className="text-slate-400 hover:text-indigo-400 text-xs md:text-sm transition-colors"
                                    >
                                        {l.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Social */}
                    <div>
                        <h4 className="text-white font-semibold mb-3 md:mb-4 text-sm md:text-base">Connect</h4>
                        <div className="flex gap-2 md:gap-3 mb-3 md:mb-4">
                            {socialLinks.map((s) => (
                                <a
                                    key={s.label}
                                    href={s.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={s.label}
                                    className="w-9 h-9 md:w-10 md:h-10 rounded-full glass-card flex items-center justify-center text-slate-400 hover:text-indigo-400 transition-all hover:scale-110 text-sm md:text-base"
                                >
                                    {s.icon}
                                </a>
                            ))}
                        </div>
                        <a
                            href="https://drive.google.com/file/d/1rJ55gpCxF8Ltser2TH1b71Vx0ssX0CK8/view?usp=sharing"
                            target="_blank"
                            rel="noopener noreferrer"
                            download
                            className="btn-outline text-xs md:text-sm py-2 px-3 md:px-4"
                        >
                            Download CV
                        </a>
                    </div>

                </div>

                <div className="border-t border-white/5 pt-5 md:pt-6 flex flex-col md:flex-row justify-between items-center gap-2 md:gap-3">
                    <p className="text-slate-500 text-xs md:text-sm text-center md:text-left">
                        © {new Date().getFullYear()} Ravindra Kachariya. All rights reserved.
                    </p>
                    <p className="text-slate-500 text-xs md:text-sm flex items-center gap-1">
                        Made with <FaHeart className="text-red-500 text-xs" /> using React & Tailwind CSS
                    </p>
                </div>

            </div>
        </footer>
    )
}

export default Footer
