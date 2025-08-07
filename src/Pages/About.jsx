import { motion } from "motion/react"
import SpotlightCard from '../components/SpotlightCard/SpotlightCard.jsx';
import TextType from '../components/TextType/TextType.jsx';
import { useState, useEffect } from 'react';

export default function About(){
    const [showContent, setShowContent] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => {
            setShowContent(true);
        }, 1000);
        return () => clearTimeout(timer);
    }, []);

    const teamMembers = [
        {
            name: "Vishal N",
            role: "Frontend Developer",
            description: "Passionate about creating beautiful user interfaces with React and modern CSS.",
            skills: ["React", "JavaScript", "CSS", "UI/UX"]
        },
    ];

    const features = [
        {
            title: "Smart Job Search",
            description: "Advanced search algorithms that find the most relevant job opportunities based on your skills and preferences.",
            icon: "🔍"
        },
        {
            title: "Real-time Updates",
            description: "Get the latest job postings as soon as they're available with our real-time data synchronization.",
            icon: "⚡"
        },
        {
            title: "Bookmark System",
            description: "Save your favorite job listings and organize them for easy access later.",
            icon: "🔖"
        },
        {
            title: "Responsive Design",
            description: "Beautiful, modern interface that works perfectly on all devices and screen sizes.",
            icon: "📱"
        }
    ];

    return (
        <main className="about-page">
            <motion.div
                initial={{ opacity: 0, y: -50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="hero-section"
            >
                <div className="hero-content">
                    <TextType
                        className="hero-title" 
                        text="Welcome to Jobzy"  
                        typingSpeed={100}
                        pauseDuration={1000}
                        showCursor={true}
                        cursorCharacter="|"
                    />
                    {showContent && (
                        <motion.p 
                            className="hero-subtitle"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 2, duration: 1 }}
                        >
                            Your gateway to finding the perfect career opportunity
                        </motion.p>
                    )}
                </div>
            </motion.div>

            {showContent && (
                <>
                    <motion.section
                        initial={{ opacity: 0, x: -100 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.5, duration: 0.8 }}
                        className="mission-section"
                    >
                        <SpotlightCard className="mission-card">
                            <div className="card-content">
                                <h2>Our Mission</h2>
                                <p>
                                    At Jobzy, we believe that finding the right job shouldn't be a job itself. 
                                    Our platform is designed to streamline the job search process, connecting 
                                    talented individuals with amazing opportunities through cutting-edge technology 
                                    and intuitive design.
                                </p>
                                <p>
                                    We aggregate job listings from multiple sources, providing you with a 
                                    comprehensive view of the job market while maintaining a beautiful, 
                                    user-friendly interface that makes job hunting actually enjoyable.
                                </p>
                            </div>
                        </SpotlightCard>
                    </motion.section>

                    <motion.section
                        initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 1, duration: 0.8 }}
                        className="features-section"
                    >
                        <h2 className="section-title">What Makes Us Special</h2>
                        <div className="features-grid">
                            {features.map((feature, index) => (
                                <motion.div
                                    key={index}
                                    whileHover={{ scale: 1.05 }}
                                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                                >
                                    <SpotlightCard className="feature-card">
                                        <div className="feature-icon">{feature.icon}</div>
                                        <h3>{feature.title}</h3>
                                        <p>{feature.description}</p>
                                    </SpotlightCard>
                                </motion.div>
                            ))}
                        </div>
                    </motion.section>

                    <motion.section
                        initial={{ opacity: 0, x: 100 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 1.5, duration: 0.8 }}
                        className="team-section"
                    >
                        <h2 className="section-title">Meet Our Team</h2>
                        <div className="team-grid">
                            {teamMembers.map((member, index) => (
                                <motion.div
                                    key={index}
                                    whileHover={{ scale: 1.02 }}
                                    transition={{ type: "spring", stiffness: 400, damping: 10 }}
                                >
                                    <SpotlightCard className="team-card">
                                        <div className="team-member">
                                            <div className="member-avatar">
                                                {member.name.split(' ').map(n => n[0]).join('')}
                                            </div>
                                            <div className="member-info">
                                                <h3>{member.name}</h3>
                                                <span className="member-role">{member.role}</span>
                                                <p>{member.description}</p>
                                                <div className="member-skills">
                                                    {member.skills.map((skill, skillIndex) => (
                                                        <span key={skillIndex} className="skill-tag">
                                                            {skill}
                                                        </span>
                                                    ))}
                                                </div>
                                            </div>
                                        </div>
                                    </SpotlightCard>
                                </motion.div>
                            ))}
                        </div>
                    </motion.section>

                    <motion.section
                        initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 2, duration: 0.8 }}
                        className="stats-section"
                    >
                        <SpotlightCard className="stats-card">
                            <h2>Platform Statistics</h2>
                            <div className="stats-grid">
                                <div className="stat-item">
                                    <div className="stat-number">10,000+</div>
                                    <div className="stat-label">Active Job Listings</div>
                                </div>
                                <div className="stat-item">
                                    <div className="stat-number">5,000+</div>
                                    <div className="stat-label">Happy Users</div>
                                </div>
                                <div className="stat-item">
                                    <div className="stat-number">500+</div>
                                    <div className="stat-label">Partner Companies</div>
                                </div>
                                <div className="stat-item">
                                    <div className="stat-number">95%</div>
                                    <div className="stat-label">Success Rate</div>
                                </div>
                            </div>
                        </SpotlightCard>
                    </motion.section>

                    <motion.section
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 2.5, duration: 0.8 }}
                        className="technology-section"
                    >
                        <h2 className="section-title">Built with Modern Technology</h2>
                        <SpotlightCard className="tech-card">
                            <div className="tech-content">
                                <p>
                                    Jobzy is built using cutting-edge web technologies to ensure a fast, 
                                    reliable, and beautiful user experience:
                                </p>
                                <div className="tech-stack">
                                    <div className="tech-category">
                                        <h4>Frontend</h4>
                                        <div className="tech-items">
                                            <span className="tech-item">React</span>
                                            <span className="tech-item">Vite</span>
                                            <span className="tech-item">Motion</span>
                                            <span className="tech-item">Modern CSS</span>
                                        </div>
                                    </div>
                                    <div className="tech-category">
                                        <h4>Features</h4>
                                        <div className="tech-items">
                                            <span className="tech-item">Real-time Search</span>
                                            <span className="tech-item">Responsive Design</span>
                                            <span className="tech-item">Smooth Animations</span>
                                            <span className="tech-item">Local Storage</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </SpotlightCard>
                    </motion.section>

                    <motion.section
                        initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 3, duration: 0.8 }}
                        className="cta-section"
                    >
                        <SpotlightCard className="cta-card">
                            <div className="cta-content">
                                <h2>Ready to Find Your Dream Job?</h2>
                                <p>
                                    Join thousands of professionals who have found their perfect career 
                                    opportunity through Jobzy. Start your journey today!
                                </p>
                                <motion.div
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    className="cta-buttons"
                                >
                                    <a href="/home" className="cta-button primary">
                                        Start Job Search
                                    </a>
                                    <a href="/bookmarks" className="cta-button secondary">
                                        View Saved Jobs
                                    </a>
                                </motion.div>
                            </div>
                        </SpotlightCard>
                    </motion.section>
                </>
            )}
        </main>
    );
}