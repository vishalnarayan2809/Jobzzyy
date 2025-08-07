import { useLocation } from "react-router-dom"
import {decode} from 'html-entities';
import { v4 as uuidv4 } from 'uuid';
import { motion } from 'framer-motion';
import parse from 'html-react-parser';
import { parseToHTML } from "../utils/parse_description";
import SpotlightCard from "../components/SpotlightCard/SpotlightCard";
import BookmarkButton from "../components/BookmarkButton/BookmarkButton";

export default function JobDetail({}){

    const job = useLocation().state.job

    const rawText = decode(job.description || "");
    const htmlString = parseToHTML(rawText)

    const handleBookmarkChange = (isBookmarked) => {
        if (isBookmarked) {
      
            const savedJobs = JSON.parse(localStorage.getItem('saved_jobs') || '[]');
            

            const isAlreadySaved = savedJobs.some(savedJob => 
                savedJob.job_id === job.job_id
            );
            
            if (!isAlreadySaved) {

                savedJobs.push(job);
                localStorage.setItem('saved_jobs', JSON.stringify(savedJobs));
                console.log('Job saved to localStorage:', job.title);
            }
        } else {

            const savedJobs = JSON.parse(localStorage.getItem('saved_jobs') || '[]');
            const updatedJobs = savedJobs.filter(savedJob => 
                !(savedJob.job_id === job.job_id)
            );
            localStorage.setItem('saved_jobs', JSON.stringify(updatedJobs));
            console.log('Job removed from localStorage:', job.title);
        }
    };

    return <motion.div
            initial={{ opacity: 0, x: -100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ type: "spring", stiffness: 100, damping: 20 }}
            className="job-detail-container"
           >
            <div className="job-head">
            <div className="job-info-wrapper">
                <SpotlightCard className="job-info-card">
                    <img src={job.thumbnail} alt="company logo"></img>
                    <div>
                        <p className="job-title">Job Title: <span>{job.title ? job.title : "Not Defined"}</span></p>
                        <p className="company-name">Company Name: <span>{job.company_name ? job.company_name : "Not Defined"}</span></p>
                        <p className="location">Location: <span>{job.location ? job.location : "Not Defined"}</span></p>
                        <p className="date">Posted Date: <span>{job.detected_extensions.posted_at ? job.detected_extensions?.posted_at : "Not Defined"}</span></p>
                    </div>
                </SpotlightCard>
                <BookmarkButton 
                    currentJob={job}
                    onBookmarkChange={handleBookmarkChange}
                />
            </div>
            
            </div>
            <div className="description">
        <h2>Description</h2>
        <div className="job-desc">{parse(htmlString)}</div>
      </div>
            <SpotlightCard className="apply-options">
                <h2>Apply via:</h2>
                <ul className="apply-links">
                    {job.apply_options.map((option)=>{
                        return <li key={uuidv4()}>
                            <a href={option.link} target="_blank" rel="noopener noreferrer">
                                {option.title ? option.title:"Link"}
                            </a>
                        </li>
                    })}
                </ul>
            </SpotlightCard>
        </motion.div>
}