import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { Award, Calendar, BookOpen, Layers, Target, ArrowRight } from "lucide-react";

const certificateCategories = [
    {
        title: "Programming & Core Computer Science",
        icon: <BookOpen className="text-accent-blue" size={20} />,
        certificates: [
            {
                name: "Mastering Data Structures & Algorithms using C and C++",
                issuer: "Udemy (Abdul Bari)",
                description: "A 76-hour in-depth certification focusing on foundational software engineering concepts and complex algorithm design.",
                tags: ["DSA", "C++", "C"]
            },
            {
                name: "Programming Python Masterclass",
                issuer: "Udemy (Makeintern)",
                description: "A technical certification covering Python language proficiency and advanced scripting.",
                tags: ["Python", "Scripting"]
            },
            {
                name: "C Training Certificate",
                issuer: "IIT Bombay (Spoken Tutorial)",
                description: "Formal training completed at Sri Eshwar College of Engineering with a score of 72.50%.",
                tags: ["C", "IIT Bombay"]
            },
            {
                name: "Cpp (C++) Training Certificate",
                issuer: "IIT Bombay (Spoken Tutorial)",
                description: "Technical proficiency in C++ with a score of 65.00%.",
                tags: ["C++", "IIT Bombay"]
            },
            {
                name: "Oracle Java Learning Explorer",
                issuer: "Oracle University",
                description: "Foundational badge recognizing the completion of entry-level Java programming modules.",
                tags: ["Java", "Oracle"]
            }
        ]
    },
    {
        title: "Cloud, AI, & Database Management",
        icon: <Layers className="text-accent-purple" size={20} />,
        certificates: [
            {
                name: "SQL (Intermediate)",
                issuer: "HackerRank",
                description: "Validating the ability to perform complex database queries and data manipulation.",
                tags: ["SQL", "Databases"]
            },
            {
                name: "Cloud Computing: Core Concepts",
                issuer: "LinkedIn Learning",
                description: "Establishes foundational knowledge in cloud architecture and essential services.",
                tags: ["Cloud", "SaaS"]
            },
            {
                name: "Innovating with Google Cloud AI",
                issuer: "Simplilearn (Google Cloud)",
                description: "Focused on utilizing AI and ML tools within the Google Cloud platform.",
                tags: ["AI", "Google Cloud"]
            },
            {
                name: "CIT Gen AI Certificate",
                issuer: "Coimbatore Institute of Technology",
                description: "Earned during Technova '26, focusing on generative AI and intelligent automation.",
                tags: ["GenAI", "Technova"]
            }
        ]
    },
    {
        title: "Hackathons & Academic Presentations",
        icon: <Target className="text-green-500" size={20} />,
        certificates: [
            {
                name: "🥇 1st Prize – FusionX 1.0 Hackathon (₹10,000)",
                issuer: "Paavai Engineering College (GDG On Campus & Growing Coders)",
                description: "Won 1st Prize in the 24-hour National Level Hackathon (Open Innovation Track) with working prototype and live pitch.",
                tags: ["1st Prize", "Hackathon", "Open Innovation"],
                blogLink: "/blog/hackathon-experience#fusionx"
            },
            {
                name: "🥇 1st Prize – IntelliData 2026 Hackathon",
                issuer: "Sri Eshwar College of Engineering",
                description: "Won 1st Prize in the Data Science & Industry Insight Challenge with ML predictive modelling and data storytelling.",
                tags: ["1st Prize", "Data Science", "Machine Learning"],
                blogLink: "/blog/hackathon-experience#intellidata"
            },
            {
                name: "🥇 1st Prize – SysCrafters 2026 (System Design Hackathon)",
                issuer: "Sri Eshwar College of Engineering (CSE • GDG & WiCyS)",
                description: "Won 1st Prize in the III Year CSE System Design Hackathon, architecting scalable and resilient end-to-end system blueprints.",
                tags: ["1st Prize", "System Design", "Architecture"],
                blogLink: "/blog/hackathon-experience#syscrafters"
            },
            {
                name: "🥈 Runner-Up – Design Thinking Hackathon",
                issuer: "Sri Eshwar College of Engineering",
                description: "Secured 2nd Place in the Human-Centric Design Thinking & Prototyping Hackathon.",
                tags: ["Runner-Up", "UI/UX", "Design Thinking"],
                blogLink: "/blog/hackathon-experience#design-thinking"
            },
            {
                name: "Amrita Vishwa Vidyapeetham Hackathon (2nd Runner-Up)",
                issuer: "Anokha Tech Fest / AI-Verse",
                description: "Secured 2nd Runner-Up with ₹6,000 cash prize in national-level 24-hour hackathon.",
                tags: ["2nd Runner-Up", "Hackathon", "GenAI"],
                blogLink: "/blog/hackathon-experience#amrita"
            },
            {
                name: "PES University Bangalore Hackathon",
                issuer: "Great Bengaluru Hackathon / Agentathon",
                description: "Participation/Achievement in major coding marathons focusing on Agentic AI and real-world problem-solving.",
                tags: ["Hackathon", "Agentic AI"],
                blogLink: "/blog/hackathon-experience#pes-university"
            },
            {
                name: "KCT Paper Presentation",
                issuer: "Kumaraguru College of Technology",
                description: "Recognizes research contributions during events like ICAECA 2025 or Yugam 2026.",
                tags: ["Research", "Presentation"]
            },
            {
                name: "KCT Workshop: Digital Twin & GenAI",
                issuer: "Kumaraguru College of Technology",
                description: "Completion of specialized training in Digital Twin for Smart Manufacturing and GenAI Essentials.",
                tags: ["Workshop", "Digital Twin"]
            }
        ]
    }
];

