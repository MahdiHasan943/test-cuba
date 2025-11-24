import Image from "next/image";
import Link from "next/link";
import React from "react";
import { BsBootstrapReboot } from "react-icons/bs";

import {
  BsArrowRightCircleFill,
  BsCompass,
  BsWrench,
  BsPercent,
  BsEmojiSmile,
  BsAwardFill,
  BsClockHistory,
} from "react-icons/bs";
export const metadata = {
  title: "About EverCool Mechanical",
  description: "About EverCool Mechanical",
};
const page = () => {
  return (
    <section>
      <div className="bg-gradient-to-r from-[#0b4e9d] via-[#1266cb] to-[#0f85df] ">
        <div className=" grid grid-cols-1 tablet:grid-cols-2 max-w-[1400px] px-4 laptop:px-16 py-10 laptop:py-20 mx-auto w-full  gap-4">
          <div className="flex flex-col justify-center ">
            <p className="text-[25px] laptop:text-[30px] text-[#dcd7d7]">
              In partnership with Bryant, A carrier technology
            </p>
            <h1 className="text-[#fff] text-[35px] font-extrabold laptop:text-[66px]">
              About EverCool Mechanical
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
              backgroundImage: "url('/images/EverCool Mechanical.webp')",
            }}
            aria-label="Water heating system"
          ></div>
        </div>
      </div>
      {/* section two */}
      <div className="bg-gradient-to-r from-[#332924] to-[#c0641b] py-10">
        <div className="  max-w-[1400px] px-4 laptop:px-16 py-10 laptop:py-20 mx-auto w-full  gap-20">
          <div className=" text-center">
            <h2 className="text-[#fff] py-4 text-[35px] font-extrabold laptop:text-[66px]">
              EverCool Mechanical
            </h2>
            <p className="text-[25px] laptop:text-[26px] text-[#fff]">
              At EverCool Mechanical, we are dedicated to providing top-quality
              HVAC and specialty mechanical services to homes and businesses
              across Orange and Osceola counties. With years of experience and a
              commitment to excellence, we have built a reputation for
              delivering reliable, efficient, and customer-focused solutions
              tailored to meet the unique needs of our clients. At EverCool
              Mechanical, we are committed to promoting sustainability and
              energy efficiency. Our services and products are designed to
              reduce energy consumption and environmental impact, helping you
              create a greener and more sustainable future.
            </p>
          </div>
        </div>
      </div>
      {/* section3 */}
      <div className="bg-center bg-cover bg-no-repeat w-full h-full">
        <div className="bg-gradient-to-r from-[#332924] to-[#000] ">
          <div className="max-w-[1400px]   mx-auto px-4 laptop:px-16 py-10 laptop:16 ">
            <div
              id="blog"
              className="grid max-w-[1000px] mx-auto grid-cols-1 tablet:grid-cols-2 justify-center items-center  gap-x-6 gap-y-10"
            >
              <div className="">
                <Image
                  src={"/images/improved-home-comfort-12430.webp"}
                  alt="hvac-image"
                  width={350}
                  height={350}
                  className=" rounded-full mb-4 mx-auto max-w-full"
                />
              </div>
              <div className="">
                <h2 className="text-[32px] text-left laptop:text-[42px] font-bold  text-[#fff]">
                  Our Mission
                </h2>

                <p className="text-[#cfcfcf] max-w-[500px] font-semibold">
                  Our mission is to enhance the comfort, safety, and efficiency
                  of your indoor environment through expert HVAC services and
                  innovative solutions. We strive to exceed customer
                  expectations by delivering superior service, quality products,
                  and exceptional value.
                </p>
              </div>

              {/* 2 */}

              <div className="">
                <h2 className="text-[32px] text-left laptop:text-[42px] font-bold  text-[#fff]">
                  Our Services
                </h2>

                <p className="text-[#cfcfcf] max-w-[500px] font-semibold">
                  EverCool Mechanical offers a comprehensive range of services
                  to ensure your home or business stays comfortable year-round:
                  HVAC Services: From installations and repairs to maintenance
                  and upgrades, we provide comprehensive HVAC solutions to keep
                  your systems running efficiently. Water Solutions: We offer
                  advanced water heating, purification, softening, and reverse
                  osmosis systems to ensure your water is clean, safe, and
                  reliable. Specialty Services: Our specialty services include
                  Tesla Charger installations, low voltage lighting, and
                  commercial HVAC solutions, catering to the diverse needs of
                  our clients.
                </p>
              </div>
              <div className="">
                <Image
                  src={"/images/bryant.webp"}
                  alt="hvac-image"
                  width={350}
                  height={350}
                  className=" rounded-full mb-4 mx-auto max-w-full"
                />
              </div>
              {/* 3 */}
              <div className="">
                <Image
                  src={"/images/hi.webp"}
                  alt="Nest Door Bell"
                  width={350}
                  height={350}
                  className=" rounded-full mb-4 w-[350px] h-[350px] mx-auto max-w-full"
                />
              </div>
              <div className="">
                <h2 className="text-[32px] text-left laptop:text-[42px] font-bold  text-[#fff]">
                  Our Process
                </h2>

                <p className="text-[#cfcfcf] max-w-[500px] font-semibold">
                  Consultation and Assessment: We begin by understanding your
                  needs and assessing your current systems to provide the best
                  recommendations. Customized Solutions: We offer tailored
                  solutions designed to meet your specific requirements and
                  budget. Professional Installation and Service: Our certified
                  technicians handle all installations and services with
                  precision and care, ensuring optimal performance. Ongoing
                  Support: We provide ongoing maintenance and support to keep
                  your systems running smoothly and efficiently.
                </p>
              </div>
              {/* 4 */}

              <div className=""></div>
            </div>
          </div>
        </div>
      </div>
      {/* section4 */}

      <div
        className="bg-center z-0  relative min-h-[1250px] tablet:min-h-[950px] bg-cover bg-no-repeat w-full h-full"
        style={{
          backgroundImage: "url(/images/big-house.webp)",
        }}
      >
        <div className="bg-gradient-to-l to-[#c2621c] from-footerBottombg  opacity-[0.7] pt-[50px] absolute top-0 left-0 h-full w-full "></div>
        <div className="absolute top-0 h-full w-full left-0 z-50">
          <div className="max-w-[1400px] overflow-hidden  mx-auto px-4 laptop:px-16 py-10 laptop:16 ">
            <h2 className="py-6 text-[24px] laptop:text-[32px]  text-[#fff] font-extrabold text-center ">
              Ready to experience the EverCool Mechanical difference? Contact us
              today to schedule a consultation or service appointment. Whether
              you need HVAC installation, maintenance, or specialty services,
              our team is here to help you achieve optimal comfort and
              efficiency.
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
                      Expert Technicians:
                    </h3>
                    <p className="text-[20px] text-left max-w-[600px] font-thin text-[#fff]">
                      Our team consists of highly trained and certified
                      technicians who bring expertise and professionalism to
                      every job.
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
                      We prioritize our customer's needs and satisfaction,
                      providing personalized solutions and exceptional service
                      tailored to each client.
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
                      We use only the best materials and equipment, ensuring
                      long-lasting performance and reliability for all our
                      services.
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
                      As a locally owned and operated business, we understand
                      the unique climate and environmental challenges of Central
                      Florida, allowing us to provide solutions that work best
                      for your specific needs.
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
