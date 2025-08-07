import { Form, useActionData, useNavigation } from "react-router-dom"
import { fetchGoogleJobs } from "../utils/api"
import { temp_data } from "../utils/temp_data"
import JobCard from "../components/JobCard";
import Search from "../assets/search.png"
import { motion } from "motion/react"
import SpotlightCard from '../components/SpotlightCard/SpotlightCard.jsx';
import TextType   from '../components/TextType/TextType.jsx';
import { useState,useEffect } from "react";
import { Atom } from 'react-loading-indicators'

export async function getJobaction({request}) {
    const formData = await request.formData()
    const query = formData.get("query")
    return await fetchGoogleJobs(query)
}   

export default function Home(){
    const actionData = useActionData();
    const navigation = useNavigation();
    const isSubmitting = navigation.state === "submitting";
    
    const [jobs, Setjobs] = useState(() => {
        // Initialize from localStorage if available
        const savedJobs = localStorage.getItem('searchResults');
        return savedJobs ? JSON.parse(savedJobs) : [];
    });

    useEffect(()=>{
        if (actionData) {
            Setjobs(actionData);
            // Save to localStorage whenever new search results come in
            localStorage.setItem('searchResults', JSON.stringify(actionData));
        }
    },[actionData]);

    return <main className="home">
        <motion.div
            className="job-card-wrapper"
            whileHover={{ scale: 1.1 }}
            transition={{ type: "spring", stiffness: 600, damping: 20 }}
        >
            <Form className="search" method="post">
                <input type="text"
                placeholder="React Developer Bengaluru......"
                name="query"
                disabled={isSubmitting}
                />
                <button disabled={isSubmitting}>
                     <img src={Search}/>
                </button>
            </Form>
        </motion.div>
        
        {isSubmitting ? (
            <div className="loading-container" style={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                height: "50vh"
            }}>
                <Atom color="#ffffff" size="medium" text="Searching jobs..."  />
            </div>
        ) : (
            <motion.div
                initial={{ opacity: 0, x: -100 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ type: "spring", stiffness: 100, damping: 20 }}
                className="job-detail-container"
            >
                <ul>
                    {jobs && jobs.length > 0 ? jobs.map((job)=>{
                        return <motion.div
                            key={job.job_id}
                            className="job-card-wrapper"
                            whileHover={{ scale: 1.02 }}
                            transition={{ type: "spring", stiffness: 400, damping: 10 }}
                        >
                            <SpotlightCard className="jobli">
                                <JobCard job={job}/>
                            </SpotlightCard>
                        </motion.div>
                    }): 
                    <TextType
                        className="search_alt" 
                        text="Search Your Favourite Job...."  
                        typingSpeed={75}
                        pauseDuration={1500}
                        showCursor={true}
                        cursorCharacter="|"
                    />}
                </ul>
            </motion.div>
        )}
    </main>
}