export default function Certificates() {
    const navigate = useNavigate();

    return (
        <div className="w-full max-w-full">
            {/* Title Section */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="mb-16 text-center"
            >
                <h1 className="text-4xl font-bold tracking-tight md:text-5xl">Certifications</h1>
                <p className="mt-4 text-lg text-white/50 italic font-medium tracking-wide">Validating technical expertise across software engineering, cloud, and AI.</p>
            </motion.div>

            <div className="space-y-20">
                {certificateCategories.map((category, catIndex) => (
                    <section key={category.title} className="relative">
                        <div className="flex items-center gap-3 mb-10">
                            {category.icon}
                            <h2 className="text-2xl font-bold tracking-tight text-white/90">
                                {category.title}
                            </h2>
                            <div className="h-[1px] flex-1 bg-gradient-to-r from-white/10 to-transparent ml-4" />
                        </div>

                        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                            {category.certificates.map((cert, certIndex) => (
                                <motion.div
                                    key={cert.name}
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    whileHover={{ y: -6, scale: 1.02 }}
                                    viewport={{ once: true }}
                                    onClick={() => {
                                        if (cert.blogLink) {
                                            navigate(cert.blogLink);
                                        }
                                    }}
                                    transition={{ 
                                        type: "spring",
                                        stiffness: 250,
                                        damping: 20,
                                        delay: catIndex * 0.05 + certIndex * 0.03
                                    }}
                                    className={`group relative flex flex-col justify-between rounded-3xl border border-white/10 bg-white/5 p-6 md:p-8 transition-all hover:border-[#D4AF37]/50 hover:bg-white/[0.08] hover:shadow-[0_0_30px_rgba(212,175,55,0.15)] sweep-container ${cert.blogLink ? "cursor-pointer" : ""}`}
                                >
                                    {/* Ambient hover glow background */}
                                    <div className="absolute inset-0 rounded-3xl overflow-hidden pointer-events-none">
                                        <div className="absolute inset-0 bg-gradient-to-br from-accent-blue/5 via-transparent to-accent-purple/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                                    </div>

                                    <div className="relative z-10">
                                        <div className="flex items-start justify-between">
                                            <h3 className="text-lg font-bold text-white group-hover:text-accent-blue transition-colors">
                                                {cert.name}
                                            </h3>
                                            <Award className="text-white/15 group-hover:text-accent-blue/80 transition-all shrink-0 ml-4" size={24} />
                                        </div>
                                        <p className="mt-1 text-xs font-bold uppercase tracking-widest text-accent-blue/80">
                                            {cert.issuer}
                                        </p>
                                        <p className="mt-6 text-sm leading-relaxed text-white/50">
                                            {cert.description}
                                        </p>
                                    </div>

                                    <div className="mt-8 space-y-4 relative z-10">
                                        <div className="flex flex-wrap gap-2">
                                            {cert.tags.map(tag => (
                                                <span key={tag} className="text-[10px] font-bold uppercase tracking-widest text-white/30 border border-white/5 bg-white/5 px-2 py-1 rounded-lg">
                                                    {tag}
                                                </span>
                                            ))}
                                        </div>

                                        {cert.blogLink && (
                                            <div className="pt-4 border-t border-white/5 flex items-center justify-between text-xs font-bold text-accent-blue group-hover:text-yellow-400 transition-colors">
                                                <span className="flex items-center gap-1.5 uppercase tracking-wider text-[11px]">
                                                    Read Experience Story
                                                </span>
                                                <ArrowRight size={14} className="group-hover:translate-x-1.5 transition-transform" />
                                            </div>
                                        )}
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </section>
                ))}
            </div>

            <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                className="mt-32 p-12 rounded-3xl border border-dashed border-white/10 text-center"
            >
                <p className="text-white/30 italic">More certifications appearing as I continue to master new technologies.</p>
            </motion.div>
        </div>
    );
}
