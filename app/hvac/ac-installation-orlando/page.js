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
  BsSpeedometer,
  BsBoxes,
} from "react-icons/bs";
export const metadata = {
  title: "Top-Rated AC Installation in Orlando | EverCool Mechanical",
  description:
    "Get premium AC installation with up to $2000 off on a new AC unit. EverCool Mechanical Trusted by Orlando residents for exceptional service. Contact us today!",
};
const page = () => {
  return (
    <section>
      <div className="bg-gradient-to-r from-[#0b4e9d] via-[#1266cb] to-[#0f85df] ">
        <div className=" grid grid-cols-1 tablet:grid-cols-2 max-w-[1400px] px-4 laptop:px-16 py-10 laptop:py-20 mx-auto w-full  gap-4">
          <div className="flex flex-col justify-center ">
            <p className="text-[25px] laptop:text-[30px] text-[#dcd7d7]">
              Elevate Your Comfort COOLING AND EFFICIENCY
            </p>
            <h1 className="text-[#fff] text-[35px] font-extrabold laptop:text-[66px]">
              Orlando's Top-Rated AC Installation Services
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
              backgroundImage: "url('/images/hvax2.webp')",
            }}
            aria-label="ac installation"
          ></div>
        </div>
      </div>
      {/* section two */}
      <div className="bg-gradient-to-r from-[#3b2d22] to-[#c2621c] py-10">
        <div className="  max-w-[1400px] px-4 laptop:px-16 py-10 laptop:py-20 mx-auto w-full  gap-20">
          <div className=" text-center">
            <h2 className="text-[#fff] text-[35px] font-extrabold laptop:text-[66px]">
              Expert AC Installation Services
            </h2>
            <p className="text-[25px] laptop:text-[26px] text-[#fff]">
              When it comes to keeping your home or business cool and
              comfortable, the right air conditioning system can make all the
              difference. At EverCool Mechanical, we specialize in expert AC
              installation services designed to provide reliable and efficient
              cooling solutions for any space. With years of experience and a
              commitment to excellence, we're your trusted partner for all your
              AC installation needs.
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
        aria-label="ac installation"
      >
        <div className="bg-[#fff] h-full pb-[180px] w-full opacity-[0.9] py-20">
          <div className="max-w-[1400px]   mx-auto px-4 laptop:px-16 py-10 laptop:16 ">
            <div
              id="blog"
              className="tablet:flex justify-center  gap-x-6 gap-y-10"
            >
              <div className="">
                <Image
                  src={"/images/acinstall.webp"}
                  alt="bryant hvac unit"
                  width={400}
                  height={500}
                  className="min-h-[280px] mb-4 max-h-[480px] w-full  max-w-full rounded-md"
                />
                <div className="flex gap-5 tablet:gap-10">
                  <div className="">
                    <BsBoxes className="text-[60px] hover:text-[#f17f04] duration-300 delay-75 ease-linear" />
                  </div>
                  <div className="">
                    <h3 className="text-[24px] text-left laptop:text-[28px] font-bold  text-[#111]">
                      Energy Efficiency
                    </h3>
                    <p className="text-[20px] text-left max-w-[400px] font-thin text-[#111]">
                      We understand the importance of energy efficiency when it
                      comes to cooling and heating your space. That's why we
                      offer a selection of energy-efficient AC systems designed
                      to help you save on your energy bills while keeping your
                      home or business comfortable all year-round.
                    </p>
                  </div>
                </div>
                <div className="flex gap-5 tablet:gap-10">
                  <div className="">
                    <BsBoxes className="text-[60px] hover:text-[#f17f04] duration-300 delay-75 ease-linear" />
                  </div>

                  <div className="">
                    <h3 className="text-[24px] text-left laptop:text-[28px] font-bold  text-[#111]">
                      Professional Guidance
                    </h3>
                    <p className="text-[20px] text-left max-w-[400px] font-thin text-[#111]">
                      Choosing the right AC system for your space can be
                      overwhelming, but our team is here to help. We'll provide
                      you with expert guidance and recommendations based on your
                      cooling needs, budget, and preferences, ensuring that you
                      make an informed decision that you'll be happy with for
                      years to come with out tailored equipment design based on
                      your specific needs.
                    </p>
                  </div>
                </div>
              </div>
              <div className="">
                <h2 className="text-[32px] text-left laptop:text-[42px] font-bold  text-[#111]">
                  HVAC Installations
                </h2>
                <p className="text-[#c2621c] mb-5">
                  Don't wait until the heat is unbearable to upgrade your AC
                  system.
                  <br /> Contact EverCool Mechanical today to schedule your
                  expert AC installation and
                  <br /> enjoy reliable, efficient cooling all summer long.
                </p>

                <div className="flex gap-5 tablet:gap-10">
                  <BsSpeedometer className="text-[60px] hover:text-[#f17f04] duration-300 delay-75 ease-linear" />

                  <div className="">
                    <h3 className="text-[24px] text-left laptop:text-[28px] font-bold  text-[#111]">
                      Customized Solutions
                    </h3>
                    <p className="text-[20px] text-left max-w-[400px] font-thin text-[#111]">
                      Every space is unique, which is why we take a customized
                      approach to AC installation. Our team will work closely
                      with you to assess your cooling needs, evaluate your
                      space, and recommend the best air conditioning system for
                      your specific requirements and budget.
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
                      Professional Installation
                    </h3>
                    <p className="text-[20px] text-left max-w-[400px] font-thin text-[#111]">
                      Our technicians are trained to install a wide range of AC
                      systems, including central air conditioning, ductless
                      mini-splits, and more. We'll handle every aspect of the
                      installation process with precision and care, from sizing
                      and placement to wiring and testing, ensuring optimal
                      performance and energy efficiency.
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
                      Quality Equipment
                    </h3>
                    <p className="text-[20px] text-left max-w-[400px] font-thin text-[#111]">
                      We believe in using only the highest quality equipment and
                      materials for our installations to ensure lasting
                      reliability and performance. We partner with leading
                      manufacturers to source top-of-the-line air conditioning
                      systems that are built to withstand the rigors of daily
                      use and provide years of trouble-free operation.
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
            Choose EverCool Mechanical for AC Installation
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
                    technicians have the knowledge and expertise to handle even
                    the most complex AC installations with confidence and
                    precision guaranteed.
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
                    Your satisfaction is our top priority and we stand behind
                    our work with a satisfaction guarantee, so you can have
                    peace of mind knowing that your new AC system is installed
                    correctly and will provide reliable performance for years to
                    come.
                  </p>
                </div>
              </div>
              <div className="flex gap-5 tablet:gap-10">
                <svg
                  width="64px"
                  height="64px"
                  viewBox="0 0 24.00 24.00"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  transform="matrix(1, 0, 0, 1, 0, 0)rotate(0)"
                  stroke="#000000"
                  stroke-width="0.00024000000000000003"
                >
                  <g id="SVGRepo_bgCarrier" stroke-width="0"></g>
                  <g
                    id="SVGRepo_tracerCarrier"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  ></g>
                  <g id="SVGRepo_iconCarrier">
                    {" "}
                    <path
                      d="M6.25993 21.3884H6C5.05719 21.3884 4.58579 21.3884 4.29289 21.0955C4 20.8026 4 20.3312 4 19.3884V18.2764C4 17.7579 4 17.4987 4.13318 17.2672C4.26636 17.0356 4.46727 16.9188 4.8691 16.6851C7.51457 15.1464 11.2715 14.2803 13.7791 15.7759C13.9475 15.8764 14.0991 15.9977 14.2285 16.1431C14.7866 16.77 14.746 17.7161 14.1028 18.2775C13.9669 18.396 13.8222 18.486 13.6764 18.5172C13.7962 18.5033 13.911 18.4874 14.0206 18.4699C14.932 18.3245 15.697 17.8375 16.3974 17.3084L18.2046 15.9433C18.8417 15.462 19.7873 15.4619 20.4245 15.943C20.9982 16.3762 21.1736 17.0894 20.8109 17.6707C20.388 18.3487 19.7921 19.216 19.2199 19.7459C18.6469 20.2766 17.7939 20.7504 17.0975 21.0865C16.326 21.4589 15.4738 21.6734 14.6069 21.8138C12.8488 22.0983 11.0166 22.0549 9.27633 21.6964C8.29253 21.4937 7.27079 21.3884 6.25993 21.3884Z"
                      fill="#f17f04"
                    ></path>{" "}
                    <path
                      d="M11.3592 9.20377C12.4209 10.2654 14.1421 10.2654 15.2038 9.20377C16.2654 8.14214 16.2654 6.42088 15.2038 5.35925L14.4805 4.63596C14.1796 5.24129 13.6774 6.02965 12.8535 6.85353C12.0296 7.67747 11.2412 8.17967 10.6359 8.48045L11.3592 9.20377Z"
                      fill="#f17f04"
                    ></path>{" "}
                    <path
                      d="M12.6408 2.79623C11.5791 1.73459 9.85786 1.73459 8.79623 2.79623C7.73459 3.85786 7.73459 5.57912 8.79623 6.64075L9.88237 7.7269C9.95791 7.69497 10.0398 7.65823 10.1273 7.61606C10.65 7.36415 11.3749 6.91792 12.1464 6.14642C12.9179 5.37492 13.3642 4.64996 13.6162 4.12715C13.6583 4.03973 13.695 3.95792 13.727 3.88243L12.6408 2.79623Z"
                      fill="#f17f04"
                    ></path>{" "}
                  </g>
                </svg>

                <div className="">
                  <h3 className="text-[24px] text-left laptop:text-[28px] font-bold  text-[#fff]">
                    Transparent Pricing
                  </h3>
                  <p className="text-[20px] text-left max-w-[600px] font-thin text-[#fff]">
                    We believe in transparency and honesty when it comes to
                    pricing. We'll provide you with a detailed estimate for your
                    AC installation upfront, so you know exactly what to expect
                    and can make an informed decision.
                  </p>
                </div>
              </div>
              <div className="flex gap-5 tablet:gap-10">
                <BsPercent className="text-[60px] text-[#c2621c]" />

                <div className="">
                  <h3 className="text-[24px] text-left laptop:text-[28px] font-bold  text-[#fff]">
                    0% Financing Available
                  </h3>
                  <p className="text-[20px] text-left max-w-[600px] font-thin text-[#fff]">
                    We offer convenient financing options, including zero
                    percent financing for qualified buyers through Wisetack.
                    Enjoy the comfort of a new AC system without the upfront
                    cost, and pay over time with affordable monthly payments.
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
