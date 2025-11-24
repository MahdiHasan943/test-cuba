"use client";
import { Rubik } from "next/font/google";
import React, { useEffect, useRef } from "react";

const rubik = Rubik({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

const Reviews = () => {
  const iframeContainerRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        const iframe = document.createElement("iframe");
        iframe.src =
          "https://client.housecallpro.com/layouts/reviews/a976beae-f8e2-4b8f-911b-49c196f6c7c7?color=#de801f&font=Rubik";
        iframe.className = "hcp-reviews";
        iframe.style.border = "none";
        iframe.style.width = "100%";
        iframe.style.height = "100%";
        iframe.style.minHeight = "357px";
        iframe.loading = "lazy";
        iframe.style.fontFamily = "Rubik";

        iframeContainerRef.current.appendChild(iframe);
        observer.disconnect(); // Stop observing once the iframe is loaded
      }
    });

    observer.observe(iframeContainerRef.current);

    return () => observer.disconnect();
  }, []);

  return (
    <div
      className={`${rubik.className} w-full review_bg py-[50px] px4 tablet:px-16`}
    >
      <div>
        <h2 className="text-[40px] text-center tablet:text-[80px] text-white">
          OUR REVIEWS
        </h2>
        <p className="text-white text-[22px] text-center">
          WHAT IS OUR LOCAL COMMUNITY SAYING?
        </p>
        <div>
          <div ref={iframeContainerRef} className="max-w-[1000px] mx-auto">
            {/* The iframe will be injected here */}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reviews;
