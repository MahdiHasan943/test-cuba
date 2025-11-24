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
  title: "Whole Home Hot Water Heating System | EverCool Mechanical",
  description:
    "EverCool Mechanical offers premier Whole Home Hot Water Heating Systems in Orlando, FL. Enjoy up to $500 off your installation today. Contact us now! ",
};
const page = () => {
  return (
    <section>
      <div className="bg-gradient-to-r from-[#0b4e9d] via-[#1266cb] to-[#0f85df] ">
        <div className=" grid grid-cols-1 tablet:grid-cols-2 max-w-[1400px] px-4 laptop:px-16 py-10 laptop:py-20 mx-auto w-full  gap-4">
          <div className="flex flex-col justify-center ">
            <p className="text-[25px] laptop:text-[30px] text-[#dcd7d7]">
              Endless Hot Water: Effortless Water Heating
            </p>
            <h1 className="text-[#fff] text-[35px] font-extrabold laptop:text-[66px]">
              Whole Home Hot Water Heating System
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
              backgroundImage: "url('/images/heater.webp')",
            }}
            aria-label="water heating system"
          ></div>
        </div>
      </div>
      {/* section two */}
      <div className="bg-gradient-to-r from-[#3b2d22] to-[#c2621c] py-10">
        <div className="  max-w-[1400px] px-4 laptop:px-16 py-10 laptop:py-20 mx-auto w-full  gap-20">
          <div className=" text-center">
            <h2 className="text-[#fff] text-[35px] font-extrabold laptop:text-[66px]">
              Instant Comfort Water Heating
            </h2>
            <p className="text-[25px] laptop:text-[26px] text-[#fff]">
              Enjoy reliable and efficient hot water throughout your home with
              EverCool Mechanical’s Whole Home Water Heating solutions. Our
              range of water heating systems, including traditional tank and
              modern tankless models, ensures that you have a consistent supply
              of hot water for all your needs. Trust our expert team for
              professional installation, maintenance, and repair services
              tailored to your home’s requirements.
            </p>
          </div>
        </div>
      </div>
      {/* section3 */}
      <div
        className="bg-center z-0   bg-cover bg-no-repeat w-full h-full"
        style={{
          backgroundImage: "url(/images/sarah-water-home-compressor.webp)",
        }}
      >
        <div className="bg-[#fff] h-full pb-[180px] w-full opacity-[0.9] py-20">
          <div className="max-w-[1400px]   mx-auto px-4 laptop:px-16 py-10 laptop:16 ">
            <h2 className="text-[#111] text-[35px] font-extrabold pb-10 laptop:text-[66px]">
              Key Features of Our Water Purification System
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
                      Consistent Hot Water Supply:
                    </h3>
                    <p className="text-[20px] text-left max-w-[400px] font-semibold text-[#111]">
                      Ensure a steady supply of hot water for showers, laundry,
                      dishwashing, and more, enhancing your daily comfort and
                      convenience.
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
                      Energy Efficiency:
                    </h3>
                    <p className="text-[20px] text-left max-w-[400px] font-semibold text-[#111]">
                      Our advanced water heating systems are designed to
                      maximize energy efficiency, reducing your utility bills
                      and environmental impact.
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
                      Longevity and Durability:
                    </h3>
                    <p className="text-[20px] text-left max-w-[400px]  font-semibold text-[#111]">
                      High-quality materials and advanced technology ensure our
                      water heating systems are built to last, providing
                      reliable performance for years to come.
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
                      Advanced Control Systems:
                    </h3>
                    <p className="text-[20px] text-left max-w-[400px] font-semibold text-[#111]">
                      User-friendly controls and smart technology allow you to
                      easily manage and monitor your water heating system for
                      optimal performance.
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
        className="bg-center z-0  relative min-h-[1150px] tablet:min-h-[850px] bg-cover bg-no-repeat w-full h-full"
        style={{
          backgroundImage: "url(/images/big-house.webp)",
        }}
      >
        <div className="bg-gradient-to-l from-[#c2621c] to-footerBottombg  opacity-[0.8] pt-[50px] absolute top-0 left-0 h-full w-full "></div>
        <div className="absolute top-0 h-full w-full left-0 z-50">
          <div className="max-w-[1400px] overflow-hidden  mx-auto px-4 laptop:px-16 py-10 laptop:16 ">
            <h2 className="py-6 text-[24px] laptop:text-[32px]  text-[#fff] font-extrabold text-center ">
              Enhance your home’s water heating with EverCool Mechanical’s Whole
              Home Water Heating solutions. Contact us today to schedule a
              consultation and discover how our advanced water heating systems
              can provide reliable, efficient hot water for your entire
              household.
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
                      Seamless Installation:
                    </h3>
                    <p className="text-[20px] text-left max-w-[600px] font-thin text-[#fff]">
                      Our certified technicians ensure a smooth and efficient
                      installation process, integrating the system seamlessly
                      into your home’s plumbing and electrical.
                    </p>
                  </div>
                </div>
                <div className="flex gap-5 tablet:gap-10">
                  <BsClockHistory className="text-[60px] text-[#c2621c]" />

                  <div className="">
                    <h3 className="text-[24px] text-left laptop:text-[28px] font-bold  text-[#fff]">
                      Ongoing Support:
                    </h3>
                    <p className="text-[20px] text-left max-w-[600px] font-thin text-[#fff]">
                      We provide regular maintenance and support to keep your
                      water heating system functioning, including inspections,
                      repairs, and performance checks.
                    </p>
                  </div>
                </div>
                <div className="flex gap-5 tablet:gap-10">
                  <BsPercent className="text-[60px] text-[#c2621c]" />

                  <div className="">
                    <h3 className="text-[24px] text-left laptop:text-[28px] font-bold  text-[#fff]">
                      Quality Products:
                    </h3>
                    <p className="text-[20px] text-left max-w-[600px] font-thin text-[#fff]">
                      We use only the highest quality products and materials,
                      ensuring your system’s durability and effectiveness.
                    </p>
                  </div>
                </div>
                <div className="flex gap-5 tablet:gap-10">
                  <BsPercent className="text-[60px] text-[#c2621c]" />

                  <div className="">
                    <h3 className="text-[24px] text-left laptop:text-[28px] font-bold  text-[#fff]">
                      Local Expertise:
                    </h3>
                    <p className="text-[20px] text-left max-w-[600px] font-thin text-[#fff]">
                      Serving Orange and Osceola Counties, we understand local
                      water quality challenges and provide tailored solutions to
                      address them.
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
