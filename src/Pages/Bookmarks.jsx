import { Form, useLoaderData } from "react-router-dom"
import { fetchGoogleJobs } from "../utils/api"
import { temp_data } from "../utils/temp_data"
import JobCard from "../components/JobCard";
import Search from "../assets/search.png"
import { motion } from "motion/react"
import SpotlightCard from '../components/SpotlightCard/SpotlightCard.jsx';

export function getSavedJobs(){
    const savedJobs = JSON.parse(localStorage.getItem("saved_jobs") || "[]");
    console.log("Retrieved saved jobs:", savedJobs);
    return savedJobs;
}

export default function Bookmarks(){
    const savedJobs = useLoaderData(); 
    return <main className="home">
            <h1>{savedJobs ?"Your Jobs":""}</h1>
            <motion.div
            initial={{ opacity: 0, x: -100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ type: "spring", stiffness: 100, damping: 20 }}
            className="job-detail-container"
           >
            {savedJobs && savedJobs.length > 0 ? (
                <ul> 
                    {savedJobs.map((job, index) => {
                        return (
                            <motion.div
                                key={job.job_id || index} 
                                className="job-card-wrapper"
                                whileHover={{ scale: 1.02 }}
                                transition={{ type: "spring", stiffness: 400, damping: 10 }}
                            >
                                <SpotlightCard className="jobli">
                                    <JobCard job={job}/>
                                </SpotlightCard>
                            </motion.div>
                        );
                    })}
                </ul>
            ) : (
                <div style={{ textAlign: 'center', color: 'white', fontSize: '1.5rem', marginTop: '2rem' }}>
                    No saved jobs found. Start bookmarking jobs to see them here!
                </div>
            )}
           </motion.div>
           </main>
}