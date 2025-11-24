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
  title: "Best Commercial HVAC Services Orlando | EverCool Mechanical",
  description:
    "Discover the best commercial HVAC services in Orlando with EverCool Mechanical. Expert installations and reliable repairs. Contact us today!",
};
const page = () => {
  return (
    <section>
      <div className="bg-gradient-to-r from-[#0b4e9d] via-[#1266cb] to-[#0f85df] ">
        <div className=" grid grid-cols-1 tablet:grid-cols-2 max-w-[1400px] px-4 laptop:px-16 py-10 laptop:py-20 mx-auto w-full  gap-4">
          <div className="flex flex-col justify-center ">
            <p className="text-[25px] laptop:text-[30px] text-[#dcd7d7]">
              Efficient Climate: Control for Your Business
            </p>
            <h1 className="text-[#fff] text-[35px] font-extrabold laptop:text-[66px]">
              Best Commercial HVAC Services in Orlando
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
              backgroundImage: "url('/images/Bryant-Products-1024x858.webp')",
            }}
            aria-label="bryant hvac systems"
          ></div>
        </div>
      </div>
      {/* section two */}
      <div className="bg-gradient-to-r from-[#3b2d22] to-[#c2621c] py-10">
        <div className="  max-w-[1400px] px-4 laptop:px-16 py-10 laptop:py-20 mx-auto w-full  gap-20">
          <div className=" text-center">
            <h2 className="text-[#fff] text-[35px] font-extrabold laptop:text-[66px]">
              Commercial HVAC Solutions
            </h2>
            <p className="text-[25px] laptop:text-[26px] text-[#fff]">
              Optimize your business environment with EverCool Mechanical’s
              comprehensive Commercial HVAC services. We understand that a
              comfortable and well-regulated climate is crucial for productivity
              and customer satisfaction. Our expert team provides tailored
              heating, ventilation, and air conditioning solutions to meet the
              unique needs of commercial spaces in Orange and Osceola Counties.
            </p>
          </div>
        </div>
      </div>
      {/* section3 */}
      <div
        className="bg-center z-0   bg-container bg-no-repeat w-full h-full"
        style={{
          backgroundImage: "url(/50FCQMainImage-1024x552.webp)",
        }}
      >
        <div className="bg-[#fff] h-full pb-[180px] w-full opacity-[0.8] py-20">
          <div className="max-w-[1400px]   mx-auto px-4 laptop:px-16 py-10 laptop:16 ">
            <h2 className="text-[#111] text-[35px] font-extrabold pb-10 laptop:text-[66px]">
              Benefits of Our Commercial HVAC Services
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
                      Energy Efficiency:
                    </h3>
                    <p className="text-[20px] text-left max-w-[400px] font-semibold text-[#111]">
                      Modern, efficient HVAC systems reduce energy consumption,
                      leading to significant cost savings on utility bills.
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
                      Enhanced Comfort:
                    </h3>
                    <p className="text-[20px] text-left max-w-[400px] font-semibold text-[#111]">
                      Maintain optimal indoor temperatures and air quality,
                      ensuring a comfortable environment for employees and
                      customers.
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
                      Reliability and Performance:
                    </h3>
                    <p className="text-[20px] text-left max-w-[400px]  font-semibold text-[#111]">
                      Our high-quality HVAC systems are designed for durability
                      and reliable performance, minimizing downtime and
                      maintenance issues.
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
                      Improved Air Quality:
                    </h3>
                    <p className="text-[20px] text-left max-w-[400px] font-semibold text-[#111]">
                      Advanced filtration systems reduce pollutants and
                      allergens, promoting a healthier indoor environment.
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
        className="bg-center z-0  relative min-h-[1450px] tablet:min-h-[1050px] bg-cover bg-no-repeat w-full h-full"
        style={{
          backgroundImage: "url(/hvac-replacement-usa.webp)",
        }}
      >
        <div className="bg-gradient-to-l from-[#c2621c] to-footerBottombg  opacity-[0.8] pt-[50px] absolute top-0 left-0 h-full w-full "></div>
        <div className="absolute top-0 h-full w-full left-0 z-50">
          <div className="max-w-[1400px] overflow-hidden  mx-auto px-4 laptop:px-16 py-10 laptop:16 ">
            <h2 className="py-6 text-[24px] laptop:text-[32px]  text-[#fff] font-extrabold text-center ">
              Optimize your commercial space with EverCool Mechanical’s expert
              Commercial HVAC services. Contact us today to schedule a
              consultation and discover how our customized heating, ventilation,
              and air conditioning solutions can enhance your business
              environment.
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
                      Office Buildings:
                    </h3>
                    <p className="text-[20px] text-left max-w-[600px] font-thin text-[#fff]">
                      Ensure a comfortable working environment with efficient
                      HVAC systems designed for office spaces.
                    </p>
                  </div>
                </div>
                <div className="flex gap-5 tablet:gap-10">
                  <BsClockHistory className="text-[60px] text-[#c2621c]" />

                  <div className="">
                    <h3 className="text-[24px] text-left laptop:text-[28px] font-bold  text-[#fff]">
                      Retail Stores:
                    </h3>
                    <p className="text-[20px] text-left max-w-[600px] font-thin text-[#fff]">
                      Keep your customers comfortable and enhance their shopping
                      experience with optimal climate control.
                    </p>
                  </div>
                </div>
                <div className="flex gap-5 tablet:gap-10">
                  <BsPercent className="text-[60px] text-[#c2621c]" />

                  <div className="">
                    <h3 className="text-[24px] text-left laptop:text-[28px] font-bold  text-[#fff]">
                      Restaurants and Cafes:
                    </h3>
                    <p className="text-[20px] text-left max-w-[600px] font-thin text-[#fff]">
                      Maintain a pleasant atmosphere for diners and staff with
                      reliable heating and cooling solutions.
                    </p>
                  </div>
                </div>
                <div className="flex gap-5 tablet:gap-10">
                  <BsPercent className="text-[60px] text-[#c2621c]" />

                  <div className="">
                    <h3 className="text-[24px] text-left laptop:text-[28px] font-bold  text-[#fff]">
                      Healthcare Facilities:
                    </h3>
                    <p className="text-[20px] text-left max-w-[600px] font-thin text-[#fff]">
                      Provide a healthy and controlled environment for patients
                      and staff with advanced HVAC systems.
                    </p>
                  </div>
                </div>
                <div className="flex gap-5 tablet:gap-10">
                  <BsPercent className="text-[60px] text-[#c2621c]" />

                  <div className="">
                    <h3 className="text-[24px] text-left laptop:text-[28px] font-bold  text-[#fff]">
                      Industrial and Warehouses:
                    </h3>
                    <p className="text-[20px] text-left max-w-[600px] font-thin text-[#fff]">
                      Ensure proper ventilation and temperature control in large
                      industrial and warehouse spaces for safety and efficiency.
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
