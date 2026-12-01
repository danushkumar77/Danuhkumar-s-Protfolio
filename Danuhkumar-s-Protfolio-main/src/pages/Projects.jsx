import { useState } from "react";
import { motion, useMotionValue, useTransform, useSpring, AnimatePresence } from "framer-motion";
import { Github, ExternalLink, Rocket } from "lucide-react";
const projects = [
    {
        title: "WildGuard AI – AI-Powered Wildlife Intrusion Detection & Early Warning System",
        description: "An IoT and AI-powered wildlife intrusion detection and early warning system designed to reduce human–wildlife conflicts in forest-bordering communities. WildGuard AI uses an ESP32-CAM, PIR motion sensor, and edge-processing architecture to detect potential wildlife movement near agricultural fields and residential areas, triggering local buzzer/LED warnings alongside a planned multi-sensor fusion, TinyML classification, FastAPI backend, and React Digital Twin monitoring dashboard.",
        tech: ["ESP32-CAM", "OV2640 Camera", "HC-SR501 PIR Sensor", "C/C++", "Arduino IDE", "Python", "FastAPI", "React.js", "Vite", "JavaScript", "Chart.js", "Leaflet", "TensorFlow Lite Micro", "Scikit-Learn", "MongoDB / Firebase Firestore"],
        features: [
            "Wildlife Motion Detection: Uses the HC-SR501 PIR sensor to detect movement near forest boundaries and trigger the ESP32-CAM",
            "ESP32-CAM & Edge-Based Processing: Combines OV2640 camera capture with local embedded processing to initiate immediate detection workflows",
            "Local Alert System: Activates a buzzer and LED when configured detection conditions are met, providing immediate on-site warnings",
            "Multi-Sensor Fusion (Planned): Proposes integrating MAX9814 microphone and SW-420 vibration sensors to combine environmental evidence",
            "TinyML-Based Classification (Proposed): Plans Edge Impulse and TensorFlow Lite Micro for wildlife event classification and confidence scoring",
            "FastAPI Backend & Monitoring Dashboard (Planned): REST API architecture paired with React.js, Vite, and Chart.js for device status and incident analytics",
            "Digital Twin & Geospatial Visualisation (Planned): Uses Leaflet mapping concepts to visualise forest-boundary monitoring nodes and intrusion events",
            "Low-Cost Modular Architecture & LoRa Roadmap: Affordable replaceable hardware with planned LoRa communication and offline event buffering for rural areas"
        ],
        github: "https://github.com/danushkumar77",
        demo: "#"
    },
    {
        title: "THARA – AI-Powered Personal Assistant with 3D Interactive Interface",
        description: "An intelligent, AI-powered personal assistant designed to provide a futuristic and interactive user experience through a 3D HUD-based interface. THARA integrates Google's Gemini API for conversational intelligence with a React-based frontend and Python FastAPI backend, creating a unified AI assistant platform combining intelligent interactions, modern UI design, smooth animations, and modular backend architecture.",
        tech: ["React.js", "Vite", "Python", "FastAPI", "Google Gemini API", "Tailwind CSS", "Framer Motion", "JavaScript", "REST APIs", "3D HUD Interface"],
        features: [
            "AI-Powered Conversational Intelligence: Integrates Google Gemini API to generate intelligent responses and support natural-language interactions",
            "Futuristic 3D HUD Interface: Features an immersive, futuristic dashboard inspired by advanced AI operating systems",
            "Interactive React Frontend: Built using React.js and Vite for a responsive and modular user experience",
            "FastAPI Backend Architecture: Implements a Python-based backend to handle API requests and AI service integration",
            "Gemini AI Integration: Connects Google's Gemini models for intelligent query processing and conversational assistance",
            "Animated User Experience: Utilises Framer Motion for smooth transitions, animations, and interactive interface elements",
            "Modern UI Design & Communication: Uses Tailwind CSS with REST API integration between the React frontend and FastAPI backend",
            "Modular Application Architecture: Separates frontend components, backend services, and AI integration for maintainability and expansion"
        ],
        github: "https://github.com/danushkumar77/Thara.git",
        demo: "#"
    },
    {
        title: "EduConnect – Full-Stack Digital Campus Collaboration & AI-Powered Community Platform",
        description: "A comprehensive full-stack digital campus collaboration platform designed to connect students, faculty, and administrators through a unified academic communication and engagement ecosystem. EduConnect centralizes academic Q&A, campus discussions, verified FAQs, announcements, feedback management, and real-time messaging, enhanced with Google Gemini AI for automated tagging, duplicate question detection, sentiment analysis, and FAQ suggestions.",
        tech: ["React 19", "TypeScript", "Vite", "Node.js", "Express.js", "MongoDB", "Mongoose", "Tailwind CSS", "Framer Motion", "Socket.IO", "Google Gemini API", "JWT", "BCrypt", "TanStack React Query", "Axios", "Recharts", "Docker", "Docker Compose", "Cloudinary"],
        features: [
            "Role-Based User Management: Dedicated Student, Faculty, and Administrator roles with secure authentication, protected routes, and RBAC",
            "Academic Q&A Portal: Post questions, add answers, upvote responses, accept solutions, search by categories, and detect duplicate questions",
            "Campus Discussion Hub: Interactive discussion threads, comments, replies, trending topics, and automated FAQ suggestions",
            "AI-Powered Intelligence: Google Gemini API for automated question tagging, duplicate detection, feedback sentiment analysis, and FAQ generation with fallback logic",
            "Verified FAQ & Announcement Management: Categorised campus knowledge hub and faculty/admin announcement publishing",
            "Campus Feedback & Sentiment Analysis: Public and private feedback with Positive, Neutral, and Negative sentiment classification and status tracking",
            "Real-Time Chat & Notifications: Socket.IO messaging, chat rooms, online user tracking, and real-time notifications stored in MongoDB",
            "Gamification & Reputation System: Activity-based reputation points, five campus levels, achievement badges, and contribution leaderboards",
            "Institutional Analytics Dashboard: Recharts insights across user distribution, academic activity, Q&A, discussions, feedback, and reports",
            "Secure Authentication & User Profiles: JWT access/refresh tokens, BCrypt hashing, password resets, bookmarked content, and Cloudinary avatars",
            "Content Moderation & Containerised Deployment: Admin moderation workflows alongside Docker and Docker Compose service orchestration"
        ],
        github: "https://github.com/danushkumar77",
        demo: "#"
    },
    {
        title: "SALESTORM – High-Concurrency Flash Sale System Design Simulator",
        description: "A high-concurrency e-commerce Flash Sale System Simulator designed to demonstrate scalable backend architecture and handle thousands of simultaneous purchase requests without inventory overselling. Developed as part of SYSCRAFTERS 2026 – Design-First, AI-Assisted Hackathon, SALESTORM simulates real-world flash sale scenarios using concurrency control, inventory reservation, payment processing, and fault-tolerant transaction management.",
        tech: ["Node.js", "Express.js", "JavaScript", "SQLite3", "better-sqlite3", "WebSockets", "HTML5", "CSS3", "REST APIs"],
        features: [
            "High-Concurrency Simulation: Simulates flash sale traffic with up to 10,000 concurrent users to evaluate backend performance under heavy demand",
            "Optimistic Locking & Version CAS: Implements Compare-And-Swap (CAS) mechanisms to prevent race conditions and inventory overselling",
            "Inventory Reservation System: Uses a 5-minute reservation TTL mechanism to temporarily reserve stock and automatically release expired holds",
            "Idempotency Key Management: Prevents duplicate order creation and repeated transaction processing on retried requests",
            "Payment Gateway Simulation: Implements payment processing workflows with failure handling and a Circuit Breaker pattern for resilience",
            "Saga Pattern & Compensation: Handles multi-step transaction workflows with compensating actions when order or payment operations fail",
            "Dead Letter Queue (DLQ): Captures failed processing tasks for controlled error management and recovery",
            "Microservices-Oriented Architecture: Separates core responsibilities across Product, Cart, Sale, Inventory, Payment, and Order services",
            "Real-Time Communication & Audit Logs: Integrates WebSockets for live simulation updates alongside transaction and inventory audit logging"
        ],
        github: "https://github.com/danushkumar77/SALESTORM---VERSION-1.git",
        demo: "#"
    },
    {
        title: "LinkGuard – AI-Powered Supply Chain Risk Management System",
        description: "A comprehensive AI-based supply chain mapping and risk prediction platform providing real-time monitoring, supplier risk assessment, blockchain verification, ESG sustainability tracking, and intelligent recommendations. Trained with XGBoost, Random Forest, and Neural Networks, achieving 96.2% model accuracy and 94.8% risk prediction precision with under 2-second real-time processing.",
        tech: ["HTML5", "CSS3", "JavaScript (ES6+)", "XGBoost", "Random Forest", "Neural Networks", "Chart.js", "D3.js"],
        features: [
            "AI-Powered Risk Analysis: Built-in ML models (XGBoost, Random Forest, Neural Networks) achieving 96.2% accuracy and 94.8% precision",
            "Real-Time Monitoring: Live tracking across 20+ verified suppliers, 20+ critical components, equipment, and supply chain metrics (<2s response)",
            "Blockchain Verification: Secure verification of supplier credentials and transactions",
            "Sustainability & Compliance Tracking: Environmental impact monitoring, ESG compliance, and 100% regulatory compliance tracking",
            "Interactive Analytics Dashboard: Responsive interface with Chart.js and D3.js visualizations and built-in ML training & evaluation",
            "Comprehensive Reporting & Security: Secure role login and downloadable reports in PDF, Excel, and JSON formats"
        ],
        github: "https://github.com/danushkumar77/Link-Guard.git",
        demo: "#"
    },
    {
        title: "MINE SONIC – AI-Powered Underground Safety & Risk Intelligence Platform",
        description: "A futuristic industrial safety command center designed for subterranean mining and tunnel construction operations (modeled after the SLBC Underground Tunnel in Nagarkurnool, Telangana). Integrates real-time IoT sensor telemetry, AI/ML collapse risk prediction, a 3D Subsurface Digital Twin worksite, UWB worker safety tracking, and automated emergency evacuation decision support.",
        tech: ["React 18", "TypeScript", "Three.js", "@react-three/fiber", "Tailwind CSS", "Framer Motion", "Recharts", "Python 3.14", "FastAPI", "Uvicorn", "WebSockets"],
        features: [
            "3D Subterranean Digital Twin Worksite: Interactive Three.js / React Three Fiber tunnel with distance markers, steel arches, IoT pods, dynamic water intrusion, and 5 camera modes",
            "Command Center Dashboard: Animated Overall Safety Score gauge (92/100), Active Workers (42), Active Sensors (128), Collapse Risk (7.8%), and zone risk targeting",
            "AI Risk Prediction Engine: 24-hour collapse probability meter, Recharts predictive curves with 95% confidence intervals, factor weighting, and mitigations",
            "Worker Safety & UWB Telemetry: Real-time UWB locator tracking, heart rate, oxygen levels, helmet signals, and LOCATE IN DIGITAL TWIN camera focus",
            "Sensor Intelligence & Telemetry Analytics: Real-time time series charts for Vibration, Gas, Moisture, and Hydraulic pressure (15m–24h filters)",
            "Emergency Response Center & SONIC AI Assistant: 3D evacuation vector routing, tactical dispatch controls, historical incident database, and conversational AI assistant",
            "FastAPI Real-Time Backend: Python FastAPI & Uvicorn REST endpoints (/api/dashboard, /api/workers, /api/sensors, /api/predictions) and live WebSocket streaming (/ws/live)"
        ],
        github: "https://github.com/danushkumar77/Minesonic-2.0.git",
        demo: "#"
    },
    {
        title: "FluxCore – AI-Powered Smart Grid Management System | 9-Agent Multi-Agent AI Architecture",
        description: "An intelligent, AI-driven Smart Grid Energy Management Platform developed using a 9-Agent AI Architecture, where nine specialised AI agents work together to monitor, analyse, predict, and optimise smart grid operations. The system integrates XGBoost-based machine learning for predictive analytics and Google Gemini API for AI-powered agent intelligence, enabling coordinated decision-making, energy forecasting, grid performance analysis, and intelligent energy management.",
        tech: ["Python", "XGBoost", "Machine Learning", "Google Gemini API", "Multi-Agent AI Architecture", "Predictive Analytics", "Data Processing"],
        features: [
            "9 Specialised AI Agents: Designed and implemented nine dedicated AI agents, each responsible for specific smart grid management tasks",
            "Multi-Agent Coordination: Integrates all nine agents into a unified architecture to support collaborative analysis and intelligent decision-making",
            "Gemini API Integration: Leverages Google Gemini API to power AI-driven reasoning, contextual analysis, and agent intelligence",
            "XGBoost Predictive Modelling: Implements XGBoost for machine learning-based predictions and smart grid analytics",
            "Smart Grid Intelligence: Supports intelligent monitoring, operational analysis, and energy management",
            "Predictive Analytics: Analyses energy-related data and identifies patterns to support forecasting and data-driven decisions",
            "AI-Driven Decision Support: Combines machine learning predictions and multi-agent intelligence to support smarter grid operations",
            "Model Performance Evaluation: Achieved MAE of 122.77, RMSE of 157.37, MAPE of 0.55%, and R² score of 0.9993 using the XGBoost predictive model"
        ],
        github: "https://github.com/danushkumar77/FluxCore.git",
        demo: "#"
    },
    {
        title: "EduShield – AI-Powered Student Retention Analytics Platform",
        description: "An end-to-end Machine Learning web application designed to predict whether higher-education students are at risk of dropping out before completing their courses. By providing early predictions based on demographics, academic credit completion, financial statuses, and macroeconomic indicators, EduShield helps universities coordinate timely counseling and financial interventions.",
        tech: ["Python", "Flask", "SQLite3", "Scikit-Learn", "XGBoost", "Pandas", "NumPy", "Plotly.js", "Bootstrap 5", "JavaScript", "HTML5/CSS3", "Joblib"],
        features: [
            "Institutional Analytics Dashboard: Monitor student retention rates, course-specific attrition risk, scholarship correlations, and credit-completion trends",
            "Dataset & EDA Overview: Inspect feature attributes, schemas, missing value summaries, cohort age profiles, and raw dataset samples",
            "7-Classifier Model Benchmarking: Compare Logistic Regression, Decision Trees, KNN, SVM, Random Forest, Gradient Boosting, and XGBoost across Accuracy, Precision, Recall, F1, and ROC-AUC",
            "Profile-Based Risk Assessment Form: Real-time dropout risk predictions with probability dials, confidence statistics, and personalized intervention action lists",
            "End-to-End ML Pipeline: 80:20 feature engineering split, automated model serialization (.pkl via Joblib), and production inference API",
            "SQLite Ingestion & Audit Logs: Persistent SQLite3 database infrastructure to audit incoming predictions and store historical cohort profiles",
            "Glassmorphism Multi-Page UI: Reusable Flask/Jinja2 templates styled with Bootstrap 5 and interactive Plotly.js visualizations"
        ],
        github: "https://github.com/danushkumar77/EduShield.git",
        demo: "#"
    },
    {
        title: "GovSphere – Unified Citizen Services Platform",
        description: "A modern full-stack digital governance platform designed to simplify citizen accessibility to government schemes, streamline local grievance resolutions, and facilitate real-time application processing updates. GovSphere provides role-based dashboards for citizens, verified officers, and system administrators, enabling efficient scheme searches, eligibility assessments, application audits, and citizen-officer dialogues.",
        tech: ["React.js", "Next.js", "Node.js", "Express.js", "MongoDB", "Tailwind CSS", "Bootstrap", "JavaScript"],
        features: [
            "Role-based authentication (Admin, Officer, Citizen)",
            "Citizen profile setup with location and identity verification",
            "Dynamic Scheme Finder with advanced categorization",
            "Automated Scheme Eligibility Checker module",
            "Secure application submission and real-time status tracking",
            "Civil Grievance submission and department-wise routing",
            "Interactive AI-powered chat assistant for service guidelines",
            "Officer portal for auditing and processing files",
            "Admin dashboard with metrics, user management, and broadcast alerts"
        ],
        github: "https://github.com/danushkumar77/GovSphere.git",
        demo: "https://govsphere-services.vercel.app/"
    },
    {
        title: "EduManage – College Management System",
        description: "A modern full-stack college management platform designed to digitize and streamline academic, administrative, and student management processes. EduManage provides role-based dashboards for students, faculty, and administrators, enabling efficient management of attendance, courses, examinations, announcements, and academic records.",
        tech: ["React.js", "Node.js", "Express.js", "MongoDB", "Tailwind CSS", "JavaScript"],
        features: [
            "Role-based authentication (Admin, Faculty, Student)",
            "Student admission and profile management",
            "Attendance tracking and monitoring system",
            "Course, department, and faculty management",
            "Examination and result management module",
            "Announcements and notice board system",
            "Responsive dashboard with analytics and reports",
            "Secure data storage and management"
        ],
        github: "https://github.com/danushkumar77/Edumanage",
        demo: "https://edumanage-fawn.vercel.app/"
    },
    {
        title: "Bookstore – MERN Stack Application",
        description: "A modern bookstore web application built using the MERN stack.",
        tech: ["MongoDB", "Express.js", "React.js", "Node.js"],
        features: [
            "User registration & login",
            "Book catalog management",
            "Add to cart & checkout",
            "Admin dashboard"
        ],
        github: "https://github.com/danushkumar77/Book-Store-Front_End.git",
        demo: "https://book-store-front-9e8aj28oa-danushkumars-projects-fec3eb81.vercel.app/"
    },
    {
        title: "Fresh Mart – Grocery Platform",
        description: "An online grocery shopping platform with product management and order processing features.",
        tech: ["React.js", "Node.js", "Express", "MongoDB/MySQL"],
        features: [
            "Product listing & filtering",
            "Cart functionality",
            "Order placement system",
            "Backend inventory management"
        ],
        github: "https://github.com/danushkumar77/Fresh-Mart.git",
        demo: "https://freshmart-sigma.vercel.app/"
    },
    {
        title: "InterviewPro AI – Smart Interview Preparation Platform",
        description: "A modern AI-powered interview preparation platform designed to help students and job seekers improve their technical, aptitude, and HR interview skills through mock interviews, quizzes, personalized feedback, and progress tracking.",
        tech: ["Next.js", "React.js", "Node.js", "MongoDB", "Tailwind CSS", "JWT Auth", "Express.js"],
        features: [
            "AI-powered mock interview practice",
            "Technical, aptitude, and HR question bank",
            "Interactive quiz system with score tracking",
            "Resume analysis and improvement suggestions",
            "Personalized learning dashboard",
            "Progress analytics and performance reports",
            "Role-based authentication (Student/Admin)",
            "Admin dashboard for question management",
            "User performance monitoring and analytics",
            "Fully responsive modern SaaS UI"
        ],
        github: "https://github.com/danushkumar77/InterviewPro-Ai",
        demo: "https://interview-pro-ai-ecru.vercel.app/"
    },
    {
        title: "Teacher–Student Management System",
        description: "A comprehensive web-based academic management system designed to streamline teacher-student interactions and institutional workflows.",
        tech: ["Python", "Django/Flask", "HTML", "CSS", "JavaScript", "MySQL/PostgreSQL"],
        features: [
            "Attendance tracking system",
            "Grade management module",
            "Assignment submission system",
            "Role-based authentication"
        ],
        github: "https://github.com/danushkumar77/ACE_EXAM.git",
        demo: "#"
    },
    {
        title: "FraudGuard – Financial Fraud Detection",
        description: "A real-time financial fraud detection system that identifies suspicious transactions using machine learning algorithms.",
        tech: ["Python", "Scikit-learn", "Pandas", "NumPy"],
        features: [
            "Supervised & unsupervised ML models",
            "Data preprocessing & feature engineering",
            "Anomaly detection",
            "False-positive reduction optimization"
        ],
        github: "https://github.com/danushkumar77",
        demo: "#"
    },
    {
        title: "Campus Map POI Manager",
        description: "An interactive campus mapping system allowing users to explore and manage Points of Interest (POIs).",
        tech: ["JavaScript", "Leaflet.js", "HTML", "CSS", "SQL"],
        features: [
            "Dynamic search & filtering",
            "Category-based POI organization",
            "Map integration with navigation",
            "Responsive UI"
        ],
        github: "https://github.com/danushkumar77",
        demo: "#"
    },
    {
        title: "Vehicle Maintenance & Mileage Tracker",
        description: "A full-stack vehicle management platform that tracks fuel usage, mileage, and maintenance schedules.",
        tech: ["React.js", "Node.js/Express", "MySQL/MongoDB", "REST APIs"],
        features: [
            "Fuel expense tracking",
            "Mileage analytics dashboard",
            "Maintenance reminder system",
            "Service history logs"
        ],
        github: "https://github.com/danushkumar77",
        demo: "#"
    },
    {
        title: "Taxoraatai",
        description: "A web-based financial solution designed to simplify tax tracking and expense management.",
        tech: ["React.js", "Node.js", "Express.js", "MongoDB/SQL"],
        features: [
            "Income & expense tracking",
            "Tax calculation module",
            "Financial dashboard visualization",
            "Report generation system"
        ],
        github: "https://github.com/danushkumar77",
        demo: "#"
    },
    {
        title: "Energy Theft & Anomaly Detection",
        description: "An intelligent anomaly detection system designed to identify irregular energy consumption patterns.",
        tech: ["Python", "Scikit-learn", "Pandas", "React.js", "Backend APIs"],
        features: [
            "Smart meter data analysis",
            "Machine learning anomaly detection",
            "Data visualization dashboard",
            "Suspicious usage alert system"
        ],
        github: "https://github.com/danushkumar77",
        demo: "#"
    }
];

