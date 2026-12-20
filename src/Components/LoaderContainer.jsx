import React from "react";

const LoaderContainer = () => {
  return (
    <div className="loader-container" role="status" aria-live="polite" aria-label="Loading page content">
      {[0, 1, 2, 3].map((item) => (
        <div className="loader-card" key={item}>
          <div className="shimmer-image" />
          <div className="shimmer-text shimmer-title" />
          <div className="shimmer-text shimmer-description" />
        </div>
      ))}
    </div>
  );
};

export default LoaderContainer;
