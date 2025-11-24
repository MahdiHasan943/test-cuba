import Image from "next/image";
import Link from "next/link";
import React from "react";
import { BsBootstrapReboot } from "react-icons/bs";

import {
  BsArrowRightCircleFill,
  BsCompass,
  BsWrench,
  BsEmojiSmile,
  BsAwardFill,
  BsClockHistory,
} from "react-icons/bs";
export const metadata = {
  title: "Google Nest Pro Certified Installer | EverCool Mechanical",
  description:
    "Orlando's trusted experts for professional Nest installations. Ensure your smart home is in safe hands. Contact us today!",
};
const page = () => {
  return (
    <section>
      <div className="bg-gradient-to-r from-[#0b4e9d] via-[#1266cb] to-[#0f85df] ">
        <div className=" grid grid-cols-1 tablet:grid-cols-2 max-w-[1400px] px-4 laptop:px-16 py-10 laptop:py-20 mx-auto w-full  gap-4">
          <div className="flex flex-col justify-center ">
            <p className="text-[25px] laptop:text-[30px] text-[#dcd7d7]">
              Elevating Your Smart Home Experience
            </p>
            <h1 className="text-[#fff] text-[35px] font-extrabold laptop:text-[66px]">
              Google Nest Pro Certified Installer in Orlando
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
              backgroundImage: "url('/images/os2.webp')",
            }}
            aria-label="google nest pro"
          ></div>
        </div>
      </div>
      {/* section two */}
      <div className="bg-gradient-to-r from-[#111] to-[#000] py-10">
        <div className="  max-w-[1400px] px-4 laptop:px-16 py-10 laptop:py-20 mx-auto w-full  gap-20">
          <div className=" text-center">
            <h2 className="text-[#fff] py-4 text-[35px] font-extrabold laptop:text-[66px]">
              Welcome to EverCool's
              <br /> Smart Home Solutions
            </h2>
            <p className="text-[25px] laptop:text-[26px] text-[#fff]">
              Transform your home into a smart and secure oasis with EverCool
              Mechanical's range of Nest products. Designed to enhance
              convenience, comfort, and safety, our smart home solutions
              integrate seamlessly with your lifestyle, providing cutting-edge
              technology and peace of mind at your fingertips.
            </p>
          </div>
        </div>
      </div>
      {/* section3 */}
      <div className="bg-center bg-cover bg-no-repeat w-full h-full">
        <div className="bg-[#111] ">
          <div className="max-w-[1400px]   mx-auto px-4 laptop:px-16 py-10 laptop:16 ">
            <div
              id="blog"
              className="grid max-w-[1000px] mx-auto grid-cols-1 tablet:grid-cols-2 justify-center items-center  gap-x-6 gap-y-10"
            >
              <div className="">
                <Image
                  src={"/images/thermosist.webp"}
                  alt="hvac-image"
                  width={350}
                  height={350}
                  className=" rounded-full mb-4 mx-auto max-w-full"
                />
              </div>
              <div className="">
                <h2 className="text-[32px] text-left laptop:text-[42px] font-bold  text-[#fff]">
                  Nest Thermostat
                </h2>
                <p className="text-[#c2621c] font-bold text-[24px] mb-5">
                  Smart Climate Control: Comfort & Efficiency
                </p>
                <p className="text-[#cfcfcf] max-w-[500px] font-semibold">
                  Experience intelligent climate control with the Nest
                  Thermostat. This innovative device learns your heating and
                  cooling preferences, adjusts settings automatically, and helps
                  you save energy. With remote access via your smartphone, you
                  can manage your home's temperature from anywhere, ensuring
                  comfort and efficiency year-round.
                </p>
              </div>

              {/* 2 */}

              <div className="">
                <h2 className="text-[32px] text-left laptop:text-[42px] font-bold  text-[#fff]">
                  Smoke & CO2 Alarm
                </h2>
                <p className="text-[#c2621c] font-bold text-[24px] mb-5">
                  Effortless Safety: Protect Your Home
                </p>
                <p className="text-[#cfcfcf] max-w-[500px] font-semibold">
                  Protect your loved ones and property with the Nest Smoke and
                  CO2 Alarm. This advanced device detects smoke and carbon
                  monoxide, sends alerts to your phone, and integrates with
                  other Nest products for enhanced safety. With features like
                  voice alerts and self-testing, it provides reliable protection
                  and peace of mind.
                </p>
              </div>
              <div className="">
                <Image
                  src={"/images/nest-protect-1.webp"}
                  alt="hvac-image"
                  width={350}
                  height={350}
                  className=" rounded-full mb-4 mx-auto max-w-full"
                />
              </div>
              {/* 3 */}
              <div className="">
                <Image
                  src={"/images/headaaa.webp"}
                  alt="Nest Door Bell"
                  width={350}
                  height={350}
                  className=" rounded-full mb-4 mx-auto max-w-full"
                />
              </div>
              <div className="">
                <h2 className="text-[32px] text-left laptop:text-[42px] font-bold  text-[#fff]">
                  Nest Door Bell
                </h2>
                <p className="text-[#c2621c] font-bold text-[24px] mb-5">
                  Smart Climate Control: Comfort & EfficiencyStay Connected:
                  Monitor Your Home
                </p>
                <p className="text-[#cfcfcf] max-w-[500px] font-semibold">
                  EKeep an eye on your doorstep with the Nest Doorbell. Offering
                  HD video and two-way audio, this smart doorbell allows you to
                  see and speak to visitors from your smartphone. With motion
                  detection and night vision capabilities, it provides security
                  and convenience whether you're at home or away.
                </p>
              </div>
              {/* 4 */}
              <div className="">
                <h2 className="text-[32px] text-left laptop:text-[42px] font-bold  text-[#fff]">
                  Nest Camera
                </h2>
                <p className="text-[#c2621c] font-bold text-[24px] mb-5">
                  Advanced Security: Monitor Your Property
                </p>
                <p className="text-[#cfcfcf] max-w-[500px] font-semibold">
                  Monitor your home with the Nest Camera. Featuring 24/7 live
                  streaming, HD video, and optional cloud storage, this
                  indoor/outdoor camera keeps you informed of activity around
                  your property. With intelligent alerts and customizable
                  settings, you can stay connected and in control of your home's
                  security.
                </p>
              </div>
              <div className="">
                <Image
                  src={"/images/nest-camera.webp"}
                  alt="Nest Camera"
                  width={350}
                  height={350}
                  className=" rounded-full mb-4 mx-auto max-w-full"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* section4 */}

      <div
        className="bg-center bg-cover bg-no-repeat w-full h-full"
        style={{
          backgroundImage: "url(/images/gnest.webp)",
        }}
      >
        <div className="min-h-[600px] relative py-20">
          <div className="bg-[#fff] opacity-[0.4] absolute top-0 z-10 left-0 h-full w-full"></div>
          <div className="absolute top-0 left-0 z-50 h-full w-full flex justify-center items-center">
            <div className="max-w-[1400px]   mx-auto px-4 laptop:px-16 py-10 laptop:16 ">
              <div className="">
                <h2 className="text-[32px]  laptop:text-[66px] text-[#111] font-extrabold text-center ">
                  Why Choose EverCool Mechanical for your Google Nest Products?
                </h2>
                <p className="text-[#111] text-[20px] max-w-[1000px] mx-auto text-center">
                  At EverCool Mechanical, we're proud to be a Certified Nest
                  Pro, offering expertise and personalized service for your
                  smart home needs. Transform your home with EverCool
                  Mechanical's smart home solutions. Contact us today to learn
                  more about Nest products and how they can elevate your home's
                  comfort, safety, and efficiency. Here's why you should choose
                  us for your Google Nest products:
                </p>
                <Link className="" href="/hvac/#blog">
                  <div className="text-center mt-6 max-w-[200px] mx-auto btn_bg bg-gradient-to-r from-[#d36b1b] to-[#fe9320] rounded-full text-white py-3 px-4  laptop:py-3 laptop:px-6 gap-2">
                    <span className="font-bold text-[13px] laptop:text-[22px]">
                      READ MORE
                    </span>
                  </div>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* section */}

      <div className="bg-gradient-to-r from-[#3b2d22] to-[#c2621c] ">
        <div className="max-w-[1400px]   mx-auto px-4 laptop:px-16 py-10 laptop:16 ">
          <div
            id="blog"
            className="tablet:flex mt-5 justify-center items-center  gap-x-6 gap-y-10"
          >
            <div className="">
              <div className="flex gap-5 tablet:gap-10">
                <BsWrench className="text-[60px] text-[#c2621c]" />

                <div className="">
                  <h3 className="text-[24px] text-left laptop:text-[28px] font-bold  text-[#fff]">
                    Certified Nest Pro Partner:
                  </h3>
                  <p className="text-[20px] text-left max-w-[600px] font-thin text-[#fff]">
                    As a Certified Nest Pro, we have undergone specialized
                    training and certification directly from Google. This
                    ensures that our technicians have the knowledge and skills
                    to recommend, install, and optimize Nest products to meet
                    your specific needs.
                  </p>
                </div>
              </div>
              <div className="flex gap-5 tablet:gap-10">
                <BsEmojiSmile className="text-[60px] text-[#c2621c]" />

                <div className="">
                  <h3 className="text-[24px] text-left laptop:text-[28px] font-bold  text-[#fff]">
                    Expert Installation
                  </h3>
                  <p className="text-[20px] text-left max-w-[600px] font-thin text-[#fff]">
                    Our certified technicians ensure seamless installation and
                    setup of Nest products, maximizing their performance and
                    reliability.
                  </p>
                </div>
              </div>
              <div className="flex gap-5 tablet:gap-10">
                <BsClockHistory className="text-[60px] text-[#c2621c]" />

                <div className="">
                  <h3 className="text-[24px] text-left laptop:text-[28px] font-bold  text-[#fff]">
                    Integration
                  </h3>
                  <p className="text-[20px] text-left max-w-[600px] font-thin text-[#fff]">
                    We offer expert advice on integrating Nest products into
                    your smart home ecosystem, enhancing functionality and
                    convenience.
                  </p>
                </div>
              </div>
              <div className="flex gap-5 tablet:gap-10">
                <BsAwardFill className="text-[60px] text-[#c2621c]" />

                <div className="">
                  <h3 className="text-[24px] text-left laptop:text-[28px] font-bold  text-[#fff]">
                    Peace of Mind
                  </h3>
                  <p className="text-[20px] text-left max-w-[600px] font-thin text-[#fff]">
                    With EverCool Mechanical, you'll enjoy peace of mind knowing
                    your smart home devices are installed correctly and
                    operating smoothly.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default page;
