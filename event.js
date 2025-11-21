
import React, { useEffect, useState } from "react";
import moment from "moment";
import axios from "axios";
import Modal from "../../Components/Modal";
import { SkeletonDesc } from "../../Components/skeletons/skeleton-desc";
import { SkeletonPhoto } from "../../Components/skeletons/skeleton-photo";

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
    </div>
  );
}

// Events Page Component
function Events() {
  const [events, setEvents] = useState([]);
  const [modalOpenIndex, setModalOpenIndex] = useState(null);

  // Dynamic API URL based on environment
  const API_URL =
    process.env.NODE_ENV === "production"
      ? process.env.REACT_APP_API_URL_PRODUCTION
      : process.env.REACT_APP_API_URL_LOCAL;

  // Fetch Events Data
  useEffect(() => {
    console.log("Fetching events..."); // Log before API call
  
    axios
      .get(`${API_URL}/api/events?populate=*`)
      .then((response) => {
        console.log("API Response:", response.data); // Log API response
  
        const responseData = response.data.data;
        if (!responseData || responseData.length === 0) {
          console.warn("No events found in API response.");
          return;
        }
  
        // Correct Mapping Logic
        const eventsData = responseData.map((event, index) => {
          const attributes = event.attributes || event; // Handles different API structures
          console.log("Event Attributes:", attributes); // Debugging
  
          return {
            id: event.id || index + 1,
            title: attributes.Title || "Untitled Event", // Fix title extraction
            imgSrc: attributes.Image?.formats?.medium?.url || "https://via.placeholder.com/150",
            date: attributes.Date ? moment(attributes.Date).format("MMMM D, YYYY") : "No Date",
            time: attributes.Date ? moment(attributes.Date).format("h:mm A") : "No Time",
            location: attributes.Location || "No Location",
            description: attributes.Description || "No Description",
          };
        });
  
        console.log("Formatted Events:", eventsData);
        setEvents(eventsData);
      })
      .catch((error) => {
        console.error("Error fetching events:", error);
      });
  }, [API_URL]);
  
  

  const openModal = (index) => setModalOpenIndex(index);
  const closeModal = () => setModalOpenIndex(null);

  return (
    <div className="App">
      {/* Events Section */}
      <div className="events-section pt-10-h secondary-background" id="events">
        <header className="header">
          <h1>Upcoming Events</h1>
        </header>
        {events
          .filter((event) => {
            const eventDate = new Date(event.date);
            const currentDate = new Date();
            return eventDate > currentDate;
          })
          .map((event, index) => (
            <div className="main-event-section">
              <Event
                key={event.id || `event-${index}`}
                {...event}
                isMainEvent={true}
                onClick={() => openModal(index)}
              />
            </div>
          ))}
        {/* Past Events */}
        <section className="gallery mx-5-w text-center pb-5-w">
          <h2>Past Events</h2>
          <div className="gallery-images">
            {events
              .filter((event) => {
                const eventDate = new Date(event.date);
                const currentDate = new Date();
                return eventDate < currentDate;
              })
              .map((event, index) => (
                <Event
                  key={event.id || `event-${index}`}
                  {...event}
                  onClick={() => openModal(index)}
                />
              ))}
          </div>
        </section>
      </div>

      {/* Modal for Events */}
      {modalOpenIndex !== null && (
        <Modal
          isOpen={modalOpenIndex !== null}
          onClose={closeModal}
          content={events[modalOpenIndex].description}
          image={events[modalOpenIndex].imgSrc}
          altText={`Event: ${events[modalOpenIndex].title}`}
        />
      )}
    </div>
  );
}

export default Events;