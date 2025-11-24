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
  title: "Best AC Maintenance Services Orlando | EverCool Mechanical",
  description:
    "Get professional AC maintenance and save up to $200 in Orlando, Florida. Keep your home cool and comfortable with EverCool Mechanical. Contact us today!",
};
const page = () => {
  return (
    <section>
      <div className="bg-gradient-to-r from-[#0b4e9d] via-[#1266cb] to-[#0f85df] ">
        <div className=" grid grid-cols-1 tablet:grid-cols-2 max-w-[1400px] px-4 laptop:px-16 py-10 laptop:py-20 mx-auto w-full  gap-4">
          <div className="flex flex-col justify-center ">
            <p className="text-[25px] laptop:text-[30px] text-[#dcd7d7]">
              Optimizing and COMPREHENSIVE Comfort
            </p>
            <h1 className="text-[#fff] text-[35px] font-extrabold laptop:text-[66px]">
              Best AC Maintenance Services in Orlando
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
              backgroundImage:
                "url('/images/bryant_dealer_furnace_basement_faraway.webp')",
            }}
            aria-label="bryant ac maintenance "
          ></div>
        </div>
      </div>
      {/* section two */}
      <div className="bg-gradient-to-r from-[#3b2d22] to-[#c2621c] py-10">
        <div className="  max-w-[1400px] px-4 laptop:px-16 py-10 laptop:py-20 mx-auto w-full  gap-20">
          <div className=" text-center">
            <h2 className="text-[#fff] text-[35px] font-extrabold laptop:text-[66px]">
              ACAC Maintenance & Tune-up
            </h2>
            <p className="text-[25px] laptop:text-[26px] text-[#fff]">
              Regular and routine maintenance is essential for keeping your air
              conditioning system running smoothly and efficiently. At EverCool
              Mechanical, we offer comprehensive AC maintenance services
              designed to prolong the lifespan of your system, prevent costly
              breakdowns, and ensure optimal performance year-round. With our
              expert technicians and commitment to excellence, you can trust us
              to keep your AC system in top condition.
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
        aria-label="bryant ac tune up"
      >
        <div className="bg-[#fff] opacity-[0.9] py-20">
          <div className="max-w-[1400px]   mx-auto px-4 laptop:px-16 py-10 laptop:16 ">
            <div
              id="blog"
              className="tablet:flex justify-center  gap-x-6 gap-y-10"
            >
              <div className="">
                <Image
                  src={
                    "/images/How-Can-I-Know-That-My-Furnace-Is-Efficient.webp"
                  }
                  alt="bryant ac tune up"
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
                      Condenser Cleaning
                    </h3>
                    <p className="text-[20px] text-left max-w-[400px] font-thin text-[#111]">
                      Over time, dirt and debris can accumulate on the condenser
                      coils, reducing their ability to transfer heat
                      effectively. We'll clean your condenser coils as part of
                      our maintenance service to ensure optimal performance and
                      energy efficiency.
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
                      Free Inspections
                    </h3>
                    <p className="text-[20px] text-left max-w-[400px] font-thin text-[#111]">
                      We offer free inspections as part of our maintenance
                      services to identify any potential issues with your AC
                      system and provide recommendations for repairs or
                      upgrades. Our goal is to keep your system running smoothly
                      and prevent unexpected breakdowns.
                    </p>
                  </div>
                </div>
              </div>
              <div className="">
                <h2 className="text-[32px] text-left laptop:text-[42px] font-bold  text-[#111]">
                  Routine Tune-up
                </h2>
                <p className="text-[#c2621c] mb-5">
                  Don't wait until your AC system breaks down to schedule
                  maintenance.
                  <br /> Contact us today to schedule your AC maintenance
                  <br />
                  service and keep your system running smoothly all year long.
                </p>

                <div className="flex gap-5 tablet:gap-10">
                  <BsCompass className="text-[60px]" />

                  <div className="">
                    <h3 className="text-[24px] text-left laptop:text-[28px] font-bold  text-[#111]">
                      Annual Tune-Ups
                    </h3>
                    <p className="text-[20px] text-left max-w-[400px] font-thin text-[#111]">
                      Regular tune-ups are key to keeping your AC system
                      operating at peak efficiency. Our technicians will perform
                      a thorough inspection of your system, clean essential
                      components, lubricate moving parts, and make any necessary
                      adjustments to ensure optimal performance and energy
                      efficiency.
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
                      Routine Maintenance{" "}
                    </h3>
                    <p className="text-[20px] text-left max-w-[400px] font-thin text-[#111]">
                      Our preventative maintenance plans are designed to catch
                      potential issues before they escalate into costly repairs.
                      We'll schedule regular maintenance visits to inspect your
                      system, identify any signs of wear or damage, and address
                      them promptly to keep your AC running smoothly.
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
                      Filter Replacement
                    </h3>
                    <p className="text-[20px] text-left max-w-[400px] font-thin text-[#111]">
                      Dirty air filters can restrict airflow and reduce the
                      efficiency of your AC system. We'll replace your filters
                      as part of our maintenance service to ensure proper
                      airflow and improve indoor air quality.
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
            Benefits of AC Maintenance
          </h2>
          <div
            id="blog"
            className="tablet:flex mt-5 justify-center items-center  gap-x-6 gap-y-10"
          >
            <div className="">
              <Image
                src={"/images/ac-out-.webp"}
                alt="bryant ac tune up"
                width={400}
                height={500}
                className="min-h-[280px] mb-4 max-h-[480px] w-full  max-w-full rounded-md"
              />
            </div>
            <div className="flex flex-col gap-8">
              <div className="flex gap-5 tablet:gap-10">
                <BsWrench className="text-[60px] text-[#c2621c]" />

                <div className="">
                  <h3 className="text-[24px] text-left laptop:text-[28px] font-bold  text-[#fff]">
                    Improved Energy Efficiency
                  </h3>
                  <p className="text-[20px] text-left max-w-[600px] font-thin text-[#fff]">
                    Regular maintenance helps your AC system run more
                    efficiently, reducing energy consumption and lowering your
                    utility bills.
                  </p>
                </div>
              </div>
              <div className="flex gap-5 tablet:gap-10">
                <BsEmojiSmile className="text-[60px] text-[#c2621c]" />

                <div className="">
                  <h3 className="text-[24px] text-left laptop:text-[28px] font-bold  text-[#fff]">
                    Extended Lifespan
                  </h3>
                  <p className="text-[20px] text-left max-w-[600px] font-thin text-[#fff]">
                    By keeping your AC system well-maintained, you can prolong
                    its lifespan and delay the need for costly replacements.
                  </p>
                </div>
              </div>
              <div className="flex gap-5 tablet:gap-10">
                <BsClockHistory className="text-[60px] text-[#c2621c]" />

                <div className="">
                  <h3 className="text-[24px] text-left laptop:text-[28px] font-bold  text-[#fff]">
                    Enhanced Comfort
                  </h3>
                  <p className="text-[20px] text-left max-w-[600px] font-thin text-[#fff]">
                    A well-maintained AC system delivers consistent, reliable
                    cooling throughout your home or business, ensuring maximum
                    comfort for you and your family.
                  </p>
                </div>
              </div>
              <div className="flex gap-5 tablet:gap-10">
                <BsAwardFill className="text-[60px] text-[#c2621c]" />

                <div className="">
                  <h3 className="text-[24px] text-left laptop:text-[28px] font-bold  text-[#fff]">
                    Prevent Costly Repairs
                  </h3>
                  <p className="text-[20px] text-left max-w-[600px] font-thin text-[#fff]">
                    Regular maintenance helps catch potential issues early,
                    preventing costly breakdowns and repairs down the line.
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
