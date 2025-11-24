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
  BsBoxes,
  BsSpeedometer,
} from "react-icons/bs";
export const metadata = {
  title: "Emergency AC Repair Orlando Florida | EverCool Mehchanical",
  description:
    "Get top-rated emergency AC repair service with EverCool Mechanical in Orlando, FL. Save up to $300 on your service. Call now to book your appointment!",
};
const page = () => {
  return (
    <section>
      <div className="bg-gradient-to-r from-[#0b4e9d] via-[#1266cb] to-[#0f85df] ">
        <div className=" grid grid-cols-1 tablet:grid-cols-2 max-w-[1400px] px-4 laptop:px-16 py-10 laptop:py-20 mx-auto w-full  gap-4">
          <div className="flex flex-col justify-center ">
            <p className="text-[25px] laptop:text-[30px] text-[#dcd7d7]">
              keeeping Your Comfort in Check{" "}
            </p>
            <h1 className="text-[#fff] text-[35px] font-extrabold laptop:text-[66px]">
              24/7 Emergency AC Repair Services in Orlando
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
              backgroundImage: "url('/images/ac-replacement.webp')",
            }}
            aria-label="ac repair"
          ></div>
        </div>
      </div>
      {/* section two */}
      <div className="bg-gradient-to-r from-[#3b2d22] to-[#c2621c] py-10">
        <div className="  max-w-[1400px] px-4 laptop:px-16 py-10 laptop:py-20 mx-auto w-full  gap-20">
          <div className=" text-center">
            <h2 className="text-[#fff] text-[35px] font-extrabold laptop:text-[66px]">
              AC Repair Services
            </h2>
            <p className="text-[25px] laptop:text-[26px] text-[#fff]">
              At EverCool Mechanical, we understand how frustrating it can be
              when your air conditioning system breaks down. That's why we're
              here to provide fast, reliable, and affordable AC repair services
              to get your system back up and running in no time. With years of
              experience and a trusted team of skilled technicians, we're
              equipped to handle any AC repair job, big or small. Stay Cool, be
              Chill and experience EverCool.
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
        aria-label="repairing ac"
      >
        <div className="bg-[#fff] opacity-[0.9] py-20">
          <div className="max-w-[1400px]   mx-auto px-4 laptop:px-16 py-10 laptop:16 ">
            <div
              id="blog"
              className="tablet:flex justify-center  gap-x-6 gap-y-10"
            >
              <div className="">
                <Image
                  src={"/images/5E-ls8cQ-b1e7a161.webp"}
                  alt="repairing ac"
                  width={400}
                  height={500}
                  className="min-h-[280px] mb-4 max-h-[480px] w-full  max-w-full rounded-md"
                />
                <div className="flex gap-5 tablet:gap-10">
                  <div className="">
                    {/* <Image
                      src="/images/service-tools-icon.svg"
                      alt=" Quality Parts"
                      width={60}
                      height={30}
                      className="w-[80px] h-[60px]"
                    /> */}
                    <BsBoxes className="text-[60px] hover:text-[#f17f04] duration-300 delay-75 ease-linear" />
                  </div>
                  <div className="">
                    <h3 className="text-[24px] text-left laptop:text-[28px] font-bold  text-[#111]">
                      Quality Parts
                    </h3>
                    <p className="text-[20px] text-left max-w-[400px] font-thin text-[#111]">
                      We understand that AC repairs can sometimes be unexpected
                      expenses, which is why we strive to keep our pricing fair
                      and competitive. We'll provide you with a transparent and
                      upfront estimate for the cost of repairs before any work
                      begins, so you know exactly what to expect.
                    </p>
                  </div>
                </div>
                <div className="flex gap-5 tablet:gap-10">
                  <div className="">
                    <BsBoxes className="text-[60px] hover:text-[#f17f04] duration-300 delay-75 ease-linear" />
                  </div>

                  <div className="">
                    <h3 className="text-[24px] text-left laptop:text-[28px] font-bold  text-[#111]">
                      Affordable Pricing
                    </h3>
                    <p className="text-[20px] text-left max-w-[400px] font-thin text-[#111]">
                      We understand that AC repairs can sometimes be unexpected
                      expenses, which is why we strive to keep our pricing fair
                      and competitive. We'll provide you with a transparent and
                      upfront estimate for the cost of repairs before any work
                      begins, so you know exactly what to expect.
                    </p>
                  </div>
                </div>
              </div>
              <div className="">
                <h2 className="text-[32px] text-left laptop:text-[42px] font-bold  text-[#111]">
                  Reliable AC Repairs
                </h2>
                <p className="text-[#c2621c] mb-5">
                  Don't let a broken AC system leave you sweating it out in the
                  heat.
                  <br /> Call EverCool Mechanical today for fast, reliable, and
                  affordable AC repairs you can trust.
                </p>

                <div className="flex gap-5 tablet:gap-10">
                  <BsSpeedometer className="text-[60px] hover:text-[#f17f04] duration-300 delay-75 ease-linear" />

                  <div className="">
                    <h3 className="text-[24px] text-left laptop:text-[28px] font-bold  text-[#111]">
                      WATFast and Reliable Repairs
                    </h3>
                    <p className="text-[20px] text-left max-w-[400px] font-thin text-[#111]">
                      When your AC system stops working, you need fast and
                      reliable repairs to restore comfort to your home or
                      business. Our team responds promptly to service calls and
                      works efficiently to diagnose and fix the problem,
                      minimizing downtime and inconvenience.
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
                  <div className="">
                    <h3 className="text-[24px] text-left laptop:text-[28px] font-bold  text-[#111]">
                      Expert Diagnosis
                    </h3>
                    <p className="text-[20px] text-left max-w-[400px] font-thin text-[#111]">
                      Our technicians are trained to diagnose a wide range of AC
                      issues, from mechanical failures to electrical
                      malfunctions and everything in between. Using
                      state-of-the-art diagnostic equipment, we'll pinpoint the
                      root cause of the problem and recommend the best course of
                      action for repair.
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
                    <h3 className="text-[24px] text-left laptop:text-[28px] font-bold  text-[#111]">
                      Comprehensive Repairs
                    </h3>
                    <p className="text-[20px] text-left max-w-[400px] font-thin text-[#111]">
                      Whether your AC system is making strange noises, blowing
                      warm air, or failing to turn on altogether, we have the
                      knowledge and expertise to fix it. From replacing faulty
                      components to repairing refrigerant leaks and more, we
                      will restore your system to optimal performance.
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
          <h2 className="text-[32px] laptop:text-[88px] text-[#fff] font-extrabold text-center ">
            Choose EverCool Mechanical for AC Repairs{" "}
          </h2>
          <div
            id="blog"
            className="tablet:flex mt-5 justify-center items-center  gap-x-6 gap-y-10"
          >
            <div className="">
              <Image
                src={"/images/hvacBlog3.webp"}
                alt="bryant ac repair"
                width={400}
                height={500}
                className="min-h-[280px] mb-4 max-h-[480px] w-full  max-w-full rounded-md"
              />
            </div>
            <div className="">
              <div className="flex gap-5 tablet:gap-10">
                <BsWrench className="text-[60px] text-[#c2621c]" />

                <div className="">
                  <h3 className="text-[24px] text-left laptop:text-[28px] font-bold  text-[#fff]">
                    Expertise and Experience
                  </h3>
                  <p className="text-[20px] text-left max-w-[600px] font-thin text-[#fff]">
                    With years of experience in the HVAC industry, our
                    technicians have seen it all when it comes to AC repairs.
                    You can trust us to have the knowledge and expertise to
                    handle any repair job with precision and professionalism.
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
                    Your satisfaction is our top priority, we go above and
                    beyond to ensure that every repair job is done right the
                    first time. We stand behind our work with a satisfaction
                    guarantee, so you can have peace of mind knowing that your
                    AC system is in good hands.
                  </p>
                </div>
              </div>
              <div className="flex gap-5 tablet:gap-10">
                <BsClockHistory className="text-[60px] text-[#c2621c]" />

                <div className="">
                  <h3 className="text-[24px] text-left laptop:text-[28px] font-bold  text-[#fff]">
                    24/7 Emergency Service
                  </h3>
                  <p className="text-[20px] text-left max-w-[600px] font-thin text-[#fff]">
                    AC emergencies can happen at any time, which is why we offer
                    24/7 emergency repair services to our customers. Whether
                    it's the middle of the night or a holiday weekend, you can
                    count on us to be there when you need us most.
                  </p>
                </div>
              </div>
              <div className="flex gap-5 tablet:gap-10">
                <BsAwardFill className="text-[60px] text-[#c2621c]" />

                <div className="">
                  <h3 className="text-[24px] text-left laptop:text-[28px] font-bold  text-[#fff]">
                    Licensed and Insured
                  </h3>
                  <p className="text-[20px] text-left max-w-[600px] font-thin text-[#fff]">
                    At EverCool Mechanical we are fully licensed and insured for
                    your protection and peace of mind. Our technicians undergo
                    rigorous training and adhere to industry best practices to
                    ensure safe and reliable repairs every time.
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
