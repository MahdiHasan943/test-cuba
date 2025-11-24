import BannerOther from "@/components/Home/BannerOther";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { BsBootstrapReboot } from "react-icons/bs";

import {
  BsArrowRightCircleFill,
  BsCompass,
  BsPercent,
  BsWrench,
  BsEmojiSmile,
  BsAwardFill,
  BsClockHistory,
} from "react-icons/bs";
export const metadata = {
  title: "Google Nest Protect - Nest Smoke & CO2 Alarm",
  description:
    "EverCool Mechanical offering up to $600 off on Google Nest Protect Smoke & CO2 Alarm smart safety devices for your home. Contact us today!",
};
const page = () => {
  return (
    <section>
      <div className="bg-gradient-to-r from-[#0b4e9d] via-[#1266cb] to-[#0f85df] ">
        <div className=" grid grid-cols-1 tablet:grid-cols-2 max-w-[1400px] px-4 laptop:px-16 py-10 laptop:py-20 mx-auto w-full  gap-4">
          <div className="flex flex-col justify-center ">
            <p className="text-[25px] laptop:text-[30px] text-[#dcd7d7]">
              Effortless Safety: Protect Your Home
            </p>
            <h1 className="text-[#fff] text-[35px] font-extrabold laptop:text-[66px]">
              Google Nest Protect - Nest Smoke & CO2 Alarm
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
              backgroundImage: "url('/images/nest-protec.webp')",
            }}
            aria-label="google nest protect"
          ></div>
        </div>
      </div>
      {/* section two */}
      <div className="bg-gradient-to-r from-[#3b2d22] to-[#c2621c] py-10">
        <div className="  max-w-[1400px] px-4 laptop:px-16 py-10 laptop:py-20 mx-auto w-full  gap-20">
          <div className=" text-center">
            <h2 className="text-[#fff] text-[35px] font-extrabold laptop:text-[66px]">
              Enhance Home Safety with Nest Protect Smoke & CO2 Alarm System
            </h2>
            <p className="text-[25px] laptop:text-[26px] text-[#fff]">
              Ensure the safety of your home with the Nest Smoke & CO2 Alarm,
              available through EverCool Mechanical. This advanced device offers
              reliable detection of smoke and carbon monoxide, providing peace
              of mind and protection for your family and property. With seamless
              integration into your smart home ecosystem and innovative
              features, the Nest Smoke & CO2 Alarm sets a new standard in home
              safety.
            </p>
          </div>
        </div>
      </div>
      {/* section3 */}
      <div
        className="bg-center z-0   bg-cover object-fill bg-no-repeat w-full h-full"
        style={{
          backgroundImage: "url(/images/234529828alt5.webp)",
        }}
      >
        <div className="bg-[#fff] h-full pb-[180px] w-full opacity-[0.6] py-20">
          <div className="max-w-[1400px]   mx-auto px-4 laptop:px-16 py-10 laptop:16 ">
            <h2 className="text-[#111] text-[35px] font-extrabold pb-10 laptop:text-[66px]">
              Key Features of Nest Smoke & CO2 Alarm
            </h2>
            <div
              id="blog"
              className="tablet:flex justify-center  gap-x-6 gap-y-10"
            >
              <div className="">
                <div className="flex gap-5 tablet:gap-10">
                  <BsCompass className="text-[60px]" />

                  <div className="">
                    <h3 className="text-[24px] text-left font-bold laptop:text-[28px]   text-[#111]">
                      Dual Detection
                    </h3>
                    <p className="text-[20px] text-left max-w-[400px] font-semibold text-[#111]">
                      Detects both smoke and carbon monoxide, alerting you to
                      potential hazards in your home.
                    </p>
                  </div>
                </div>
                <div className="flex gap-5 tablet:gap-10">
                  <div className="">
                    <Image
                      src="/images/diagnostic-icon.svg"
                      alt="Diagnosis"
                      width={60}
                      height={30}
                      className="w-[80px] h-[60px]"
                    />
                  </div>
                  <div className=" py-8">
                    <h3 className="text-[24px] font-bold text-left laptop:text-[28px]   text-[#111]">
                      Mobile Alerts
                    </h3>
                    <p className="text-[20px] text-left max-w-[400px] font-semibold text-[#111]">
                      Receive alerts directly to your smartphone in case of
                      emergencies, even when you're away from home.
                    </p>
                  </div>
                </div>
                <div className="flex gap-5 tablet:gap-10">
                  <div className="">
                    <Image
                      src="/images/maintenance-icon.svg"
                      alt="Repairs"
                      width={60}
                      height={30}
                      className="w-[80px] h-[60px]"
                    />
                  </div>
                  <div className="">
                    <h3 className="text-[24px]  text-left laptop:text-[28px] font-bold  text-[#111]">
                      Voice Alerts
                    </h3>
                    <p className="text-[20px] text-left max-w-[400px]  font-semibold text-[#111]">
                      Provides clear, spoken alerts to notify you of the type
                      and location of the danger, enhancing safety awareness.
                    </p>
                  </div>
                </div>
                <div className="flex gap-5 py-10 tablet:gap-10">
                  <div className="">
                    <Image
                      src="/images/maintenance-icon.svg"
                      alt="Repairs"
                      width={60}
                      height={30}
                      className="w-[80px] h-[60px]"
                    />
                  </div>
                  <div className="">
                    <h3 className="text-[24px] text-left laptop:text-[28px] font-bold  text-[#111]">
                      Self-Testing
                    </h3>
                    <p className="text-[20px] text-left max-w-[400px] font-semibold text-[#111]">
                      Regularly tests its own batteries and sensors to ensure
                      reliable operation and peace of mind.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* section4 */}
      <div
        className="bg-center z-0  relative min-h-[1250px] tablet:min-h-[950px] bg-cover bg-no-repeat w-full h-full"
        style={{
          backgroundImage: "url(/images/carbon-monoxide-fb-en.webp)",
        }}
      >
        <div className="bg-gradient-to-l to-[#c2621c] from-footerBottombg  opacity-[0.7] pt-[50px] absolute top-0 left-0 h-full w-full "></div>
        <div className="absolute top-0 h-full w-full left-0 z-50">
          <div className="max-w-[1400px] overflow-hidden  mx-auto px-4 laptop:px-16 py-10 laptop:16 ">
            <h2 className="py-6 text-[24px] laptop:text-[32px]  text-[#fff] font-extrabold text-center ">
              Protect your home and loved ones with the Nest Protect Smoke & CO2
              Alarm from EverCool Mechanical. Contact us today to schedule
              installation and elevate your home's safety with advanced
              detection capabilities.
            </h2>
            <div
              id="blog"
              className="tablet:flex mt-5 justify-center items-center  gap-x-6 gap-y-10"
            >
              <div className=""></div>
              <div className="flex flex-col gap-10">
                <div className="flex gap-5 tablet:gap-10">
                  <BsEmojiSmile className="text-[60px] text-[#c2621c]" />

                  <div className="">
                    <h3 className="text-[24px] text-left laptop:text-[28px] font-bold  text-[#fff]">
                      Certified Nest Pro Partner
                    </h3>
                    <p className="text-[20px] text-left max-w-[600px] font-thin text-[#fff]">
                      EverCool Mechanical is a trusted Certified Nest Pro,
                      ensuring expert installation and integration of Nest
                      products into your home.
                    </p>
                  </div>
                </div>
                <div className="flex gap-5 tablet:gap-10">
                  <BsClockHistory className="text-[60px] text-[#c2621c]" />

                  <div className="">
                    <h3 className="text-[24px] text-left laptop:text-[28px] font-bold  text-[#fff]">
                      Safety & Expertise
                    </h3>
                    <p className="text-[20px] text-left max-w-[600px] font-thin text-[#fff]">
                      Our technicians have the knowledge and experience to
                      recommend and install the right Nest Smoke & CO2 Alarm
                      model for your home's layout and safety needs.
                    </p>
                  </div>
                </div>
                <div className="flex gap-5 tablet:gap-10">
                  <BsPercent className="text-[60px] text-[#c2621c]" />

                  <div className="">
                    <h3 className="text-[24px] text-left laptop:text-[28px] font-bold  text-[#fff]">
                      Professional Installation
                    </h3>
                    <p className="text-[20px] text-left max-w-[600px] font-thin text-[#fff]">
                      We handle every aspect of installation, ensuring proper
                      placement and setup to maximize detection and safety.
                    </p>
                  </div>
                </div>
                <div className="flex gap-5 tablet:gap-10">
                  <BsPercent className="text-[60px] text-[#c2621c]" />

                  <div className="">
                    <h3 className="text-[24px] text-left laptop:text-[28px] font-bold  text-[#fff]">
                      Peace of Mind
                    </h3>
                    <p className="text-[20px] text-left max-w-[600px] font-thin text-[#fff]">
                      With EverCool Mechanical, you can rest assured knowing
                      your home is protected by reliable, state-of-the-art
                      technology.
                    </p>
                  </div>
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
