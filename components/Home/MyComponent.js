"use client";
import { useEffect } from "react";

const MyComponent = () => {
  useEffect(() => {
    // Load the Housecall Pro script
    const script = document.createElement("script");
    script.src =
      "https://online-booking.housecallpro.com/script.js?token=37fd985c21d841b191f2de6753440f99&orgName=EVERCOOL-MECHANICAL";
    script.async = true;
    document.body.appendChild(script);

    // Cleanup function to remove the script when the component unmounts
    return () => {
      document.body.removeChild(script);
    };
  }, []);

  return (
    <div className="">
      <div
        className="widget-efc62f"
        data-lazy-load="true"
        data-title="HCP Online Booking"
        id="1457669495"
      >
        <span onClick={() => HCPWidget.openModal()}>
          <div className="dmWidget button-class">
            <button className="py-3 px-12  relative bg-primaryOrange font-semibold group  overflow-hidden rounded-full text-white">
              Book Online
              <div className="absolute top-0 left-0 w-full h-full translate-x-[-100%] group-hover:translate-x-[0%] ease-linear duration-300 delay-75 flex justify-center items-center rounded-full bg-[#023059]">
                Book Online
              </div>
            </button>
            <span className="iconBg"></span>
          </div>
        </span>
      </div>
    </div>
  );
};

export default MyComponent;
