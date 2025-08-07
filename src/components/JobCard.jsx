import { v4 as uuidv4 } from 'uuid';
import {decode} from 'html-entities';
import { Link } from 'react-router-dom';
import RightArrow from "../assets/right_arrow.png"



export default function JobCard({job}){


    return (

        <Link to="/jobdetail" className='jobcard' state={{job: job}}>
                    <img src={job.thumbnail} alt="company logo"></img>
       <div> <p className="job-title">Job Title: <span>{job.title ? job.title : "Not Defined"}</span></p>
        <p className="company-name">Company Name: <span>{job.company_name ? job.company_name : "Not Defined"}</span></p>
        <p className="location">Location: <span>{job.location ? job.location : "Not Defined"}</span></p>
        <p className="date">Posted Date: <span>{job.detected_extensions.posted_at ? job.detected_extensions?.posted_at : "Not Defined"}</span></p></div>
        <img src={RightArrow} alt="arrow button" className='arrow' ></img>
        </Link>
    )
}