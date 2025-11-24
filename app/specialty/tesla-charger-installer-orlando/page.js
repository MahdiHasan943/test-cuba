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
  title: "Best Tesla Charger Installer in Orlando | EverCool Mechanical",
  description:
    "Looking for the Best Tesla Charger Installer in Orlando? EverCool Mechanical provides expert installation services with up to $400 savings. Book now!!",
};
const page = () => {
  return (
    <section>
      <div className="bg-gradient-to-r from-[#0b4e9d] via-[#1266cb] to-[#0f85df] ">
        <div className=" grid grid-cols-1 tablet:grid-cols-2 max-w-[1400px] px-4 laptop:px-16 py-10 laptop:py-20 mx-auto w-full  gap-4">
          <div className="flex flex-col justify-center ">
            <p className="text-[25px] laptop:text-[30px] text-[#dcd7d7]">
              Renewable Energy: Power Your Journey{" "}
            </p>
            <h1 className="text-[#fff] text-[35px] font-extrabold laptop:text-[66px]">
              Best Tesla Charger Installer in Orlando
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
              backgroundImage: "url('/HomeCharging_SocialImage.webp')",
            }}
            aria-label="tesla charger"
          ></div>
        </div>
      </div>
      {/* section two */}
      <div className="bg-gradient-to-r from-[#3b2d22] to-[#c2621c] py-10">
        <div className="  max-w-[1400px] px-4 laptop:px-16 py-10 laptop:py-20 mx-auto w-full  gap-20">
          <div className=" text-center">
            <h2 className="text-[#fff] text-[35px] font-extrabold laptop:text-[66px]">
              Innovative Tesla Chargers
            </h2>
            <p className="text-[25px] laptop:text-[26px] text-[#fff]">
              Experience the convenience and efficiency of home charging with
              EverCool Mechanical's professional Tesla Charger installation
              services. As electric vehicles become increasingly popular, having
              a reliable and fast charging solution at home is essential. Our
              certified technicians ensure seamless installation and optimal
              performance of your Tesla Charger, making it easy to power your
              journey.
            </p>
          </div>
        </div>
      </div>
      {/* section3 */}
      <div
        className="bg-center z-0   bg-cover bg-no-repeat w-full h-full"
        style={{
          backgroundImage: "url(/download.webp)",
        }}
      >
        <div className="bg-[#fff] h-full pb-[0px] w-full opacity-[0.8] py-20">
          <div className="max-w-[1400px]   mx-auto px-4 laptop:px-16 py-10 laptop:16 ">
            <h2 className="text-[#111] text-center text-[35px] font-extrabold pb-10 laptop:text-[66px]">
              Benefits of Installing a Tesla Charger at Home
            </h2>
            <div
              id="blog"
              className="tablet:flex justify-center  gap-x-6 gap-y-10"
            >
              <div className="">
                <div className="flex items-center justify-center gap-5 tablet:gap-10">
                  <BsCompass className="text-[60px]" />

                  <div className="">
                    <h3 className="text-[24px] text-left font-bold laptop:text-[28px]   text-[#111]">
                      Convenience:
                    </h3>
                    <p className="text-[20px] text-left max-w-[400px] font-semibold text-[#111]">
                      Charge your Tesla at home overnight and wake up to a full
                      battery, ready for the day.
                    </p>
                  </div>
                </div>
                <div className="flex gap-5 items-center tablet:gap-10">
                  <div className="py-8">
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
                      Fast Charging:
                    </h3>
                    <p className="text-[20px] text-left max-w-[400px] font-semibold text-[#111]">
                      Our Tesla Chargers offer high-speed charging,
                      significantly reducing the time needed to recharge your
                      vehicle compared to standard outlets.
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-5 tablet:gap-10">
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
                      Cost-Effective:
                    </h3>
                    <p className="text-[20px] text-left max-w-[400px]  font-semibold text-[#111]">
                      Home charging is more cost-effective than public charging
                      stations, helping you save money in the long run.
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-5 py-10 tablet:gap-10">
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
                      Increase Home Value:
                    </h3>
                    <p className="text-[20px] text-left max-w-[400px] font-semibold text-[#111]">
                      Adding a Tesla Charger can increase the value of your
                      home, making it more attractive to potential buyers.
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
          backgroundImage: "url(/Pluses-and-Minus-Tesla-EV-Wall-Charger.webp)",
        }}
      >
        <div className="bg-gradient-to-l from-[#c2621c] to-footerBottombg  opacity-[0.8] pt-[50px] absolute top-0 left-0 h-full w-full "></div>
        <div className="absolute top-0 h-full w-full left-0 z-50">
          <div className="max-w-[1400px] overflow-hidden  mx-auto px-4 laptop:px-16 py-10 laptop:16 ">
            <h2 className="py-6 text-[24px] laptop:text-[32px]  text-[#fff] font-extrabold text-center ">
              Transform your home charging experience with EverCool Mechanical’s
              professional Tesla Charger installation services. Contact us today
              to schedule a consultation and take the first step towards
              efficient and convenient home charging for your Tesla.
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
                      Our team of certified technicians is trained to install
                      Tesla Chargers safely and efficiently, ensuring optimal
                      performance.
                    </p>
                  </div>
                </div>
                <div className="flex gap-5 tablet:gap-10">
                  <BsClockHistory className="text-[60px] text-[#c2621c]" />

                  <div className="">
                    <h3 className="text-[24px] text-left laptop:text-[28px] font-bold  text-[#fff]">
                      Customized Solutions:
                    </h3>
                    <p className="text-[20px] text-left max-w-[600px] font-thin text-[#fff]">
                      We assess your home's electrical system and recommend the
                      best installation options to meet your specific needs.
                    </p>
                  </div>
                </div>
                <div className="flex gap-5 tablet:gap-10">
                  <BsPercent className="text-[60px] text-[#c2621c]" />

                  <div className="">
                    <h3 className="text-[24px] text-left laptop:text-[28px] font-bold  text-[#fff]">
                      Quality and Safety:
                    </h3>
                    <p className="text-[20px] text-left max-w-[600px] font-thin text-[#fff]">
                      We use high-quality materials and follow industry
                      standards to ensure a safe and reliable installation.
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
                      Serving Orange and Osceola counties, we understand the
                      local electrical codes and requirements, providing you
                      with a hassle-free installation process.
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
