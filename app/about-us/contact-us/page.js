import ContactForm from "@/components/Home/Contact";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { BsBootstrapReboot } from "react-icons/bs";

import {
  BsArrowRightCircleFill,
  BsCompass,
  BsWrench,
  BsPercent,
  BsEmojiSmile,
  BsAwardFill,
  BsClockHistory,
} from "react-icons/bs";
export const metadata = {
  title: "Contact Us EverCool Mechanical",
  description: "Contact Us EverCool Mechanical",
};
const page = () => {
  return (
    <section>
      <div className="bg-gradient-to-r from-[#0b4e9d] via-[#1266cb] to-[#0f85df] ">
        <div className=" grid grid-cols-1 tablet:grid-cols-2 max-w-[1400px] px-4 laptop:px-16 py-10 laptop:py-20 mx-auto w-full  gap-4">
          <div className="flex flex-col justify-center ">
            <p className="text-[25px] laptop:text-[30px] text-[#dcd7d7]">
              Experience Evercool Mechanical
            </p>
            <h1 className="text-[#fff] text-[35px] font-extrabold laptop:text-[66px]">
              Contact EverCool Mechanical
            </h1>
            <Link className="" href="/hvac/#blog">
              <div className="text-center mt-6 max-w-[200px] btn_bg bg-gradient-to-r from-[#d36b1b] to-[#fe9320] rounded-full text-white py-3 px-4  laptop:py-3 laptop:px-6 gap-2">
                <span className="font-bold text-[13px] laptop:text-[22px]">
                  READ MORE
                </span>
              </div>
            </Link>
          </div>
          <div
            className="bg-center bg-cover bg-no-repeat w-full rounded-md min-h-[280px] mt-5 tablet:mt-0 laptop:min-h-[500px]"
            style={{
              backgroundImage: "url('/images/EverCool Mechanical.webp')",
            }}
            aria-label="Water heating system"
          ></div>
        </div>
      </div>
      {/* section two */}
      <div className="bg-gradient-to-r from-[#332924] to-[#111] py-10">
        <div className="  max-w-[1400px] px-4 laptop:px-16 py-10 laptop:py-20 mx-auto w-full  gap-20">
          <div className=" text-center">
            <h2 className="text-[#fff] py-4 text-[35px] font-extrabold laptop:text-[66px]">
              Geet In Touch
            </h2>
            <p className="text-[25px] laptop:text-[26px] text-[#fff]">
              We are here to help with all your HVAC and specialty mechanical
              service needs. Whether you need installation, repair, maintenance,
              or have a question about our services, our friendly and
              knowledgeable team is ready to assist you. Reach out to us today
              and experience the EverCool Mechanical difference.
            </p>
          </div>
        </div>
      </div>
      {/* section3 */}
      <div className="px-4 max-w-[1400px] mx-auto desktop:px-16 py-10">
        <h2 className="text-[#111] pb-10 text-center text-[35px] font-extrabold laptop:text-[86px]">
          Contact Us
        </h2>
        <div className="grid grid-cols-1 laptop:grid-cols-2 items-center ">
          <div className="">
            <div style={{ width: "100%", height: "400px" }}>
              <iframe
                src="https://www.google.com/maps/embed/v1/place?key=AIzaSyCcywKcxXeMZiMwLDcLgyEnNglcLOyB_qw&q=Wall+Street&zoom=15"
                title="map"
                style={{
                  border: 0,
                  width: "100%",
                  height: "100%",
                }}
                allowFullScreen=""
                loading="lazy"
              ></iframe>
            </div>
          </div>
          <div className="">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
};

export default page;
