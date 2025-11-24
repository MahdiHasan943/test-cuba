import Image from "next/image";
import Link from "next/link";
import React from "react";
import { BsArrowRightCircleFill } from "react-icons/bs";
export const metadata = {
  title: "Top Rated HVAC Company Orlando FL | EverCool Mechanical",
  description:
    "Your trusted company for HVAC services in Orlando. From repairs to installations, EverCool Mechanical has you covered. Contact us today!",
};
const page = () => {
  return (
    <section>
      <div className="bg-gradient-to-r from-[#0b4e9d] via-[#1266cb] to-[#0f85df] ">
        <div className=" grid grid-cols-1 tablet:grid-cols-2 max-w-[1400px] px-4 laptop:px-16 py-10 laptop:py-20 mx-auto w-full  gap-4">
          <div className="flex flex-col justify-center ">
            <p className="text-[25px] laptop:text-[30px] text-[#dcd7d7]">
              Efficient HVAC Solutions for Your Comfort
            </p>
            <h1 className="text-[#fff] text-[35px] font-extrabold laptop:text-[66px]">
              Orlando's Top Rated <br></br>HVAC Company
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
            className=" bg-hvac-hero rounded-md min-h-[280px] mt-5 tablet:mt-0 laptop:min-h-[500px]"
            aria-label="Technician repairing Bryant HVAC system"
          ></div>
        </div>
      </div>
      {/* section two */}
      <div className="bg-gradient-to-r from-[#000000] to-[#1f1d1d] via-[#111]">
        <div className=" grid grid-cols-1  tablet:grid-cols-2 max-w-[1400px] px-4 laptop:px-16 py-10 laptop:py-20 mx-auto w-full  gap-20">
          <div
            className=" bg-hvac-after-hero rounded-md min-h-[280px] mt-5 tablet:mt-0 laptop:min-h-[500px]"
            aria-label="bryant"
          ></div>

          <div className="flex flex-col justify-center ">
            <h2 className="text-[#fff] text-[35px] font-extrabold laptop:text-[66px]">
              HVAC Services by
              <br /> EverCool Mechanical
            </h2>
            <p className="text-[25px] laptop:text-[26px] text-[#dcd7d7]">
              At EverCool Mechanical, we're dedicated to providing top-quality
              HVAC solutions to ensure your home or business stays comfortable
              year-round. Our team of experienced technicians is equipped to
              handle a wide range of HVAC needs, from installations to repairs
              and maintenance. Explore our comprehensive services below:
            </p>
            <div className="flex flex-col gap-4 pt-5">
              <div className="flex gap-4 items-center">
                <BsArrowRightCircleFill className="text-[25px] rounded-full bg-[#000] text-[#d36b1b] font-bold " />
                <p className="text-[20px] laptop:text-[22px]  font-semibold text-[#fff]">
                  AC Repairs
                </p>
              </div>
              <div className="flex gap-4 items-center">
                <BsArrowRightCircleFill className="text-[25px] rounded-full bg-[#000] text-[#d36b1b] font-bold " />
                <p className="text-[20px] laptop:text-[22px]  font-semibold text-[#fff]">
                  AC Installtions
                </p>
              </div>
              <div className="flex gap-4 items-center">
                <BsArrowRightCircleFill className="text-[25px] rounded-full bg-[#000] text-[#d36b1b] font-bold " />
                <p className="text-[20px] laptop:text-[22px]  font-semibold text-[#fff]">
                  AC Maintenance
                </p>
              </div>
              <div className="flex gap-4 items-center">
                <BsArrowRightCircleFill className="text-[25px] rounded-full bg-[#000] text-[#d36b1b] font-bold " />
                <p className="text-[20px] laptop:text-[22px]  font-semibold text-[#fff]">
                  Duct Cleaning
                </p>
              </div>
              <div className="flex gap-4 items-center">
                <BsArrowRightCircleFill className="text-[25px] rounded-full bg-[#000] text-[#d36b1b] font-bold " />
                <p className="text-[20px] laptop:text-[22px]  font-semibold text-[#fff]">
                  Duct Replacement
                </p>
              </div>
              <div className="flex gap-4 items-center">
                <BsArrowRightCircleFill className="text-[25px] rounded-full bg-[#000] text-[#d36b1b] font-bold " />
                <p className="text-[20px] laptop:text-[22px]  font-semibold text-[#fff]">
                  Ductless Mininsplits
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="max-w-[1400px] mx-auto px-4 laptop:px-16 py-10 laptop:16 ">
        <h2 className="text-[32px] laptop:text-[88px] text-[#111] font-extrabold text-center ">
          Efficient HVAC Solutions For Your Comfort
        </h2>
        <div
          id="blog"
          className="grid grid-cols-1 tablet:grid-cols-2 desktop:grid-cols-3 gap-x-6 gap-y-10"
        >
          <div className="overflow-auto">
            <Image
              src={"/images/ac-replacemnt.webp"}
              alt="ac repair"
              width={500}
              height={500}
              className="min-h-[280px] max-h-[280px]  max-w-full rounded-md"
            />
            <h3 className="text-[#111] text-[26px] font-semibold">
              AC Repairs{" "}
            </h3>
            <p className="text-[18px] text-[#111]">
              When your air conditioning system is on the fritz, you need fast
              and reliable repairs to restore comfort to your space. Our skilled
              technicians are trained to diagnose and fix a variety of AC issues
              efficiently and effectively. Whether it's a minor repair or a
              major overhaul, you can trust EverCool Mechanical to get the job
              done right the first time.
            </p>
          </div>
          {/* 2 */}
          <div className="overflow-auto">
            <Image
              src={"/images/hvax2.webp"}
              alt="ac installation"
              width={500}
              height={500}
              className="min-h-[280px] max-h-[280px]  max-w-full rounded-md"
            />
            <h3 className="text-[#111] text-[26px] font-semibold">
              AC Installation{" "}
            </h3>
            <p className="text-[18px] text-[#111]">
              Looking to upgrade your old, inefficient AC system or install a
              brand-new unit? Our experts can help you find the perfect cooling
              solution for your home or business. We'll recommend the best
              system for your space, and handle the installation process from
              start to finish, ensuring optimal performance and efficiency.
            </p>
          </div>

          {/* 3 */}
          <div className="overflow-auto">
            <Image
              src={"/images/hvax3.webp"}
              alt="ac maintenance"
              width={500}
              height={500}
              className="min-h-[280px] max-h-[280px]  max-w-full rounded-md"
            />
            <h3 className="text-[#111] text-[26px] font-semibold">
              AC Maintenance
            </h3>
            <p className="text-[18px] text-[#111]">
              Regular maintenance is key to keeping your AC system running
              smoothly and efficiently. Our maintenance services are designed to
              identify and address potential issues before they escalate,
              helping to prevent breakdowns and prolong the lifespan of your
              system. Enjoy peace of mind knowing your AC is in good hands.
            </p>
          </div>

          {/* 4 */}
          <div className="overflow-auto">
            <Image
              src={"/images/hvax4.webp"}
              alt="ductless mini splits"
              width={500}
              height={500}
              className="min-h-[280px] max-h-[280px]  max-w-full rounded-md"
            />
            <h3 className="text-[#111] text-[26px] font-semibold">
              Ductless minisplits
            </h3>
            <p className="text-[18px] text-[#111]">
              Ductless minisplits offer a versatile and energy-efficient
              alternative to conventional systems. Our technicians specialize in
              the installation and maintenance of ductless mini split systems,
              providing customized solutions to meet your specific heating and
              cooling needs. Experience ductless comfort with EverCool
              Mechanical.
            </p>
          </div>

          {/* 5 */}
          <div className="overflow-auto">
            <Image
              src={"/images/hvax5.webp"}
              alt="duct cleaning"
              width={500}
              height={500}
              className="min-h-[280px] max-h-[280px]  max-w-full rounded-md"
            />
            <h3 className="text-[#111] text-[26px] font-semibold">
              Duct Cleaning
            </h3>
            <p className="text-[18px] text-[#111]">
              Clean air ducts are essential for maintaining healthy indoor air
              quality and the efficiency of your HVAC system. Our duct cleaning
              services remove built-up dirt, dust, and allergens from your
              ductwork, improving airflow and reducing the risk of respiratory
              issues. Breathe easier with professional duct cleaning.
            </p>
          </div>
          {/* 6 */}
          <div className="overflow-auto">
            <Image
              src={"/images/hvax6.webp"}
              alt="duct replacement"
              width={500}
              height={500}
              className="min-h-[280px] max-h-[280px]  max-w-full rounded-md"
            />
            <h3 className="text-[#111] text-[26px] font-semibold">
              Duct Replacement
            </h3>
            <p className="text-[18px] text-[#111]">
              If your ductwork is old, damaged, or inefficient, it may be time
              for a replacement. Our team will assess the condition of your air
              duct system and recommend the best course of action to improve
              performance and energy efficiency. With expert duct replacement
              you can enjoy maximum airflow and comfort cooling.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default page;
