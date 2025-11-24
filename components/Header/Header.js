"use client";
import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import {
  BsMailbox2,
  BsFacebook,
  BsTelephone,
  BsInstagram,
  BsYoutube,
  BsPhoneFlip,
  BsChevronDown,
  BsCalculator,
} from "react-icons/bs";
import { motion } from "framer-motion";
import { textVariant2 } from "@/font-utils/motion";
import BookBtn from "../Home/BookBtn";
import ModalBtn from "../Home/ModalBtn";
import BtnPMForT from "../Home/BtnPMForT";

const Header = () => {
  //for phone menu
  const [toggle, setToggle] = useState(false);
  // for hambar and menu_drawer.
  const [active, setActive] = useState("nav__menu");
  const [icon, setIcon] = useState("nav__toggler");
  // console.log(icon, active)
  const navToggle = () => {
    if (active === "nav__menu") {
      setActive("nav__menu nav__active");
    } else setActive("nav__menu");
    // Icon Toggler
    if (icon === "nav__toggler") {
      setIcon("nav__toggler toggle");
    } else setIcon("nav__toggler");
  };

  return (
    <div className="header_new bg-[#fff] pb-2">
      <div className="bg-gradient-to-r mx-auto  py-3 px-4 from-[#e64c00] to-[#f17f04]">
        <span className="text-[13px] smallest:text-[14px] tablet:flex justify-center items-center gap-1 laptop:text-[26px] font-bold inline text-center text-white">
          Claim Your Tax Credit Up To $2,000 On Qualifying HVAC Systems!{" "}
          <BtnPMForT
            text={"CALL NOW TO LEARN MORE."}
            className="underline underline-offset-4 pl-1 tablet:pl-0 underline-[#fff] font-extrabold"
          />
        </span>
      </div>
      <div className="flex py-2 justify-between max-w-[1400px] mx-auto px-4 desktop:px-16 gap-4 items-center">
        <div className="">
          <Link href={"/"}>
            <Image
              src={"/images/logo.png"}
              alt="logo"
              width={120}
              height={120}
            />
          </Link>
        </div>

        <div className="">
          <div className="top flex items-center  gap-4">
            <Link
              className="hidden tablet:block laptop:mr-[40px]"
              target="_blank"
              href={
                "https://www.google.com/search?authuser=1&cs=0&hl=en&sca_esv=5d51b42a17f98a69&output=search&q=EverCool+Mechanical&ludocid=10715205595197662308&lsig=AB86z5XvH_A0hAPtZ2f_nKBLP2FI&kgs=4d0dd43ed62348c4&shndl=-1&shem=lsp,ssim&source=sh/x/loc/act/m4/3#lrd=0x292ead5b2795a365:0x94b40eb79d08e464,1,,,,"
              }
            >
              <Image
                src={"/images/google.webp"}
                alt="logo"
                width={150}
                height={150}
              />
            </Link>
            <Link
              className="block tablet:hidden"
              target="_blank"
              href={
                "https://www.google.com/search?authuser=1&cs=0&hl=en&sca_esv=5d51b42a17f98a69&sxsrf=ADLYWIL71znn2OVJce7YvFTOvRJ2XS3FRg:1718895862568&q=evercool+mechanical+reviews&uds=ADvngMj2S3yS5qYHKixk8GCRzXVwaKGLEYdOqOHaEbCkSkuMvDofgI6fJl95p5LRHZlqladEwOBDlCNuS1JnnNEeAGn6of9tpzuA8QQOsZqvLeO3blUfJ9fxKmmiVjxLl293YS_aVEhfCjyIusAGq2x3S1PSHiAV7DYtBS8LQb6AqAFGywC4Bb1dCG1hz6kK61WbxoUCRjNCQLOBSo6Lbs1wTP5JW8_A2B5yuKP3kroXiSN1eaOloPe-QMMxjZ_mrtgsUoGt8oOQSlDfILDGiApomZbaFzxW5b5tM8vv33MD787Idnl_g1kcJxCYmmQoHXPIYlyu9E4kuodyxIWv3rb7ZoeY-1pV3pZXv7DXVSemHW13XzXlxbQDQrFTqPJatufuLL4OXHbFj4XOkUKPD9R62VQlRsZu7Ey8eYok2OYCXz6QYvE3-_ZKXBZerYKlMueVU6TV8IkicEnDROGseGJbjUboHduIxHF4zbQviBMECHgpxikNeXu6jBSYFv8XyU1X40I7z0Po5PP114hi4lGDhO4k8QIj8Pe2HJRVD94PJkuefB2vpWMQesiMhuluM_5jkA2Urj3DbFqxib3y-lD7heMbpX4Kpw&si=ACC90nwjPmqJHrCEt6ewASzksVFQDX8zco_7MgBaIawvaF4-7j0coqAkQ03Je6rGNwBSuFuhqATzAucdLPjjPPNlHqDtHQ_qyEDNVY76Jx1vWvISllYtMNYJj_4wyn5R3kHxuiCQPYVMg7LH5E8-Jv9IQgOtSizjhg%3D%3D&sa=X&ictx=1&stq=1&lei=9kR0ZqKsIoGjnesPxcuSuAo"
              }
            >
              <Image
                src={"/images/google.webp"}
                alt="logo"
                width={120}
                height={120}
                className=""
              />
            </Link>
            <div className="hidden tablet:block ">
              <div className="">
                <ModalBtn text={"407-698-3471"} />
              </div>
            </div>
            <div className="hidden tablet:block">
              <BookBtn text={"SCHEDULE NOW"} />
            </div>
            <div
              onClick={navToggle}
              className={`${icon} z-[9999999!important] ml-auto`}
            >
              <div className={"line1"}></div>
              <div className="line2"></div>
              <div className="line3"></div>
            </div>
          </div>
          {/* phone menu */}

          <div className="Link pt-2 flex justify-end tablet:justify-start">
            <ul
              className={`flex laptop:ml-[-20px] w-full text-[#fff] laptop:text-[#000] items-center ${active} `}
            >
              <li>
                <Link
                  href={"/"}
                  onClick={() => navToggle()}
                  className="text-[18px]  focus:text-[#d36b1b]  hover:text-[#d36b1b]"
                >
                  Home
                </Link>
              </li>
              <li className="relative group  flex items-center gap-2">
                <Link
                  onClick={() => navToggle()}
                  href={"/hvac"}
                  className="text-[18px] focus:text-[#d36b1b]  hover:text-[#d36b1b] "
                >
                  HVAC
                </Link>
                <BsChevronDown className="text-[#fff] laptop:text-[#000] " />
                <div className="absolute capitalize group   z-[1000000000] h-[340px] mx-auto py-8 top-[14px] tablet:top-[18px] w-[220px] hidden group-hover:block">
                  <motion.div
                    variants={textVariant2}
                    initial="hidden"
                    whileInView="show"
                    className="bg-gradient-to-r from-[#e64c00] to-[#f17f04] laptop:bg-gradient-to-r laptop:from-[#fff] laptop:to-[#fff] ml-[-67px]  h-[320px] w-full min-w-[250px] px-4 py-4 shadow-md"
                  >
                    <div className="w-full px-2 py-[12px]         ">
                      <Link
                        onClick={() => {
                          navToggle();
                        }}
                        href={"/hvac/ac-repair-orlando"}
                        className=" w-full text-[#fff]   laptop:text-[#111] text-[16px]          focus:text-[#d36b1b]  hover:text-[#d36b1b]   focus:font-bold"
                      >
                        AC REPAIRS
                      </Link>
                    </div>
                    <div className="w-full   px-2 py-[12px]      0">
                      <Link
                        onClick={() => {
                          navToggle();
                        }}
                        href={"/hvac/ac-installation-orlando"}
                        className=" w-full text-[#fff]   laptop:text-[#111] text-[16px]          focus:text-[#d36b1b]  hover:text-[#d36b1b]   focus:font-bold"
                      >
                        AC Installation
                      </Link>
                    </div>
                    <div className="w-full   px-2 py-[12px]              ">
                      <Link
                        onClick={() => {
                          navToggle();
                        }}
                        href={"/hvac/ac-maintenance-orlando"}
                        className=" w-full text-[#fff]   laptop:text-[#111] text-[16px]          focus:text-[#d36b1b]  hover:text-[#d36b1b]   focus:font-bold"
                      >
                        AC Maintenance
                      </Link>
                    </div>

                    <div className="w-full   px-2 py-[12px]              ">
                      <Link
                        onClick={() => {
                          navToggle();
                        }}
                        href={"/hvac/ductless-minisplits-orlando"}
                        className=" w-full text-[#fff]   laptop:text-[#111] text-[16px]          focus:text-[#d36b1b]  hover:text-[#d36b1b]   focus:font-bold"
                      >
                        DUCTLESS MINISPLITS
                      </Link>
                    </div>

                    <div className="w-full   px-2 py-[12px]              ">
                      <Link
                        onClick={() => {
                          navToggle();
                        }}
                        href={"/hvac/duct-cleaning-orlando"}
                        className=" w-full text-[#fff]   laptop:text-[#111] text-[16px]          focus:text-[#d36b1b]  hover:text-[#d36b1b]   focus:font-bold"
                      >
                        DUCT CLEANING
                      </Link>
                    </div>

                    <div className="w-full   px-2 py-[12px]              ">
                      <Link
                        onClick={() => {
                          navToggle();
                        }}
                        href={"/hvac/duct-replacement-orlando"}
                        className=" w-full text-[#fff]   laptop:text-[#111] text-[16px]          focus:text-[#d36b1b]  hover:text-[#d36b1b]   focus:font-bold"
                      >
                        DUCT REPLACEMENT
                      </Link>
                    </div>
                  </motion.div>
                </div>
              </li>{" "}
              <li className="relative group  flex items-center gap-2">
                <Link
                  href={"/google"}
                  onClick={() => navToggle()}
                  className="text-[18px] focus:text-[#d36b1b]  hover:text-[#d36b1b]"
                >
                  GOOGLE
                </Link>
                <BsChevronDown className="text-[#fff] laptop:text-[#000] " />
                <div className="absolute capitalize group   z-[1000000000] h-[270px] py-8 top-[14px] tablet:top-[18px] w-[220px] hidden group-hover:block">
                  <motion.div
                    variants={textVariant2}
                    initial="hidden"
                    whileInView="show"
                    className="bg-gradient-to-r from-[#e64c00] to-[#f17f04] laptop:bg-gradient-to-r laptop:from-[#fff] laptop:to-[#fff] ml-[-67px]   h-[250px]  w-full min-w-[250px] px-4 shadow-md   py-4 "
                  >
                    <div className="w-full px-2 py-[12px]         ">
                      <Link
                        onClick={() => {
                          navToggle();
                        }}
                        href={"/google/nest-thermostat"}
                        className=" w-full text-[#fff]  laptop:text-[#111] text-[16px]          focus:text-[#d36b1b]  hover:text-[#d36b1b]   focus:font-bold"
                      >
                        NEST THERMOSTAT
                      </Link>
                    </div>
                    <div className="w-full   px-2 py-[12px]      0">
                      <Link
                        onClick={() => {
                          navToggle();
                        }}
                        href={"/google/nest-protect"}
                        className=" w-full  text-[#fff]  laptop:text-[#111] text-[16px]          focus:text-[#d36b1b]  hover:text-[#d36b1b]   focus:font-bold"
                      >
                        NEST PROTECT
                      </Link>
                    </div>
                    <div className="w-full   px-2 py-[12px]              ">
                      <Link
                        onClick={() => {
                          navToggle();
                        }}
                        href={"/google/nest-doorbell"}
                        className=" w-full text-[#fff]  laptop:text-[#111] text-[16px]          focus:text-[#d36b1b]  hover:text-[#d36b1b]   focus:font-bold"
                      >
                        NEST DOORBELL
                      </Link>
                    </div>

                    <div className="w-full   px-2 py-[12px]              ">
                      <Link
                        onClick={() => {
                          navToggle();
                        }}
                        href={"/google/nest-camera"}
                        className=" w-full text-[#fff]  laptop:text-[#111] text-[16px]          focus:text-[#d36b1b]  hover:text-[#d36b1b]   focus:font-bold"
                      >
                        NEST CAMERA
                      </Link>
                    </div>
                  </motion.div>
                </div>
              </li>{" "}
              <li className="relative group  flex items-center gap-2">
                <Link
                  href={"/water"}
                  onClick={() => navToggle()}
                  className="text-[18px] focus:text-[#d36b1b]  hover:text-[#d36b1b]"
                >
                  WATER
                </Link>
                <BsChevronDown className="text-[#fff] laptop:text-[#000] " />
                <div className="absolute capitalize group   z-[1000000000] h-[270px] py-8 top-[14px] tablet:top-[18px] w-[220px] hidden group-hover:block">
                  <motion.div
                    variants={textVariant2}
                    initial="hidden"
                    whileInView="show"
                    className="bg-gradient-to-r from-[#e64c00] to-[#f17f04] laptop:bg-gradient-to-r laptop:from-[#fff] laptop:to-[#fff] ml-[-67px] h-[250px]  w-full min-w-[250px] px-4 shadow-md   py-4 "
                  >
                    <div className="w-full px-2 py-[12px]         ">
                      <Link
                        onClick={() => {
                          navToggle();
                        }}
                        href={"/water/reverse-osmosis-system"}
                        className=" w-full  text-[#fff]  laptop:text-[#111] text-[16px]          focus:text-[#d36b1b]  hover:text-[#d36b1b]   focus:font-bold"
                      >
                        REVERSE OSMOSIS
                      </Link>
                    </div>
                    <div className="w-full   px-2 py-[12px]      0">
                      <Link
                        onClick={() => {
                          navToggle();
                        }}
                        href={"/water/water-purification-system"}
                        className=" w-full text-[#fff]  laptop:text-[#111] text-[16px]          focus:text-[#d36b1b]  hover:text-[#d36b1b]   focus:font-bold"
                      >
                        WATER PURIFICATION
                      </Link>
                    </div>
                    <div className="w-full   px-2 py-[12px]              ">
                      <Link
                        onClick={() => {
                          navToggle();
                        }}
                        href={"/water/water-softening-system"}
                        className=" w-full  text-[#fff]  laptop:text-[#111] text-[16px]          focus:text-[#d36b1b]  hover:text-[#d36b1b]   focus:font-bold"
                      >
                        WATER SOFTENING
                      </Link>
                    </div>

                    <div className="w-full   px-2 py-[12px]              ">
                      <Link
                        onClick={() => {
                          navToggle();
                        }}
                        href={"/water/water-heating-system"}
                        className=" w-full  text-[#fff]  laptop:text-[#111] text-[16px]          focus:text-[#d36b1b]  hover:text-[#d36b1b]   focus:font-bold"
                      >
                        WATER HEATERS
                      </Link>
                    </div>
                  </motion.div>
                </div>
              </li>{" "}
              <li className="relative group  flex items-center gap-2">
                <Link
                  onClick={() => navToggle()}
                  href={"/specialty"}
                  className="text-[18px]  focus:text-[#d36b1b]  hover:text-[#d36b1b]"
                >
                  SPECIALITY
                </Link>
                <BsChevronDown className="text-[#fff] laptop:text-[#000] " />
                <div className="absolute capitalize group   z-[1000000000] h-[240px] py-8 top-[14px] tablet:top-[18px] w-[220px] hidden group-hover:block">
                  <motion.div
                    variants={textVariant2}
                    initial="hidden"
                    whileInView="show"
                    className="bg-gradient-to-r from-[#e64c00] to-[#f17f04] laptop:bg-gradient-to-r laptop:from-[#fff] laptop:to-[#fff] ml-[-67px]   h-[220px]  w-full min-w-[250px] px-4 shadow-md   py-4 "
                  >
                    <div className="w-full px-2 py-[12px]         ">
                      <Link
                        onClick={() => {
                          navToggle();
                        }}
                        href={"/specialty/commercial-hvac-orlando"}
                        className=" w-full  text-[#fff]  laptop:text-[#111] text-[16px]          focus:text-[#d36b1b]  hover:text-[#d36b1b]   focus:font-bold"
                      >
                        COMMERCIAL HVAC
                      </Link>
                    </div>
                    <div className="w-full   px-2 py-[12px]      0">
                      <Link
                        onClick={() => {
                          navToggle();
                        }}
                        href={"/specialty/Landscape-lighting"}
                        className=" w-full  text-[#fff]  laptop:text-[#111] text-[16px]          focus:text-[#d36b1b]  hover:text-[#d36b1b]   focus:font-bold"
                      >
                        LOW VOLTAGE
                      </Link>
                    </div>
                    <div className="w-full   px-2 py-[12px]              ">
                      <Link
                        onClick={() => {
                          navToggle();
                        }}
                        href={"/specialty/tesla-charger-installer-orlando"}
                        className=" w-full  text-[#fff]  laptop:text-[#111] text-[16px]          focus:text-[#d36b1b]  hover:text-[#d36b1b]   focus:font-bold"
                      >
                        TESLA CHARGER
                      </Link>
                    </div>
                  </motion.div>
                </div>
              </li>{" "}
              <li className="relative group  flex items-center gap-2">
                <Link
                  onClick={() => navToggle()}
                  href={"/about-us"}
                  className="text-[18px] focus:text-[#d36b1b]  hover:text-[#d36b1b] "
                >
                  ABOUT US
                </Link>

                <BsChevronDown className="text-[#fff] laptop:text-[#000] " />
                <div className="absolute capitalize group   z-[1000000000] h-[260px] py-8 top-[14px] tablet:top-[18px] w-[220px] hidden group-hover:block">
                  <motion.div
                    variants={textVariant2}
                    initial="hidden"
                    whileInView="show"
                    className="bg-gradient-to-r from-[#e64c00] to-[#f17f04] laptop:bg-gradient-to-r laptop:from-[#fff] laptop:to-[#fff] ml-[-67px]   h-[240px]  rounded-sm mt-[-8px] w-full min-w-[250px] px-4 shadow-md   py-4 "
                  >
                    <div className="w-full px-2 py-[0px]         ">
                      <Link
                        onClick={() => {
                          navToggle();
                        }}
                        href={"/about-us/contact-us"}
                        className=" w-full  text-[#fff]  laptop:text-[#111] text-[16px]          focus:text-[#d36b1b]  hover:text-[#d36b1b]   focus:font-bold"
                      >
                        CONTACT US
                      </Link>
                    </div>
                    <div className="w-full   px-2 py-[12px]      0">
                      <Link
                        onClick={() => {
                          navToggle();
                        }}
                        href={"/about-us/our-reviews"}
                        className=" w-full  text-[#fff]  laptop:text-[#111] text-[16px]          focus:text-[#d36b1b]  hover:text-[#d36b1b]   focus:font-bold"
                      >
                        OUR REVIEWS
                      </Link>
                    </div>
                    <div className="w-full   px-2 pb-[12px]              ">
                      <Link
                        onClick={() => {
                          navToggle();
                        }}
                        href={"/areas-we-serve"}
                        className=" w-full  text-[#fff]  laptop:text-[#111] text-[16px]      uppercase    focus:text-[#d36b1b]  hover:text-[#d36b1b]   focus:font-bold"
                      >
                        Areas We Serve
                      </Link>
                    </div>

                    <div className="w-full   px-2 py-[6px]              ">
                      <Link
                        onClick={() => {
                          navToggle();
                        }}
                        href={"/about-us/my-discounts"}
                        className=" w-full  text-[#fff]  laptop:text-[#111] text-[16px]          focus:text-[#d36b1b]  hover:text-[#d36b1b]   focus:font-bold"
                      >
                        MY DISCOUNTS
                      </Link>
                    </div>

                    <div className="w-full   px-2 py-[12px]              ">
                      <Link
                        onClick={() => {
                          navToggle();
                        }}
                        href={"/about-us/best-financing"}
                        className=" w-full  text-[#fff]  laptop:text-[#111] text-[16px]          focus:text-[#d36b1b]  hover:text-[#d36b1b]   focus:font-bold"
                      >
                        BEST FINANCING
                      </Link>
                    </div>
                  </motion.div>
                </div>
              </li>
              <li>
                <Link
                  href={"/blog"}
                  onClick={() => navToggle()}
                  className="text-[18px]  focus:text-[#d36b1b]  hover:text-[#d36b1b]"
                >
                  Blog
                </Link>
              </li>
            </ul>

            {/* for hamburger menu icon */}
          </div>
        </div>
      </div>
      <div className="flex  z-[999999999999999999999999999!important] gap-4 justify-center items-center ">
        <div className="block tablet:hidden">
          {/* <Link
            className="flex items-center btn_bg bg-gradient-to-r from-[#d36b1b] to-[#fe9320] rounded-full text-white py-2 px-4  laptop:py-3 laptop:px-14 gap-2"
            href={"tel:407-698-3471"}
          >
            <BsPhoneFlip className="text-[#fff] hover:scale-[1.3] duration-300 delay-100 ease-linear text-[18px]" />
            <span className="font-bold text-[18px] laptop:text-[25px]">
              {" "}
              407-698-3471
            </span>
          </Link> */}
          <ModalBtn text={"407-698-3471"} />
        </div>
        <div className="block tablet:hidden">
          <BookBtn text={"SCHEDULE NOW"} />
        </div>
      </div>
    </div>
  );
};

export default Header;
