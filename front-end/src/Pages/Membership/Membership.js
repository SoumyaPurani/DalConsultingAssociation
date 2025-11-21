import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { SkeletonDesc } from '../../Components/skeletons/skeleton-desc';
import { SkeletonPhoto } from '../../Components/skeletons/skeleton-photo';

// Event Component
export function Event({ title, imgSrc, date, time, location, description, isMainEvent, onClick }) {
  return (
    <div 
      className={`event ${isMainEvent ? 'main-event' : ''} cursor-pointer`} 
      onClick={onClick}
    >
      <h3>{title}</h3>
      <img src={imgSrc} alt={`Image of ${title}`} />
      <p><strong>Date:</strong> {date}</p>
      {time && <p><strong>Time:</strong> {time}</p>}
      <p><strong>Location:</strong> {location}</p>
      <p>{description}</p>
      <a href="https://docs.google.com/forms/d/e/1FAIpQLSfEHkhR9amgtNp4ty9iCuDt6268vvDMwyC3f_qjQiqEfpHeWg/viewform" target="_blank" rel="noopener noreferrer">
        <button className="event-form-button">Sign Up</button>
      </a>
    </div>
  );
}

// Membership Component
function Membership() {
  const [aboutData, setAboutData] = useState({
    title: "Membership",
    subtitle: "Why become a member?",
    p1: null,
    p2: null,
    p3: null,
    p4: null,
    leaderPhoto: null,
  });

  // Dynamic API URL based on environment
  const API_URL =
    process.env.NODE_ENV === "production"
      ? process.env.REACT_APP_API_URL_PRODUCTION
      : process.env.REACT_APP_API_URL_LOCAL;

  // Fetch Membership Data (Leader Image and About Content)
  useEffect(() => {
    axios
      .get(`${API_URL}/api/membership-pages?populate=*`)
      .then((response) => {
        const data = response.data.data;

        if (data && data[0]) {
          const membership = data[0];

          setAboutData({
            title: membership.title || "Membership",
            subtitle: membership.subtitle || "Why become a member?",
            p1: membership.p1,
            p2: membership.p2,
            p3: membership.p3,
            p4: membership.p4,
            leaderPhoto: membership.leaderPhoto?.url,
          });
        }
      })
      .catch((error) => console.error("Error fetching membership data:", error));
  }, [API_URL]);

  return (
    <div className="App">
      {/* Membership Section */}
      <section id="membership"></section>
      <div className="columns-container">
        <div className="left-column">
          {/* Conditional Rendering for Leader Photo */}
          {aboutData.leaderPhoto ? (
            <img className="leader-photo" src={aboutData.leaderPhoto} alt="Leader" />
          ) : (
            <SkeletonPhoto />
          )}
        </div>
        
        <div className="right-column">
          <div className="membership-header">
            <h1>{aboutData.title}</h1>
          </div>
          <p><strong>{aboutData.subtitle}</strong></p>

          {/* Conditional Rendering for Membership Content */}
          <div>
            {aboutData.p1 ? <p>{aboutData.p1}</p> : <SkeletonDesc />}
            {aboutData.p2 ? <p>{aboutData.p2}</p> : <SkeletonDesc />}
            {aboutData.p3 ? <p>{aboutData.p3}</p> : <SkeletonDesc />}
            {aboutData.p4 ? <p>{aboutData.p4}</p> : <SkeletonDesc />}
          </div>

          <div className="join-btn-container">
            <a href="https://forms.gle/4XiYABCNCFC5PYDt8" target="_blank" rel="noopener noreferrer">
              <button className="join-us-button">JOIN US</button>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Membership;