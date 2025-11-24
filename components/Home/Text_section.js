"use client";
import Link from "next/link";
import React, { useState } from "react";
import BtnMForNumber from "./BtnMForNumber";
import { motion } from "framer-motion";
import { textVariant2 } from "@/font-utils/motion";
const Text_section = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleIncreasez = () => {
    setIsModalOpen(true);
  };

  const handleClose = () => {
    setIsModalOpen(false);
  };
  return (
    <>
      <div
        className={`relative  ${
          isModalOpen ? "formzindex footer__m" : ""
        } min-h-[40vh] relative mx-auto px-6 z-0 py-10 tablet:py-20 bg-[#fff] w-full`}
      >
        <motion.h2
          variants={textVariant2}
          initial="hidden"
          whileInView="show"
          className="text-center text-[38px] tablet:text-[60px] font-bold"
        >
          Expert Air Conditioning &
          <br className="hidden tablet:block" /> Heating and Water Filtration
        </motion.h2>
        <p className="text-[18px] pt-2 pb-6 tablet:text-[25px] font-thin text-[#000000] max-w-[1300px] mx-auto text-center">
          From precise HVAC installations, repairs and maintenance solutions to
          innovative Google Nest thermostats, and efficient water filtration
          systems, EverCool Mechanical is committed to enhancing your comfort
          and convenience. <br /> As your premier HVAC contractor serving
          Orange, Osceola, and Polk Counties, we are dedicated to providing
          top-notch heating, ventilation, and air conditioning services for both
          residential and commercial properties <br /> Discover the excellence
          and expertise we bring to every project, ensuring optimal and energy
          efficient indoor climate control and sustainable water purification.
          Explore, experience, and envision your space transformed with our
          comprehensive home comfort solutions.
        </p>
        <div className="mx-auto">
          <span className="text-[30px]   font-bold tablet:flex justify-center items-center gap-1 tablet:text-[32px]  text-[#000000] max-w-[1300px] mx-auto text-center">
            Call Now{" "}
            <span className="text-[#e64d06]">
              {" "}
              <BtnMForNumber
                text="407-698-3471"
                className="text-[#e64d06]"
                handleIncreasez={handleIncreasez}
                handleClose={handleClose}
              />{" "}
            </span>
            to schedule your FREE inspection in today!
          </span>
        </div>
      </div>

      <div className="bg_banner1 relative h-[500px]  w-full">
        <div className="absolute top-0 left-0 z-0 w-full h-full bg-[#000] opacity-[0.8]">
          <div className="absolute top-0 left-0 z-50 w-full h-full flex flex-col gap-8 items-center justify-center">
            <h3 className="text-center text-[40px] laptop:text-[65px] font-bold text-[#fff] ">
              Comfort Cooling Solutions In Partnership With <br /> Google
              Innovative Technology
            </h3>
            <Link href="/google">
              <div className="text-center  max-w-[300px] mx-auto btn_bg bg-gradient-to-r from-[#d36b1b] to-[#fe9320] rounded-full text-white py-2 px-6 laptop:py-4 laptop:px-16 gap-2 cursor-pointer">
                <span className="font-bold text-[13px] laptop:text-[22px]">
                  READ MORE<span className="sr-only"> about our services</span>
                </span>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default Text_section;
