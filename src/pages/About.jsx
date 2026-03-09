import { motion as Motion } from "framer-motion"
import { FaGithub, FaLinkedin, FaTwitter, FaDownload } from "react-icons/fa"
import { HiAcademicCap, HiBriefcase, HiLightBulb } from "react-icons/hi"

const socialLinks = [
    { icon: <FaGithub />, href: "https://github.com/RavindraKachariya", label: "GitHub" },
    { icon: <FaLinkedin />, href: "https://linkedin.com/in/ravindra-kachariya", label: "LinkedIn" },
]

const timelineItems = [
    {
        icon: <HiAcademicCap />,
        year: "2024 - Present",
        title: "BSc IT (Information Technology)",
        subtitle: "Vidyadeep University",
        color: "text-cyan-400",
        bg: "bg-cyan-500/10",
        border: "border-cyan-500/30"
    },
    {
        icon: <HiAcademicCap />,
        year: "2023 - 2024",
        title: "Higher Secondary Certificate (12th)",
        subtitle: "Late C. B. Kapadiya & L. C. Kapadiya School",
        color: "text-indigo-400",
        bg: "bg-indigo-500/10",
        border: "border-indigo-500/30"
    },
    {
        icon: <HiAcademicCap />,
        year: "2021 - 2022",
        title: "Secondary School Certificate (10th)",
        subtitle: "Late C. B. Kapadiya & L. C. Kapadiya School",
        color: "text-purple-400",
        bg: "bg-purple-500/10",
        border: "border-purple-500/30"
    }
]

const fadeUp = {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.6 }
}

const About = () => {
    return (
        <div className="relative bg-slate-950 min-h-screen">
            {/* Gradient blob BG */}
            <div className="blob w-96 h-96 bg-indigo-600 top-0 right-0" style={{ position: "absolute" }} />
            <div className="blob w-64 h-64 bg-cyan-500 bottom-0 left-10" style={{ position: "absolute" }} />

            <div className="container-custom relative z-10 py-20 md:py-24 lg:py-28">

                {/* Section Header */}
                <Motion.div {...fadeUp} className="text-center mb-12 md:mb-16">
                    <span className="text-indigo-400 font-semibold text-sm tracking-widest uppercase">Who Am I</span>
                    <h1 className="text-3xl md:text-4xl lg:text-5xl font-extrabold mt-2 mb-4">
                        About <span className="gradient-text">Me</span>
                    </h1>
                    <div className="w-20 h-1 bg-gradient-to-r from-indigo-500 to-cyan-400 rounded-full mx-auto" />
                </Motion.div>

                <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center mb-16 md:mb-20">

                    {/* Avatar / Illustration Card */}
                    <Motion.div
                        initial={{ opacity: 0, x: -40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7 }}
                        className="relative"
                    >
                        <div className="glass-card gradient-border p-1 max-w-sm mx-auto">
                            <div className="rounded-xl bg-gradient-to-br from-indigo-900/40 to-slate-900/80 p-10 flex flex-col items-center">
                                <div className="w-28 h-28 rounded-full bg-gradient-to-br from-indigo-500 to-cyan-400 flex items-center justify-center text-5xl font-extrabold text-white mb-4 float-anim">
                                    RK
                                </div>
                                <h3 className="text-xl font-bold text-white">Ravindra Kachariya</h3>
                                <p className="text-indigo-400 text-sm mt-1">Full Stack Developer</p>
                                <div className="flex gap-3 mt-5">
                                    {socialLinks.map((s) => (
                                        <a
                                            key={s.label}
                                            href={s.href}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            aria-label={s.label}
                                            className="w-9 h-9 rounded-full glass-card flex items-center justify-center text-slate-400 hover:text-indigo-400 transition-all hover:scale-110"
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
                                    className="btn-primary text-sm mt-5 w-full justify-center"
                                >
                                    <FaDownload /> Download CV
                                </a>
                            </div>
                        </div>
                    </Motion.div>

                    {/* Bio */}
                    <Motion.div
                        initial={{ opacity: 0, x: 40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7 }}
                    >
                        <h2 className="text-2xl md:text-3xl font-bold mb-4 md:mb-6">
                            Building <span className="gradient-text">Ideas</span> into Reality
                        </h2>
                        <p className="text-slate-400 text-base md:text-lg leading-relaxed mb-4 md:mb-5">
                            I'm <strong className="text-white">Ravindra Kachariya</strong>, a passionate Full Stack Developer
                            specializing in the MERN stack. I love crafting clean, performant, and user-friendly
                            web applications that solve real-world problems.
                        </p>
                        <p className="text-slate-400 text-sm md:text-base leading-relaxed mb-5 md:mb-6">
                            With a strong foundation in React, Node.js, Express, and MongoDB, I focus on
                            writing maintainable code and delivering exceptional digital experiences.
                            I'm always exploring new technologies to stay ahead in the rapidly changing web landscape.
                        </p>
                        <div className="grid grid-cols-2 gap-3 md:gap-4">
                            {[
                                { label: "Name", value: "Ravindra Kachariya" },
                                { label: "Email", value: "ravindrakachariya@email.com" },
                                { label: "Location", value: "India" },
                                { label: "Status", value: "Open to Work" },
                            ].map((item) => (
                                <div key={item.label} className="glass-card p-3 rounded-lg">
                                    <p className="text-indigo-400 text-xs uppercase tracking-wider mb-1">{item.label}</p>
                                    <p className="text-white text-sm font-medium">{item.value}</p>
                                </div>
                            ))}
                        </div>
                    </Motion.div>
                </div>

                {/* Timeline */}
                <Motion.div {...fadeUp} className="mb-4">
                    <h2 className="text-xl md:text-2xl font-bold text-center mb-8 md:mb-10">
                        My <span className="gradient-text">Journey</span>
                    </h2>
                </Motion.div>

                <div className="relative max-w-2xl mx-auto">
                    <div className="absolute left-6 md:left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-indigo-500 via-cyan-400 to-transparent" />

                    {timelineItems.map((item, i) => (
                        <Motion.div
                            key={i}
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: i * 0.15 }}
                            className={`relative flex gap-4 md:gap-6 mb-6 md:mb-8 pl-16 md:pl-20`}
                        >
                            <div className={`absolute left-0 w-12 h-12 md:w-16 md:h-16 rounded-xl ${item.bg} border ${item.border} flex items-center justify-center text-xl md:text-2xl ${item.color}`}>
                                {item.icon}
                            </div>
                            <div className="glass-card p-4 md:p-5 rounded-xl flex-1">
                                <span className={`text-xs font-semibold ${item.color} uppercase tracking-widest`}>{item.year}</span>
                                <h3 className="text-white font-bold mt-1 text-sm md:text-base">{item.title}</h3>
                                <p className="text-slate-400 text-xs md:text-sm">{item.subtitle}</p>
                            </div>
                        </Motion.div>
                    ))}
                </div>

            </div>
        </div>
    )
}

export default About
