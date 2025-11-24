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
  title: "Low Voltage Landscape Lighting | EverCool Mechanical",
  description:
    "Orlando residents, transform your home's yard with Low Voltage Landscape Lighting from EverCool Mechanical. Enjoy up to $300 off on installation. Call us today!",
};
const page = () => {
  return (
    <section>
      <div className="bg-gradient-to-r from-[#0b4e9d] via-[#1266cb] to-[#0f85df] ">
        <div className=" grid grid-cols-1 tablet:grid-cols-2 max-w-[1400px] px-4 laptop:px-16 py-10 laptop:py-20 mx-auto w-full  gap-4">
          <div className="flex flex-col justify-center ">
            <p className="text-[25px] laptop:text-[30px] text-[#dcd7d7]">
              Energy Efficiency: Illuminate Your Space
            </p>
            <h1 className="text-[#fff] text-[35px] font-extrabold laptop:text-[66px]">
              Low Voltage Landscape Lighting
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
              backgroundImage: "url('/IMG_2686.webp')",
            }}
            aria-label="Low Voltage Landscape Lighting"
          ></div>
        </div>
      </div>
      {/* section two */}
      <div className="bg-gradient-to-r from-[#3b2d22] to-[#c2621c] py-10">
        <div className="  max-w-[1400px] px-4 laptop:px-16 py-10 laptop:py-20 mx-auto w-full  gap-20">
          <div className=" text-center">
            <h2 className="text-[#fff] text-[35px] font-extrabold laptop:text-[66px]">
              Efficient Low Voltage Lighting
            </h2>
            <p className="text-[25px] laptop:text-[26px] text-[#fff]">
              Enhance the beauty and functionality of your home or business with
              EverCool Mechanical’s Low Voltage Lighting solutions. Perfect for
              both indoor and outdoor applications, low voltage lighting offers
              energy efficiency, increased safety, and versatile design options.
              Trust our expert team to provide tailored lighting solutions that
              elevate and enhance your space.
            </p>
          </div>
        </div>
      </div>
      {/* section3 */}
      <div
        className="bg-center z-0   bg-cover bg-no-repeat w-full h-full"
        style={{
          backgroundImage: "url(/dkkddkd.jpg)",
        }}
      >
        <div className="bg-[#fff] h-full pb-[180px] w-full opacity-[0.9] py-20">
          <div className="max-w-[1400px]   mx-auto px-4 laptop:px-16 py-10 laptop:16 ">
            <h2 className="text-[#111] text-[35px] font-extrabold pb-10 laptop:text-[66px]">
              Benefits of Low Voltage Lighting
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
                      Low voltage lighting uses less power than traditional
                      lighting, helping you save on energy costs while reducing
                      your carbon footprint.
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
                      Increased Safety:
                    </h3>
                    <p className="text-[20px] text-left max-w-[400px] font-semibold text-[#111]">
                      Lower voltage levels reduce the risk of electrical shock
                      and fire hazards, making it a safer option for homes and
                      businesses.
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
                      Versatile Design:
                    </h3>
                    <p className="text-[20px] text-left max-w-[400px]  font-semibold text-[#111]">
                      Ideal for accent lighting, landscape lighting, and more,
                      low voltage lighting offers flexibility to create the
                      perfect ambiance.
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
                      Long Lifespan:
                    </h3>
                    <p className="text-[20px] text-left max-w-[400px] font-semibold text-[#111]">
                      Low voltage lighting systems typically have a longer
                      lifespan, reducing the need for frequent replacements and
                      maintenance.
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
          backgroundImage: "url(/IMG_2687.webp)",
        }}
      >
        <div className="bg-gradient-to-l from-[#c2621c] to-footerBottombg  opacity-[0.8] pt-[50px] absolute top-0 left-0 h-full w-full "></div>
        <div className="absolute top-0 h-full w-full left-0 z-50">
          <div className="max-w-[1400px] overflow-hidden  mx-auto px-4 laptop:px-16 py-10 laptop:16 ">
            <h2 className="py-6 text-[24px] laptop:text-[32px]  text-[#fff] font-extrabold text-center ">
              Illuminate your space with EverCool Mechanical’s expert Low
              Voltage Lighting services. Contact us today to schedule a
              consultation and discover how our energy-efficient lighting
              solutions can transform your home or business.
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
                      Expertise and Experience:
                    </h3>
                    <p className="text-[20px] text-left max-w-[600px] font-thin text-[#fff]">
                      Our team of professionals has extensive knowledge and
                      experience in water softening systems, ensuring top-notch
                      service and advice.
                    </p>
                  </div>
                </div>
                <div className="flex gap-5 tablet:gap-10">
                  <BsClockHistory className="text-[60px] text-[#c2621c]" />

                  <div className="">
                    <h3 className="text-[24px] text-left laptop:text-[28px] font-bold  text-[#fff]">
                      Customer Satisfaction:
                    </h3>
                    <p className="text-[20px] text-left max-w-[600px] font-thin text-[#fff]">
                      We prioritize customer satisfaction, providing
                      personalized solutions and exceptional service to meet
                      your specific needs.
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
                      Local Knowledge:
                    </h3>
                    <p className="text-[20px] text-left max-w-[600px] font-thin text-[#fff]">
                      Serving Orange, Osceola, and Polk counties, we understand
                      local water quality challenges and provide tailored
                      solutions to address them.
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