// Interactive 3D Perspective Tilt Wrapper Component
function TiltCard({ children, className, onClick }) {
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const rotateX = useTransform(y, [-0.5, 0.5], [10, -10]);
    const rotateY = useTransform(x, [-0.5, 0.5], [-10, 10]);

    // Use spring physics for butter-smooth rotation transitions
    const rotateXSpring = useSpring(rotateX, { stiffness: 120, damping: 20, mass: 0.5 });
    const rotateYSpring = useSpring(rotateY, { stiffness: 120, damping: 20, mass: 0.5 });

    const handleMouseMove = (e) => {
        const el = e.currentTarget;
        const rect = el.getBoundingClientRect();
        
        // set relative positions for CSS gold glowing sweeps
        const rx = e.clientX - rect.left;
        const ry = e.clientY - rect.top;
        el.style.setProperty("--mouse-x", `${rx}px`);
        el.style.setProperty("--mouse-y", `${ry}px`);

        const width = rect.width;
        const height = rect.height;
        const mouseX = e.clientX - rect.left - width / 2;
        const mouseY = e.clientY - rect.top - height / 2;

        x.set(mouseX / width);
        y.set(mouseY / height);
    };

    const handleMouseLeave = () => {
        x.set(0);
        y.set(0);
    };

    return (
        <motion.div
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            onClick={onClick}
            style={{
                rotateX: rotateXSpring,
                rotateY: rotateYSpring,
                transformStyle: "preserve-3d",
                perspective: 1000
            }}
            className={`${className} cursor-pointer`}
        >
            {children}
        </motion.div>
    );
}

