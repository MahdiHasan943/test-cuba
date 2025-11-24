"use client";
import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";

import { motion } from "framer-motion";
import { textVariant2, textVariant4 } from "@/font-utils/motion";
import {
  BsMailbox2,
  BsFacebook,
  BsTelephone,
  BsInstagram,
  BsYoutube,
  BsPhoneFlip,
} from "react-icons/bs";
import BtnBody from "../Home/BtnBody";
const Footer = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleIncreasez = () => {
    setIsModalOpen(true);
  };

  const handleClose = () => {
    setIsModalOpen(false);
  };
  return (
    <div className={` relative ${isModalOpen ? "formzindex footer__m" : ""}`}>
      {" "}
      <div className="w-full z-[999999999999999999999999999999999!important] bg-[#0b4e9d]">
        <div className="py-20  px-4 max-w-[1400px] tablet:px-16 flex flex-col gap-4 tablet:flex-row  justify-between items-center  mx-auto   ">
          <div className="">
            <h4 className="text-[32px] font-medium text-white">
              Fast & Reliable
            </h4>
            <p className="text-center   text-[22px] text-[#cfcaca]">
              Available 24/7 emergency service
            </p>
          </div>
          <div className="flex   justify-between items-center gap-5">
            {/* <Link
              className="flex items-center btn_bg bg-gradient-to-r from-[#d36b1b] to-[#fe9320] rounded-full text-white  py-3 px-14 gap-2"
              href={"tel:407-698-3471"}
            >
              <BsPhoneFlip className="text-[#fff] hover:scale-[1.3] duration-300 delay-100 ease-linear text-[20px]" />
              <span className="font-bold text-[25px]"> 407-698-3471</span>
            </Link> */}

            <BtnBody
              text={"407-698-3471"}
              handleIncreasez={handleIncreasez}
              handleClose={handleClose}
            />
          </div>
        </div>
      </div>
      <div className="w-full footer_bg mx-auto">
        <motion.div
          variants={textVariant2}
          initial="hidden"
          whileInView="show"
          className="py-10 px-4 max-w-[1400px] mx-auto tablet:px-16 "
        >
          <div className="grid grid-cols-1  tablet:grid-cols-2 desktop:grid-cols-4 gap-12  ">
            <div className="     ">
              <div className="text-[18px]  text-white flex flex-col gap-2 pt-2">
                <Link href={"/"}>
                  <Image
                    src={"/images/flogo.png"}
                    alt="logo"
                    width={120}
                    height={120}
                  />
                </Link>
                <Link href={"/privacy-policy"}>
                  {" "}
                  <p className="   text-[#cfcaca] ">PRIVACY POLICY</p>
                </Link>
                <Link href={"/terms-and-condition"}>
                  {" "}
                  <p className="   text-[#cfcaca] ">TERMS & CONDITION</p>
                </Link>
              </div>
            </div>
            {/* 2 */}
            <div className="     ">
              <div className="text-[18px]  text-white flex flex-col gap-2 pt-2">
                <h4 className="text-[22px] font-semibold">SERVICES</h4>
                <Link href={"/hvac/ac-repair-orlando"}>
                  {" "}
                  <p className="   text-[#cfcaca] ">AC REPAIRS</p>
                </Link>
                <Link href={"/hvac/ac-maintenance-orlando"}>
                  {" "}
                  <p className="   text-[#cfcaca] ">AC MAINTENANCE</p>
                </Link>
                <Link href={"/hvac/ac-installation-orlando"}>
                  {" "}
                  <p className="   text-[#cfcaca] ">AC INSTALLATION</p>
                </Link>
                <Link href={"/hvac/ductless-minisplits-orlandos"}>
                  {" "}
                  <p className="   text-[#cfcaca] ">DUCTLESS MINISPLITS</p>
                </Link>
                <Link href={"/hvac/duct-cleaning-orlando"}>
                  {" "}
                  <p className="   text-[#cfcaca] ">DUCT CLEANING</p>
                </Link>
                <Link href={"/hvac/duct-replacement-orlando"}>
                  {" "}
                  <p className="   text-[#cfcaca] ">DUCT REPLACEME</p>
                </Link>{" "}
              </div>
            </div>
            {/* 3 */}
            <div className="     ">
              <div className="text-[18px]  text-white flex flex-col gap-2 pt-2">
                <h4 className="text-[22px] font-semibold">GOOGLE</h4>
                <Link href={"/google/nest-thermostat"}>
                  {" "}
                  <p className="   text-[#cfcaca] ">NEST THERMOSTAT</p>
                </Link>
                <Link href={"/google/nest-protect"}>
                  {" "}
                  <p className="   text-[#cfcaca] ">NEST PROTECT</p>
                </Link>
                <Link href={"/google/nest-doorbell"}>
                  {" "}
                  <p className="   text-[#cfcaca] ">NEST DOORBELL</p>
                </Link>
                <Link href={"/google/nest-camera"}>
                  {" "}
                  <p className="   text-[#cfcaca] ">NEST CAMERA</p>
                </Link>
              </div>
            </div>
            {/* 4 */}
            <div className="     ">
              <div className="text-[18px]  text-white flex flex-col gap-2 pt-2">
                <h4 className="text-[22px] font-semibold">CONTACT</h4>
                <Link href={"/about-us/contact-us"}>
                  {" "}
                  <p className="   text-[#cfcaca] ">CONTACT US</p>
                </Link>
                <Link href={"/about-us/our-reviews"}>
                  {" "}
                  <p className="   text-[#cfcaca] ">OUR REVIEWS</p>
                </Link>
                <Link href={"/about-us/my-discounts"}>
                  {" "}
                  <p className="   text-[#cfcaca] ">MY DISCOUNTS</p>
                </Link>
                <Link href={"/about-us/best-financing"}>
                  {" "}
                  <p className="   text-[#cfcaca] ">BEST FINANCING</p>
                </Link>
              </div>
            </div>
          </div>
        </motion.div>
        <div className="py-8   border border-[#3b3b3b] border-b-0 border-l-0 border-r-0 px-4 max-w-[1400px] tablet:px-16 flex flex-col-reverse gap-4 tablet:flex-row  justify-between items-center  mx-auto   ">
          <p className="text-center  text-[14px] text-[#cfcaca]">
            P© ALL COPYRIGHTS 2022 BY COMPANY.COM
          </p>
          <div className="flex   justify-between items-center gap-5">
            <Link href={"https://www.facebook.com/evercoolair"}>
              <BsFacebook className="text-[#fff] hover:scale-[1.3] duration-300 delay-100 ease-linear text-[22px]" />
            </Link>

            <Link href={"https://www.instagram.com/evercoolmechanical/"}>
              <BsInstagram className="text-[#fff] hover:scale-[1.3] duration-300 delay-100 ease-linear text-[22px]" />
            </Link>

            <Link href={"https://www.youtube.com/watch?v=eG7THuN9-Ks"}>
              <BsYoutube className="text-[#fff] hover:scale-[1.3] duration-300 delay-100 ease-linear text-[22px]" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Footer;
