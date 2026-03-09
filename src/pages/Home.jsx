import { useEffect, useState } from "react"
import { motion as Motion } from "framer-motion"
import { Link } from "react-router-dom"
import { FaGithub, FaLinkedin, FaDownload, FaArrowRight } from "react-icons/fa"
import { HiCode } from "react-icons/hi"

const roles = [
    "Full Stack Developer",
    "MERN Stack Engineer",
    "React Specialist",
    "Node.js Backend Dev",
]

const socialLinks = [
    { icon: <FaGithub />, href: "https://github.com/RavindraKachariya", label: "GitHub" },
    { icon: <FaLinkedin />, href: "https://linkedin.com/in/ravindra-kachariya", label: "LinkedIn" },
]

const Home = () => {
    const [roleIndex, setRoleIndex] = useState(0)
    const [displayed, setDisplayed] = useState("")
    const [typing, setTyping] = useState(true)

    useEffect(() => {
        const current = roles[roleIndex]
        let timeout

        if (typing) {
            if (displayed.length < current.length) {
                timeout = setTimeout(() => {
                    setDisplayed(current.slice(0, displayed.length + 1))
                }, 80)
            } else {
                timeout = setTimeout(() => setTyping(false), 2000)
            }
        } else {
            if (displayed.length > 0) {
                timeout = setTimeout(() => {
                    setDisplayed(displayed.slice(0, -1))
                }, 40)
            } else {
                setRoleIndex((prev) => (prev + 1) % roles.length)
                setTyping(true)
            }
        }

        return () => clearTimeout(timeout)
    }, [displayed, typing, roleIndex])

    return (
        <div className="relative bg-slate-950 min-h-screen flex items-center justify-center">

            {/* Same blobs as About */}
            <div className="blob w-96 h-96 bg-indigo-600 top-0 right-0 absolute" />
            <div className="blob w-64 h-64 bg-cyan-500 bottom-0 left-10 absolute" />

            <div className="container-custom relative z-10 text-center py-24">

                {/* Badge */}
                <Motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card border border-indigo-500/30 text-indigo-400 text-sm font-medium mb-8"
                >
                    <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                    Available for work
                </Motion.div>

                {/* Hello */}
                <p className="text-indigo-400 font-semibold text-lg mb-3 flex items-center justify-center gap-2">
                    <HiCode /> Hello, I'm
                </p>

                {/* Name */}
                <h1 className="text-5xl md:text-7xl font-extrabold mb-5">
                    Ravindra <span className="gradient-text">Kachariya</span>
                </h1>

                {/* Typing Role */}
                <div className="text-2xl md:text-3xl font-semibold text-slate-300 mb-6 h-10">
                    <span className="typing-cursor">{displayed}</span>
                </div>

                {/* Description */}
                <p className="text-slate-400 max-w-2xl mx-auto text-lg leading-relaxed mb-10">
                    I build modern, scalable web applications with React, Node.js,
                    and MongoDB. Passionate about clean code and great user experiences.
                </p>

                {/* Buttons */}
                <div className="flex flex-wrap items-center justify-center gap-4 mb-10">
                    <Link to="/projects" className="btn-primary text-sm">
                        View My Work <FaArrowRight />
                    </Link>

                    <a
                        href="https://drive.google.com/file/d/1rJ55gpCxF8Ltser2TH1b71Vx0ssX0CK8/view"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-outline text-sm"
                    >
                        <FaDownload /> Download CV
                    </a>
                </div>

                {/* Social Icons */}
                <div className="flex justify-center gap-4">
                    {socialLinks.map((s) => (
                        <a
                            key={s.label}
                            href={s.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-11 h-11 rounded-full glass-card flex items-center justify-center text-slate-400 hover:text-indigo-400 transition-all hover:scale-110 text-lg"
                        >
                            {s.icon}
                        </a>
                    ))}
                </div>

            </div>
        </div>
    )
}

export default Home