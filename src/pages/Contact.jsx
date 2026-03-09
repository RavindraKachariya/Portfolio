import { useState } from "react"
import { motion as Motion } from "framer-motion"
import {
    FaGithub, FaLinkedin, FaTwitter, FaEnvelope, FaMapMarkerAlt, FaPaperPlane
} from "react-icons/fa"

const contactInfo = [
    { icon: <FaEnvelope />, label: "Email", value: "ravindrakachariya@email.com", href: "mailto:ravindra@email.com" },
    { icon: <FaMapMarkerAlt />, label: "Location", value: "India", href: null },
]

const socialLinks = [
    { icon: <FaGithub />, href: "https://github.com/RavindraKachariya", label: "GitHub", color: "hover:text-slate-200" },
    { icon: <FaLinkedin />, href: "https://linkedin.com/in/ravindra-kachariya", label: "LinkedIn", color: "hover:text-blue-400" },
]

const Contact = () => {
    const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" })
    const [sent, setSent] = useState(false)

    const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

    const handleSubmit = (e) => {
        e.preventDefault()
        setSent(true)
        setForm({ name: "", email: "", subject: "", message: "" })
        setTimeout(() => setSent(false), 4000)
    }

    return (
        <div className="relative bg-slate-950 min-h-screen">
            <div className="blob w-80 h-80 bg-indigo-600 top-10 left-0" style={{ position: "absolute" }} />
            <div className="blob w-64 h-64 bg-cyan-500 bottom-10 right-0" style={{ position: "absolute" }} />

            <div className="container-custom relative z-10 py-20 md:py-24 lg:py-28">

                {/* Header */}
                <Motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-10 md:mb-14"
                >
                    <span className="text-indigo-400 font-semibold text-sm tracking-widest uppercase">Get In Touch</span>
                    <h1 className="text-3xl md:text-4xl lg:text-5xl font-extrabold mt-2 mb-4">
                        Contact <span className="gradient-text">Me</span>
                    </h1>
                    <div className="w-20 h-1 bg-gradient-to-r from-indigo-500 to-cyan-400 rounded-full mx-auto mb-5" />
                    <p className="text-slate-400 max-w-xl mx-auto text-sm md:text-base px-4">
                        Have a project in mind or just want to say hi? I'd love to hear from you.
                    </p>
                </Motion.div>

                <div className="grid lg:grid-cols-2 gap-6 md:gap-8 lg:gap-10 max-w-5xl mx-auto">

                    {/* Left: Info */}
                    <Motion.div
                        initial={{ opacity: 0, x: -40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7 }}
                        className="space-y-5 md:space-y-6"
                    >
                        <div className="glass-card p-6 md:p-8 rounded-2xl">
                            <h2 className="text-xl md:text-2xl font-bold text-white mb-2">Let's Work Together</h2>
                            <p className="text-slate-400 mb-6 md:mb-8 text-sm md:text-base">
                                I'm currently open to new opportunities. Whether you have a project,
                                freelance work, or just want to connect — feel free to reach out!
                            </p>

                            <div className="space-y-3 md:space-y-4 mb-6 md:mb-8">
                                {contactInfo.map((item) => (
                                    <div key={item.label} className="flex items-center gap-3 md:gap-4">
                                        <div className="w-10 h-10 md:w-11 md:h-11 rounded-xl bg-indigo-500/10 border border-indigo-500/30 flex items-center justify-center text-indigo-400 text-sm md:text-base">
                                            {item.icon}
                                        </div>
                                        <div>
                                            <p className="text-slate-500 text-xs uppercase tracking-wider">{item.label}</p>
                                            {item.href ? (
                                                <a href={item.href} className="text-white hover:text-indigo-400 transition-colors text-xs md:text-sm">
                                                    {item.value}
                                                </a>
                                            ) : (
                                                <p className="text-white text-xs md:text-sm">{item.value}</p>
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Social Links */}
                            <div>
                                <p className="text-slate-500 text-xs uppercase tracking-wider mb-3 md:mb-4">Find me on</p>
                                <div className="flex gap-2 md:gap-3">
                                    {socialLinks.map((s) => (
                                        <a
                                            key={s.label}
                                            href={s.href}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            aria-label={s.label}
                                            className={`w-10 h-10 md:w-11 md:h-11 rounded-full glass-card flex items-center justify-center text-slate-400 ${s.color} transition-all hover:scale-110 text-base md:text-lg`}
                                        >
                                            {s.icon}
                                        </a>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Availability badge */}
                        <div className="glass-card p-4 md:p-5 rounded-2xl flex items-center gap-3 md:gap-4">
                            <span className="w-3 h-3 rounded-full bg-green-400 animate-pulse flex-shrink-0" />
                            <div>
                                <p className="text-white font-semibold text-sm md:text-base">Available for Freelance</p>
                                <p className="text-slate-400 text-xs md:text-sm">Usually responds within 24 hours</p>
                            </div>
                        </div>
                    </Motion.div>

                    {/* Right: Form */}
                    <Motion.div
                        initial={{ opacity: 0, x: 40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7 }}
                    >
                        <form onSubmit={handleSubmit} className="glass-card p-6 md:p-8 rounded-2xl space-y-4 md:space-y-5">
                            <div className="grid sm:grid-cols-2 gap-4 md:gap-5">
                                <div>
                                    <label className="text-slate-400 text-xs md:text-sm mb-2 block">Your Name</label>
                                    <input
                                        name="name"
                                        value={form.name}
                                        onChange={handleChange}
                                        required
                                        placeholder="Ravindra"
                                        className="w-full px-3 md:px-4 py-2.5 md:py-3 rounded-xl bg-slate-800/60 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition-colors text-sm md:text-base"
                                    />
                                </div>
                                <div>
                                    <label className="text-slate-400 text-xs md:text-sm mb-2 block">Email Address</label>
                                    <input
                                        type="email"
                                        name="email"
                                        value={form.email}
                                        onChange={handleChange}
                                        required
                                        placeholder="you@example.com"
                                        className="w-full px-3 md:px-4 py-2.5 md:py-3 rounded-xl bg-slate-800/60 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition-colors text-sm md:text-base"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="text-slate-400 text-xs md:text-sm mb-2 block">Subject</label>
                                <input
                                    name="subject"
                                    value={form.subject}
                                    onChange={handleChange}
                                    required
                                    placeholder="Project Inquiry"
                                    className="w-full px-3 md:px-4 py-2.5 md:py-3 rounded-xl bg-slate-800/60 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition-colors text-sm md:text-base"
                                />
                            </div>

                            <div>
                                <label className="text-slate-400 text-xs md:text-sm mb-2 block">Message</label>
                                <textarea
                                    name="message"
                                    value={form.message}
                                    onChange={handleChange}
                                    required
                                    rows={5}
                                    placeholder="Tell me about your project..."
                                    className="w-full px-3 md:px-4 py-2.5 md:py-3 rounded-xl bg-slate-800/60 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition-colors resize-none text-sm md:text-base"
                                />
                            </div>

                            <button type="submit" className="btn-primary w-full justify-center text-sm md:text-base">
                                <FaPaperPlane />
                                {sent ? "Message Sent! 🎉" : "Send Message"}
                            </button>

                            {sent && (
                                <Motion.p
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="text-green-400 text-sm text-center"
                                >
                                    ✅ Thanks! I'll get back to you soon.
                                </Motion.p>
                            )}
                        </form>
                    </Motion.div>
                </div>
            </div>
        </div>
    )
}

export default Contact

