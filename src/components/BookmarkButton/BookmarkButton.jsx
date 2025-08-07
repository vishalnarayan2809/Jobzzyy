/* filepath: c:\Users\guruk\OneDrive\Desktop\React Job Listing Website\React_Job_Listings\src\components\BookmarkButton\BookmarkButton.jsx */
import React, { useState, useRef, useEffect } from 'react';
import Lottie from 'lottie-react';
import bookmarkAnimation from '../../assets/Ef5SAAVOdy.json';

const BookmarkButton = ({ currentJob, onBookmarkChange }) => {
  const [isBookmarked, setIsBookmarked] = useState(false);
  const lottieRef = useRef();

  useEffect(() => {
    // Check if current job is already saved in localStorage
    const savedJobs = JSON.parse(localStorage.getItem('saved_jobs') || '[]');
    const isJobSaved = savedJobs.some(savedJob => 
      savedJob.title === currentJob.title && savedJob.company_name === currentJob.company_name
    );
    setIsBookmarked(isJobSaved);

    // Set initial frame based on saved status
    if (lottieRef.current) {
      if (isJobSaved) {
        lottieRef.current.goToAndStop(56, true); // Last frame if already saved
      } else {
        lottieRef.current.goToAndStop(0, true); // First frame if not saved
      }
    }
  }, [currentJob]);

  const handleBookmarkToggle = () => {
    const newBookmarkState = !isBookmarked;
    setIsBookmarked(newBookmarkState);
    
    if (lottieRef.current) {
      if (newBookmarkState) {
        // Play animation from start to end
        lottieRef.current.setDirection(1);
        lottieRef.current.goToAndPlay(0, true);
      } else {
        // Play animation in reverse
        lottieRef.current.playSegments([40, 0], true);
      }
    }

    // Callback to parent component with just the bookmark state
    if (onBookmarkChange) {
      onBookmarkChange(newBookmarkState);
    }
  };

  const handleAnimationComplete = () => {
    if (lottieRef.current) {
      if (isBookmarked) {
        // Keep the animation at the last frame when bookmarked
        lottieRef.current.goToAndStop(56, true); // Last frame
      } else {
        // Reset direction for next time
        lottieRef.current.setDirection(1);
      }
    }
  };

  return (
    <button 
      className="bookmark-button"
      onClick={handleBookmarkToggle}
      aria-label={isBookmarked ? 'Remove bookmark' : 'Save job'}
    >
      <div className="bookmark-animation">
        <Lottie
          lottieRef={lottieRef}
          animationData={bookmarkAnimation}
          loop={false}
          autoplay={false}
          onComplete={handleAnimationComplete}
        />
      </div>
      
    </button>
  );
};

export default BookmarkButton;