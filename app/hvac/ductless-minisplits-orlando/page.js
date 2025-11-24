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
  title: "Ductless Mini Split AC System Orlando | EverCool Mechanical",
  description:
    "Orlando, save up to $1000 on ductless mini split AC systems with EverCool Mechanical. Expert installation and superior service. Call today!",
};
const page = () => {
  return (
    <section>
      <div className="bg-gradient-to-r from-[#0b4e9d] via-[#1266cb] to-[#0f85df] ">
        <div className=" grid grid-cols-1 tablet:grid-cols-2 max-w-[1400px] px-4 laptop:px-16 py-10 laptop:py-20 mx-auto w-full  gap-4">
          <div className="flex flex-col justify-center ">
            <p className="text-[25px] laptop:text-[30px] text-[#dcd7d7]">
              explore Efficient Comfort cooling
            </p>
            <h1 className="text-[#fff] text-[35px] font-extrabold laptop:text-[66px]">
              Top-Notch Ductless Mini Split AC Systems in Orlando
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
              backgroundImage: "url('/images/hvax4.webp')",
            }}
            aria-label="bryant ductless minisplit"
          ></div>
        </div>
      </div>
      {/* section two */}
      <div className="bg-gradient-to-r from-[#3b2d22] to-[#c2621c] py-10">
        <div className="  max-w-[1400px] px-4 laptop:px-16 py-10 laptop:py-20 mx-auto w-full  gap-20">
          <div className=" text-center">
            <h2 className="text-[#fff] text-[35px] font-extrabold laptop:text-[66px]">
              Ductless Mini-Split Installation
            </h2>
            <p className="text-[25px] laptop:text-[26px] text-[#fff]">
              Experience the ultimate in personalized comfort with ductless
              mini-split systems from EverCool Mechanical. Ductless mini-splits
              offer a versatile and energy-efficient solution for heating and
              cooling individual rooms or spaces without the need for ductwork.
              With our expert installation and service, you can enjoy precise
              temperature control and enhanced energy efficiency in any area of
              your home or business.
            </p>
          </div>
        </div>
      </div>
      {/* section3 */}
      <div
        className="bg-center z-0   bg-cover bg-no-repeat w-full h-full"
        style={{
          backgroundImage: "url(/images/image.webp)",
        }}
        aria-label="bryant ductless minisplit"
      >
        <div className="bg-[#fff] h-full pb-[180px] w-full opacity-[0.9] py-20">
          <div className="max-w-[1400px]   mx-auto px-4 laptop:px-16 py-10 laptop:16 ">
            <div className=" text-center pb-10">
              <h2 className="text-[#111]  text-[35px] font-extrabold laptop:text-[66px]">
                What Are Ductless Mini-Split Systems?{" "}
              </h2>
              <p className="text-[25px] laptop:text-[26px] text-[#111]">
                Ductless mini-split systems consist of an outdoor compressor
                unit and one or more indoor air-handling units, connected by a
                small conduit. This allows for flexible installation options and
                zoned heating and cooling, giving you greater control over the
                temperature in each room or area of your home or business
                without the need of air ducts.
              </p>
            </div>
            <div
              id="blog"
              className="tablet:flex justify-center  gap-x-6 gap-y-10"
            >
              <div className="">
                <Image
                  src={"/images/Multi-Zone-Mini-Split-min.webp"}
                  alt=" Mini-Split Benefits"
                  width={200}
                  height={300}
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
                      Improved Indoor Air Quality{" "}
                    </h3>
                    <p className="text-[20px] text-left max-w-[400px] font-thin text-[#111]">
                      Feature advanced filtration technology that helps remove
                      airborne pollutants, allergens, and odors from your indoor
                      air, creating a healthier and more comfortable living or
                      working environment.
                    </p>
                  </div>
                </div>
                <div className="flex gap-5 tablet:gap-10">
                  <div className="">
                    <Image
                      src="/images/service-tools-icon.svg"
                      alt=" Improved Indoor Air Quality"
                      width={60}
                      height={30}
                      className="w-[80px] h-[60px]"
                    />
                  </div>

                  <div className="">
                    <h3 className="text-[24px] text-left laptop:text-[28px] font-bold  text-[#111]">
                      Easy Installation
                    </h3>
                    <p className="text-[20px] text-left max-w-[400px] font-thin text-[#111]">
                      Ductless mini-split systems are easy to install and
                      require minimal disruption to your home or business. Our
                      expert technicians can typically complete installation in
                      just a few hours, so you can start enjoying the benefits
                      of your new system right away.
                    </p>
                  </div>
                </div>
              </div>
              <div className="">
                <h2 className="text-[32px] text-left laptop:text-[42px] font-bold  text-[#111]">
                  Mini-Split Benefits{" "}
                </h2>
                <p className="text-[#c2621c] text-[20px] mb-5">
                  Experience the comfort and convenience of ductless <br />{" "}
                  mini-split systems with EverCool Mechanical. Contact us today
                  to <br /> schedule your installation or service
                  <br /> appointment and take the first step towards a more
                  comfortable <br /> and efficient home or business.
                </p>

                <div className="flex mt-20 gap-5 tablet:gap-16">
                  <BsCompass className="text-[60px]" />

                  <div className="">
                    <h3 className="text-[24px] text-left laptop:text-[28px] font-bold  text-[#111]">
                      Energy Efficiency
                    </h3>
                    <p className="text-[20px] text-left max-w-[400px] font-thin text-[#111]">
                      Ductless mini-split systems use advanced technology to
                      deliver precise heating and cooling without the energy
                      losses associated with ductwork. This can result in lower
                      energy bills and reduced environmental impact.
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
                      Zoned Comfort
                    </h3>
                    <p className="text-[20px] text-left max-w-[400px] font-thin text-[#111]">
                      With ductless mini-splits, you can create customized
                      comfort zones in different areas of your home or business,
                      allowing you to heat or cool only the spaces you're using
                      and saving energy in unoccupied areas.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* section4 */}

      <div className="bg-gradient-to-r pt-[50px] relative z-[9999px!important] from-[#3b2d22] to-[#c2621c] ">
        <div className="max-w-[1400px] overflow-hidden  mx-auto px-4 laptop:px-16 py-10 laptop:16 ">
          <div className="mt-[-150px] absolute  top-[50px] tablet:top-0 left-[50%] translate-x-[-50%] w-full desktop:min-w-[1000px] z-50">
            <BannerOther />
          </div>
          <h2 className="text-[32px] laptop:text-[88px] text-[#fff] font-extrabold text-center ">
            Ductless Mini Split Expertise
          </h2>
          <div
            id="blog"
            className="tablet:flex mt-5 justify-center items-center  gap-x-6 gap-y-10"
          >
            <div className="">
              <Image
                src={"/images/81xogpfpZXL._AC_SL1500_.webp"}
                alt="Ductless Mini Split Expertise"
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
                    With years of experience in the HVAC industry, our
                    technicians have the knowledge and expertise to install and
                    service ductless mini-split systems of all makes and models.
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
                    Your satisfaction is our top priority, which is why we go
                    above and beyond to ensure that every installation and
                    service is done right the first time. We stand behind our
                    work with a satisfaction guarantee, so you can have peace of
                    mind knowing that your ductless mini-split system is in good
                    hands.
                  </p>
                </div>
              </div>
              <div className="flex gap-5 tablet:gap-10">
                <BsClockHistory className="text-[60px] text-[#c2621c]" />

                <div className="">
                  <h3 className="text-[24px] text-left laptop:text-[28px] font-bold  text-[#fff]">
                    Flexible Financing
                  </h3>
                  <p className="text-[20px] text-left max-w-[600px] font-thin text-[#fff]">
                    We offer flexible financing options to make it easier for
                    you to invest in a ductless mini-split system for your home
                    or business. Contact us to learn more about our financing
                    options and see if you qualify.
                  </p>
                </div>
              </div>
              <div className="flex gap-5 tablet:gap-10">
                <BsPercent className="text-[60px] text-[#c2621c]" />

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
