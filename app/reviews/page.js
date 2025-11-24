"use client";
import { useEffect } from "react";

const Reviews = () => {
  useEffect(() => {
    const script = document.createElement("script");
    script.src = "//sites.yext.com/344069-reviews.js";
    script.type = "text/javascript";
    script.async = true;

    script.onload = () => {
      console.log("Script loaded successfully");
      // Ensure that any necessary initialization is done here
    };

    script.onerror = () => {
      console.error("Script failed to load");
    };

    const container = document.getElementById("yext-reviews-container");
    if (container) {
      container.appendChild(script);
    }

    return () => {
      if (container) {
        container.removeChild(script);
      }
    };
  }, []);

  return (
    <div
      className="bg-gradient-to-r from-blue-500 to-purple-500 h-[160px] w-full flex justify-center items-center"
      id="yext-reviews-container"
    ></div>
  );
};

export default Reviews;
