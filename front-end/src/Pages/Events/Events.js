// Events.jsx
import React, { useEffect, useState } from "react";
import moment from "moment";
import axios from "axios";
import Modal from "../../Components/Modal.js";

// Event Component (for upcoming/past events)
export function Event({ title, imgSrc, date, time, location, description, isMainEvent, onClick }) {
  return (
    <div 
      className={`event ${isMainEvent ? "main-event" : ""} cursor-pointer`}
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

// Helper: Recursively extract all text from a rich-text JSON structure
function extractRichTextText(obj) {
  let extracted = "";
  if (Array.isArray(obj)) {
    obj.forEach(child => {
      extracted += extractRichTextText(child);
    });
  } else if (obj && typeof obj === "object") {
    if (typeof obj.text === "string") {
      extracted += obj.text;
    }
    if (obj.children) {
      extracted += extractRichTextText(obj.children);
    }
  }
  return extracted;
}

function renderDescription(description) {
  if (!description) return "";
  if (typeof description === "string") return description;
  return extractRichTextText(description);
}

/* 
  CASE COMPETITIONS SECTION
  This section renders a collage of four images (from up to four fields) in a 2×2 grid on the left,
  and the title and description on the right.
*/
function CaseCompetitionsSection({ competitions }) {
  return (
    <section className="case-competitions-section" id="case-competitions">
      <header className="header">
        <h1>Case Competitions</h1>
      </header>
      {competitions.map((comp, idx) => {
        // Combine up to four images: from Images, images1, images2, images3
        const collageImages = [];
        if (comp.images && comp.images.length > 0) {
          collageImages.push(comp.images[0]);
        }
        if (comp.images1 && comp.images1.length > 0) {
          collageImages.push(comp.images1[0]);
        }
        if (comp.images2 && comp.images2.length > 0) {
          collageImages.push(comp.images2[0]);
        }
        if (comp.images3 && comp.images3.length > 0) {
          collageImages.push(comp.images3[0]);
        }
        // Fill missing slots with a placeholder so we always have 4 images
        while (collageImages.length < 4) {
          collageImages.push("https://placehold.co/400x400");
        }
        return (
          <div className="case-competition" key={comp.id || `comp-${idx}`}>
            <div className="case-competition-layout">
              {/* Left Column: Collage (2×2 grid) */}
              <div className="collage">
                {collageImages.map((imgSrc, i) => (
                  <div className="collage-cell" key={i}>
                    <img
                      src={imgSrc}
                      alt={`Collage for ${comp.title} - image ${i + 1}`}
                    />
                  </div>
                ))}
              </div>
              {/* Right Column: Title & Description */}
              <div className="text-content">
                <h2>{comp.title}</h2>
                <p>
                  {typeof comp.description === "string"
                    ? comp.description
                    : renderDescription(comp.description)}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </section>
  );
}

function Events() {
  const [events, setEvents] = useState([]);
  const [modalOpenIndex, setModalOpenIndex] = useState(null);
  const [competitions, setCompetitions] = useState([]);

  // Dynamic API URL based on environment
  const API_URL =
    process.env.NODE_ENV === "production"
      ? process.env.REACT_APP_API_URL_PRODUCTION
      : process.env.REACT_APP_API_URL_LOCAL;

  // Helper: Prepend API_URL if the image URL is relative
  const getFullImageUrl = (url) => {
    if (!url) return "https://placehold.co/150x150";
    if (url.startsWith("http")) return url;
    return `${API_URL}${url}`;
  };

  // Fetch Case Competitions Data
  useEffect(() => {
    axios
      .get(`${API_URL}/api/case-competitions?populate=*`)
      .then((response) => {
        const responseData = response.data.data;
        if (!responseData || responseData.length === 0) {
          console.warn("No case competitions found in API response.");
          return;
        }
        const compsData = responseData.map((comp, index) => {
          const attributes = comp.attributes || comp;
          // Process original "Images" field
          let imagesArray = [];
          if (attributes.Images) {
            if (attributes.Images.data) {
              imagesArray = attributes.Images.data.map((imgObj) => {
                const imgAttr = imgObj.attributes || imgObj;
                return getFullImageUrl(
                  imgAttr?.formats?.medium?.url ||
                  imgAttr?.url
                );
              });
            } else {
              const imgAttr = attributes.Images.attributes || attributes.Images;
              imagesArray = [getFullImageUrl(
                imgAttr?.formats?.medium?.url ||
                imgAttr?.url
              )];
            }
          }
          // Process fields "images1", "images2", "images3"
          const processField = (fieldName) => {
            let arr = [];
            if (attributes[fieldName]) {
              if (attributes[fieldName].data) {
                arr = attributes[fieldName].data.map((imgObj) => {
                  const imgAttr = imgObj.attributes || imgObj;
                  return getFullImageUrl(
                    imgAttr?.formats?.medium?.url ||
                    imgAttr?.url
                  );
                });
              } else {
                const imgAttr = attributes[fieldName].attributes || attributes[fieldName];
                arr = [getFullImageUrl(
                  imgAttr?.formats?.medium?.url ||
                  imgAttr?.url
                )];
              }
            }
            return arr;
          };

          const images1Array = processField("images1");
          const images2Array = processField("images2");
          const images3Array = processField("images3");

          return {
            id: comp.id || index + 1,
            title: attributes.Title || "Untitled Competition",
            description: attributes.Description || "",
            images: imagesArray,
            images1: images1Array,
            images2: images2Array,
            images3: images3Array,
          };
        });
        setCompetitions(compsData);
      })
      .catch((error) => {
        console.error("Error fetching case competitions:", error);
      });
  }, [API_URL]);

  // Fetch Events Data
  useEffect(() => {
    axios
      .get(`${API_URL}/api/events?populate=*`)
      .then((response) => {
        const responseData = response.data.data;
        if (!responseData || responseData.length === 0) {
          console.warn("No events found in API response.");
          return;
        }
        const eventsData = responseData.map((event, index) => {
          const attributes = event.attributes || event;
          return {
            id: event.id || index + 1,
            title: attributes.Title || "Untitled Event",
            imgSrc:
              getFullImageUrl(
                attributes.Image?.formats?.medium?.url ||
                attributes.Image?.url
              ) || "https://placehold.co/150x150",
            date: attributes.Date
              ? moment(attributes.Date).format("MMMM D, YYYY")
              : null,
            time: attributes.Date
              ? moment(attributes.Date).format("h:mm A")
              : null,
            location: attributes.Location || "No Location",
            description: attributes.Description || "No Description",
          };
        });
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

      {/* EVENTS AND CASE COMPITIOTION SECTION */}
      <div className="events-section pt-10-h secondary-background" id="events">
      {competitions.length > 0 ? (
        <CaseCompetitionsSection competitions={competitions} />
      ) : (
        <div className="no-competitions">
          <p>No case competitions available yet.</p>
        </div>
      )}
        <header className="header">
          <h1>Upcoming Events</h1>
        </header>
        {events
          .filter((event) => {
            if (!event.date) return false;
            const eventDate = new Date(event.date);
            const currentDate = new Date();
            return eventDate > currentDate;
          })
          .map((event, index) => (
            <div className="main-event-section" key={event.id || `event-${index}`}>
              <Event {...event} isMainEvent={true} onClick={() => openModal(index)} />
            </div>
          ))}
        <section className="gallery mx-5-w text-center pb-5-w">
          <h2>Past Events</h2>
          <div className="gallery-images">
            {events
              .filter((event) => {
                if (!event.date) return false;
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
