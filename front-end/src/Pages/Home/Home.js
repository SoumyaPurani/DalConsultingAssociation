import React, { useEffect, useState } from "react";
import About from '../About Us/About.js';
import Instagram from '../Instagram/Instagram.js';
import ContactUs from '../ContactUs/Contact.js';
import Footer from '../../Components/footer.js';
import homeImage from '../../img/home-image2.webp';

const API_URL =
  process.env.NODE_ENV === "production"
    ? process.env.REACT_APP_API_URL_PRODUCTION
    : process.env.REACT_APP_API_URL_LOCAL;

function Home() {
  const [backgroundImage, setBackgroundImage] = useState(homeImage);

  useEffect(() => {
    // Check if there's a hash in the URL (e.g., #contact-us)
    const hash = window.location.hash;
    if (hash) {
      // Wait for the page to fully load
      setTimeout(() => {
        const targetElement = document.querySelector(hash);
        if (targetElement) {
          targetElement.scrollIntoView({
            behavior: "smooth",
            block: "start",
          });
        }
      }, 200);
    }

    // Fetch background image from Strapi (adjustable in strapi at the clients will)
    fetch(`${API_URL}/api/background-images?populate=*`)
      .then((response) => response.json())
      .then((data) => {
        if (!data || !data.data || data.data.length === 0) {
          console.error("No data in response");
          return;
        }

        const firstItem = data.data[0];
        // check for image content
        if (!firstItem.Image) {
          console.error("No image data in first item");
          return;
        }

        const imageUrl = firstItem.Image.url; //getting image url from the fetched data
        
        setBackgroundImage(imageUrl); //calling function to set the image
      })
      .catch((error) => {
        console.error("Error fetching background image:", error);
      });
  }, [API_URL]);

  return (
    <div className="home-page">
      <div className="home-image-container">
        <img 
          src={backgroundImage} 
          alt="consultants" 
          className="home-image" 
        />
        <div className="home-image-overlay"></div>
      </div>
      <h1 className="slogan px-10-w text-center">
        Bridging the gap between students and consulting world by growing the consulting community and providing industry knowledge.
      </h1>
      <About />
      <Instagram />
      <ContactUs />
      <Footer />
    </div>
  );
}

export default Home;
