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
  title: "Duct Repair & Replacement Orlando | EverCool Mechanical",
  description:
    "Save up to $600 on duct replacements. Experience the best duct repair services in Orlando, FL with EverCool Mechanical. Contact us today!",
};
const page = () => {
  return (
    <section>
      <div className="bg-gradient-to-r from-[#0b4e9d] via-[#1266cb] to-[#0f85df] ">
        <div className=" grid grid-cols-1 tablet:grid-cols-2 max-w-[1400px] px-4 laptop:px-16 py-10 laptop:py-20 mx-auto w-full  gap-4">
          <div className="flex flex-col justify-center ">
            <p className="text-[25px] laptop:text-[30px] text-[#dcd7d7]">
              Renew Your Indoor Air Quality and experience
            </p>
            <h1 className="text-[#fff] text-[35px] font-extrabold laptop:text-[66px]">
              Orlando's Trusted Duct Repair & Replacement Services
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
              backgroundImage: "url('/images/hvax6.webp')",
            }}
            aria-label="duct replacement "
          ></div>
        </div>
      </div>
      {/* section two */}
      <div className="bg-gradient-to-r from-[#3b2d22] to-[#c2621c] py-10">
        <div className="  max-w-[1400px] px-4 laptop:px-16 py-10 laptop:py-20 mx-auto w-full  gap-20">
          <div className=" text-center">
            <h2 className="text-[#fff] text-[35px] font-extrabold laptop:text-[66px]">
              Expert Air Ductwork Replacement
            </h2>
            <p className="text-[25px] laptop:text-[26px] text-[#fff]">
              Ensure optimal energy efficiency and indoor comfort with
              professional ductwork replacement and attic insulation services
              from EverCool Mechanical. Over time, aging or damaged ductwork can
              lead to air leaks, poor airflow, and increased energy bills. Our
              expert technicians specialize in assessing and upgrading your
              ductwork and attic insulation to improve efficiency, enhance
              indoor air quality, and reduce energy costs.
            </p>
          </div>
        </div>
      </div>
      {/* section3 */}
      <div
        className="bg-center bg-cover bg-no-repeat w-full h-full"
        style={{
          backgroundImage: "url(/images/image.webp)",
        }}
      >
        <div className="bg-[#fff] opacity-[0.9] py-20">
          <div className="max-w-[1400px]   mx-auto px-4 laptop:px-16 py-10 laptop:16 ">
            <div className=" text-center pb-10">
              <h2 className="text-[#111] text-[35px] font-extrabold laptop:text-[66px]">
                Why Choose Ductwork Replacement?{" "}
              </h2>
              <p className="text-[25px] laptop:text-[26px] text-[#111]">
                Upgrading to new, properly sealed ductwork and adding quality
                attic insulation can significantly reduce energy loss, lowering
                your heating and cooling costs. Properly sealed ducts and
                adequate attic insulation help maintain consistent temperatures
                throughout your home or business. New ductwork and insulation
                can help prevent allergens, dust, and pollutants from entering
                your living or working space, improving overall indoor air
                quality.
              </p>
            </div>
            <div
              id="blog"
              className="tablet:flex justify-center  gap-x-6 gap-y-10"
            >
              <div className="">
                <Image
                  src={"/images/Hous2.webp"}
                  alt="hvac-image"
                  width={400}
                  height={500}
                  className="min-h-[280px] mb-4 max-h-[480px] w-full  max-w-full rounded-md"
                />
                <div className="flex gap-5 tablet:gap-10">
                  <div className="">
                    <Image
                      src="/images/service-tools-icon.svg"
                      alt=" Quality Parts"
                      width={60}
                      height={30}
                      className="w-[80px] h-[60px]"
                    />
                  </div>
                  <div className="">
                    <h3 className="text-[24px] text-left laptop:text-[28px] font-bold  text-[#111]">
                      Attic Insulation
                    </h3>
                    <p className="text-[20px] text-left max-w-[400px] font-thin text-[#111]">
                      Proper attic insulation is crucial for maintaining indoor
                      comfort and reducing energy costs. We offer professional
                      installation to keep your home or business cooler in the
                      summer and warmer in the winter.
                    </p>
                  </div>
                </div>
                <div className="flex gap-5 tablet:gap-10">
                  <div className="">
                    <Image
                      src="/images/service-tools-icon.svg"
                      alt=" Quality Parts"
                      width={60}
                      height={30}
                      className="w-[80px] h-[60px]"
                    />
                  </div>

                  <div className="">
                    <h3 className="text-[24px] text-left laptop:text-[28px] font-bold  text-[#111]">
                      Sealing and Insulation
                    </h3>
                    <p className="text-[20px] text-left max-w-[400px] font-thin text-[#111]">
                      We'll seal and insulate your ductwork properly to prevent
                      air leaks and improve the overall efficiency of your HVAC
                      system.
                    </p>
                  </div>
                </div>
              </div>
              <div className="">
                <h2 className="text-[32px] text-left laptop:text-[42px] font-bold  text-[#111]">
                  Ductwork Benefits
                </h2>
                <p className="text-[#c2621c] text-[20px] mb-5">
                  Ready to improve your home or business's energy efficiency and
                  <br />
                  indoor comfort? Contact EverCool Mechanical today to schedule{" "}
                  <br /> your ductwork replacement and attic insulation service.{" "}
                  <br /> Our team is committed to delivering superior results
                  <br />
                  and helping you achieve a more comfortable <br /> and
                  efficient living or working environment.
                </p>

                <div className="flex mt-20 gap-5 tablet:gap-10">
                  <BsCompass className="text-[60px]" />

                  <div className="">
                    <h3 className="text-[24px] text-left laptop:text-[28px] font-bold  text-[#111]">
                      Ductwork Assessment
                    </h3>
                    <p className="text-[20px] text-left max-w-[400px] font-thin text-[#111]">
                      Our technicians will conduct a thorough assessment of your
                      current ductwork system to identify any leaks, gaps, or
                      areas of concern.
                    </p>
                  </div>
                </div>
                <div className="flex mt-10 gap-5 tablet:gap-10">
                  <div className="">
                    <Image
                      src="/images/diagnostic-icon.svg"
                      alt="Diagnosis"
                      width={60}
                      height={30}
                      className="w-[80px] h-[60px]"
                    />
                  </div>
                  <div className="">
                    <h3 className="text-[24px] text-left laptop:text-[28px] font-bold  text-[#111]">
                      Duct Replacement
                    </h3>
                    <p className="text-[20px] text-left max-w-[400px] font-thin text-[#111]">
                      If your ductwork is outdated, damaged, or inefficient,
                      we'll recommend and install new ductwork that meets
                      current industry standards for efficiency and performance.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* section4 */}

      <div className="bg-gradient-to-r from-[#3b2d22] to-[#c2621c] ">
        <div className="max-w-[1400px]   mx-auto px-4 laptop:px-16 py-10 laptop:16 ">
          <h2 className="text-[32px] laptop:text-[66px] text-[#fff] font-extrabold text-center ">
            Schedule Your Ductwork Replacement and Attic Insulation Service
            Today
          </h2>
          <div
            id="blog"
            className="tablet:flex mt-5 justify-center items-center  gap-x-6 gap-y-10"
          >
            <div className="">
              <Image
                src={"/images/ducts.webp"}
                alt="hvac-image"
                width={400}
                height={500}
                className="min-h-[280px] mb-4 max-h-[480px] w-full  max-w-full rounded-md"
              />
            </div>
            <div className="flex flex-col gap-10">
              <div className="flex gap-5 tablet:gap-10">
                <BsWrench className="text-[60px] text-[#c2621c]" />

                <div className="">
                  <h3 className="text-[24px] text-left laptop:text-[28px] font-bold  text-[#fff]">
                    Expertise and Experience
                  </h3>
                  <p className="text-[20px] text-left max-w-[600px] font-thin text-[#fff]">
                    Our skilled technicians have the training and expertise to
                    perform duct cleaning safely and effectively, adhering to
                    industry standards and best practices.
                  </p>
                </div>
              </div>
              <div className="flex gap-5 tablet:gap-10">
                <BsEmojiSmile className="text-[60px] text-[#c2621c]" />

                <div className="">
                  <h3 className="text-[24px] text-left laptop:text-[28px] font-bold  text-[#fff]">
                    Satisfaction Guaranteed
                  </h3>
                  <p className="text-[20px] text-left max-w-[600px] font-thin text-[#fff]">
                    Your satisfaction is our priority. We strive to deliver
                    exceptional service and ensure that your duct cleaning
                    experience with us is positive and hassle-free.
                  </p>
                </div>
              </div>
              <div className="flex gap-5 tablet:gap-10">
                <BsClockHistory className="text-[60px] text-[#c2621c]" />

                <div className="">
                  <h3 className="text-[24px] text-left laptop:text-[28px] font-bold  text-[#fff]">
                    Transparent Pricing
                  </h3>
                  <p className="text-[20px] text-left max-w-[600px] font-thin text-[#fff]">
                    We believe in transparent pricing and will provide you with
                    a detailed estimate for your duct cleaning service upfront,
                    so you know exactly what to expect.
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