export default function Projects() {
    const [activeProject, setActiveProject] = useState(null);

    return (
        <div className="w-full max-w-full">
            {/* Title Section */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="mb-16 text-center"
            >
                <h1 className="text-4xl font-bold tracking-tight md:text-5xl">Projects</h1>
                <p className="mt-4 text-white/50">Full Stack Applications, Machine Learning, and Interactive Web Systems.</p>
            </motion.div>

            {/* Projects Bento Grid */}
            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                {projects.map((project, index) => (
                    <motion.div
                        key={project.title}
                        initial={{ opacity: 0, y: 35, scale: 0.96 }}
                        whileInView={{ opacity: 1, y: 0, scale: 1 }}
                        viewport={{ once: true, margin: "-50px" }}
                        transition={{ duration: 0.6, delay: index * 0.08, ease: [0.25, 1, 0.5, 1] }}
                    >
                        <TiltCard
                            onClick={() => setActiveProject(project)}
                            className="group relative flex flex-col h-full overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur-sm transition-[border-color,background-color,box-shadow] duration-300 hover:border-accent-blue/40 hover:bg-white/[0.08] hover:shadow-[0_20px_50px_rgba(212,175,55,0.05)] sweep-container"
                        >
                            {/* Glow sweeping border container */}
                            <div className="absolute inset-0 rounded-3xl overflow-hidden pointer-events-none">
                                <div className="glow-border" />
                            </div>

                            <div className="flex flex-1 flex-col p-6 md:p-8 relative z-10" style={{ transform: "translateZ(30px)" }}>
                                <div className="flex items-start justify-between">
                                    <h3 className="text-2xl font-bold text-white transition-colors group-hover:text-accent-blue">
                                        {project.title}
                                    </h3>
                                    <div className="flex items-center gap-3 shrink-0">
                                        <a
                                            href={project.github}
                                            target="_blank"
                                            rel="noreferrer"
                                            onClick={(e) => e.stopPropagation()}
                                            className="text-white/40 hover:text-white transition-colors hover:scale-110 active:scale-95 duration-200"
                                            title="View Github"
                                        >
                                            <Github size={20} />
                                        </a>
                                    </div>
                                </div>

                                <p className="mt-4 text-sm leading-relaxed text-white/50 line-clamp-3">
                                    {project.description}
                                </p>

                                <div className="mt-6 flex flex-wrap gap-2">
                                    {project.tech.slice(0, 4).map((t) => (
                                        <span key={t} className="rounded-md bg-accent-blue/5 border border-accent-blue/10 px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-accent-blue/80 group-hover:scale-[1.04] group-hover:-translate-y-0.5 transition-all duration-300">
                                            {t}
                                        </span>
                                    ))}
                                    {project.tech.length > 4 && (
                                        <span className="rounded-md bg-white/5 border border-white/10 px-2 py-1 text-[10px] font-bold text-white/50 group-hover:scale-[1.04] group-hover:-translate-y-0.5 transition-all duration-300">
                                            +{project.tech.length - 4} More
                                        </span>
                                    )}
                                </div>

                                <div className="mt-auto pt-6 border-t border-white/5 flex items-center justify-between">
                                    <span className="text-xs font-bold text-accent-blue uppercase tracking-wider flex items-center gap-1 group/specs">
                                        View Specs <span className="text-xs opacity-70 group-hover:translate-x-2 transition-transform duration-300 inline-block">→</span>
                                    </span>
                                    {project.demo !== "#" && (
                                        <a
                                            href={project.demo}
                                            target="_blank"
                                            rel="noreferrer"
                                            onClick={(e) => e.stopPropagation()}
                                            className="px-4 py-2 rounded-xl bg-accent-blue text-black text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 active:scale-95 transition-all shadow-md hover:shadow-[0_0_15px_rgba(212,175,55,0.3)] cursor-pointer group-hover:-translate-y-1 duration-300"
                                        >
                                            <ExternalLink size={12} /> Live Demo
                                        </a>
                                    )}
                                </div>
                            </div>
                        </TiltCard>
                    </motion.div>
                ))}
            </div>

            {/* Coming Soon Section */}
            <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                className="mt-20 rounded-3xl border border-dashed border-white/10 p-12 text-center"
            >
                <Rocket className="mx-auto mb-4 h-12 w-12 text-accent-blue opacity-50" />
                <h3 className="text-xl font-bold">More Projects Coming Soon</h3>
                <p className="mt-2 text-white/40 italic">I am constantly building and learning new technologies.</p>
            </motion.div>

            {/* Expanded Project Details Overlay Modal */}
            <AnimatePresence>
                {activeProject && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setActiveProject(null)}
                        className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
                    >
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9, y: 30 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9, y: 30 }}
                            transition={{ type: "spring", damping: 25, stiffness: 220 }}
                            onClick={(e) => e.stopPropagation()}
                            className="relative w-full max-w-2xl overflow-y-auto max-h-[85vh] rounded-3xl border border-white/10 bg-dark-800 p-8 md:p-10 shadow-2xl text-left"
                        >
                            {/* Close Button */}
                            <button
                                onClick={() => setActiveProject(null)}
                                className="absolute top-5 right-5 h-9 w-9 rounded-full bg-dark-600 border border-white/10 flex items-center justify-center text-white/50 hover:text-white transition-colors cursor-pointer"
                                aria-label="Close details"
                            >
                                ✕
                            </button>

                            {/* Tag */}
                            <span className="rounded-md bg-accent-blue/10 border border-accent-blue/20 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-accent-blue inline-block mb-4">
                                Project Specification
                            </span>

                            {/* Title */}
                            <h3 className="text-3xl font-black text-white mb-4 pr-6 leading-tight">
                                {activeProject.title}
                            </h3>

                            {/* Description */}
                            <p className="text-white/60 leading-relaxed text-base font-medium mb-6">
                                {activeProject.description}
                            </p>

                            {/* Tech Stack */}
                            <div className="mb-6 border-t border-white/10 pt-6">
                                <h4 className="text-xs font-bold uppercase tracking-widest text-[#A38350] mb-3">Technologies Used</h4>
                                <div className="flex flex-wrap gap-2">
                                    {activeProject.tech.map((t) => (
                                        <span key={t} className="rounded-lg bg-accent-purple/10 border border-accent-purple/20 px-3 py-1.5 text-xs font-semibold text-accent-purple">
                                            {t}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            {/* Features */}
                            <div className="mb-8 border-t border-white/10 pt-6">
                                <h4 className="text-xs font-bold uppercase tracking-widest text-[#A38350] mb-3">Key Features & Modules</h4>
                                <ul className="space-y-3">
                                    {activeProject.features.map((feature, i) => (
                                        <li key={i} className="flex items-start gap-3 text-sm text-white/60">
                                            <div className="h-1.5 w-1.5 rounded-full bg-accent-blue mt-2 shrink-0" />
                                            <span>{feature}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* Actions Footer */}
                            <div className="flex flex-wrap gap-4 border-t border-white/10 pt-6">
                                {activeProject.demo !== "#" && (
                                    <a
                                        href={activeProject.demo}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="btn-primary flex items-center gap-2 text-black px-6 py-3 uppercase tracking-wider text-xs font-bold cursor-pointer"
                                    >
                                        <ExternalLink size={16} /> Live Demo
                                    </a>
                                )}
                                <a
                                    href={activeProject.github}
                                    target="_blank"
                                    rel="noreferrer"
                                    className={`${activeProject.demo !== "#" ? "btn-secondary" : "btn-primary text-black"} flex items-center gap-2 px-6 py-3 uppercase tracking-wider text-xs font-bold cursor-pointer`}
                                >
                                    <Github size={16} /> View Code Base
                                </a>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
