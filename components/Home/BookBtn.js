"use client";
import { useEffect } from "react";
import {
  BsMailbox2,
  BsFacebook,
  BsTelephone,
  BsInstagram,
  BsYoutube,
  BsPhoneFlip,
  BsChevronDown,
  BsXLg,
  BsCalculator,
} from "react-icons/bs";
const BookBtn = ({ text, className }) => {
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
          <div className="dmWidget flex items-center justify-center btn_bg bg-gradient-to-r from-[#d36b1b] to-[#fe9320] rounded-full  transition duration-300 text-white py-2 px-3  laptop:py-2 laptop:px-6 gap-2">
            <BsCalculator className="text-[#fff] mb-[-5px] hover:scale-[1.3] duration-300 delay-100 ease-linear text-[18px]" />
            <span className="font-semibold taptop:font-bold text-[13px] laptop:text-[22px]">
              {text}
            </span>
          </div>
        </span>
      </div>
    </div>
  );
};

export default BookBtn;
