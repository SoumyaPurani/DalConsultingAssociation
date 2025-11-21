import React, { useEffect, useState } from "react";
import axios from "axios";

function ResourceItem({ title, content, pdf }) {
  return (
    <div className="resource-item">
      <h3 className="resource-title">{title}</h3>
      <p className="resource-content">{content}</p>
      {pdf ? (
        <button
          className="resource-link"
          onClick={(e) => {
            e.preventDefault(); // Prevents default behavior

            fetch(pdf) // Fetch the correct PDF file
              .then((response) => response.blob())
              .then((blob) => {
                const url = window.URL.createObjectURL(blob);
                const link = document.createElement("a");
                link.href = url;
                link.download = pdf.split('/').pop(); // Extracts filename
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);
                window.URL.revokeObjectURL(url); // Clean up object URL
              })
              .catch((error) => console.error("Download error:", error));
          }}
        >
          Download PDF
        </button>
      ) : (
        <p className="no-pdf">No PDF available</p>
      )}
    </div>
  );
}


function Resources() {
  const [resources, setResources] = useState([]);
  const [pageInfo, setPageInfo] = useState({
    title: "Resources",
    subtitle: "Helpful guides and tips",
    description: "Explore our curated resources to help you in your career journey.",
  });

  const API_URL =
    process.env.NODE_ENV === "production"
      ? process.env.REACT_APP_API_URL_PRODUCTION
      : process.env.REACT_APP_API_URL_LOCAL;

      useEffect(() => {
        axios
          .get(`${API_URL}/api/resources?populate=pdf`)
          .then((response) => {
      
            const data = response.data.data; // Extract resource array
      
            if (!data || !Array.isArray(data)) {
              console.error("Invalid API response structure:", response.data);
              return;
            }
      
            // Map API response to frontend format
            const formattedResources = data.map((item) => ({
              id: item.id || null,
              title: item.title || "Untitled Resource", 
              content:
                item.content || "No content available", 
              pdf:
                item.pdf 
                  ? `${item.pdf}`
                  : null, 
            }));
      
            console.log("Formatted Resources:", formattedResources); 
            setResources(formattedResources);
          })
          .catch((error) => console.error("Error fetching resources:", error));
      }, [API_URL]);
      

  return (
    <div className="App">
      <div className="resources-container pb-5-w px-10-w">
        <header className="resources-header mt-10-w">
          <header className="header">
            <h1>{pageInfo.title}</h1>
          </header>
          <p className="resources-subtitle">{pageInfo.subtitle}</p>
          <p className="resources-description">{pageInfo.description}</p>
        </header>

        <section className="resources-list">
          {resources.length > 0 ? (
            resources.map((resource) => <ResourceItem key={resource.id} {...resource} />)
          ) : (
            <p className="loading-message">No resources available.</p>
          )}
        </section>
      </div>
    </div>
  );
}

export default Resources;
