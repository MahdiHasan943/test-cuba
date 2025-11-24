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
  title: "Best Water Heating  & Purification | EverCool Mechanical",
  description:
    "Upgrade your home with our reliable water heating and purification solutions. Call now for service in Orlando, FL! ",
};
const page = () => {
  return (
    <section>
      <div className="bg-gradient-to-r from-[#0b4e9d] via-[#1266cb] to-[#0f85df] ">
        <div className=" grid grid-cols-1 tablet:grid-cols-2 max-w-[1400px] px-4 laptop:px-16 py-10 laptop:py-20 mx-auto w-full  gap-4">
          <div className="flex flex-col justify-center ">
            <p className="text-[25px] laptop:text-[30px] text-[#dcd7d7]">
              Endless Hot Water: Effortless Water Heating
            </p>
            <h1 className="text-[#fff] text-[35px] font-extrabold laptop:text-[66px]">
              Best Water Heating & Purification Systems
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
                "url('/images/types-of-water-filters-hero.webp')",
            }}
            aria-label="Water heating system"
          ></div>
        </div>
      </div>
      {/* section two */}
      <div className="bg-gradient-to-r from-[#111] to-[#000] py-10">
        <div className="  max-w-[1400px] px-4 laptop:px-16 py-10 laptop:py-20 mx-auto w-full  gap-20">
          <div className=" text-center">
            <h2 className="text-[#fff] py-4 text-[35px] font-extrabold laptop:text-[66px]">
              Comprehensive Water Solutions
            </h2>
            <p className="text-[25px] laptop:text-[26px] text-[#fff]">
              Enhance the quality, safety, and convenience of your home’s water
              supply with EverCool Mechanical's advanced water solutions. Our
              comprehensive range of services includes Reverse Osmosis, Whole
              Home Water Purification, Whole Home Water Softening, and Whole
              Home Water Heating. Each solution is designed to address specific
              water quality issues, ensuring your home enjoys clean, safe, and
              efficient water usage.
            </p>
          </div>
        </div>
      </div>
      {/* section3 */}
      <div className="bg-center bg-cover bg-no-repeat w-full h-full">
        <div className="bg-gradient-to-r from-[#0b4e9d] via-[#1266cb] to-[#094c80]  ">
          <div className="max-w-[1400px]   mx-auto px-4 laptop:px-16 py-10 laptop:16 ">
            <div
              id="blog"
              className="grid max-w-[1000px] mx-auto grid-cols-1 tablet:grid-cols-2 justify-center items-center  gap-x-6 gap-y-10"
            >
              <div className="">
                <Image
                  src={"/images/os3.webp"}
                  alt="hvac-image"
                  width={350}
                  height={350}
                  className=" rounded-full mb-4 mx-auto max-w-full"
                />
              </div>
              <div className="">
                <h2 className="text-[32px] text-left laptop:text-[42px] font-bold  text-[#fff]">
                  Reverse Osmosis
                </h2>
                <p className="text-[#c2621c] font-bold text-[24px] mb-5">
                  Advanced Filtration: Pure Water, Perfect Taste
                </p>
                <p className="text-[#cfcfcf] max-w-[500px] font-semibold">
                  Experience the purest drinking water with our Reverse Osmosis
                  systems. This advanced filtration process removes
                  contaminants, including bacteria, viruses, heavy metals, and
                  chemicals, delivering crisp, clean water directly from your
                  tap. Ideal for ensuring the health and safety of your family,
                  Reverse Osmosis systems are a must-have for any home.
                </p>
              </div>

              {/* 2 */}

              <div className="">
                <h2 className="text-[32px] text-left laptop:text-[42px] font-bold  text-[#fff]">
                  Water Purification
                </h2>
                <p className="text-[#c2621c] font-bold text-[24px] mb-5">
                  Clean Water: Everywhere Purification
                </p>
                <p className="text-[#cfcfcf] max-w-[500px] font-semibold">
                  Protect your entire household with Whole Home Water
                  Purification systems from EverCool Mechanical. These systems
                  provide comprehensive filtration, removing impurities such as
                  chlorine, sediment, and other harmful substances from your
                  water supply. Enjoy better tasting, safer water for drinking,
                  cooking, and bathing with our state-of-the-art purification
                  solutions.
                </p>
              </div>
              <div className="">
                <Image
                  src={"/images/filters-desktop-whole-home.webp"}
                  alt="hvac-image"
                  width={350}
                  height={350}
                  className=" rounded-full mb-4 mx-auto max-w-full"
                />
              </div>
              {/* 3 */}
              <div className="">
                <Image
                  src={"/images/71aWLU5KIyL._AC_UF894,1000_QL80_.webp"}
                  alt="Nest Door Bell"
                  width={350}
                  height={350}
                  className=" rounded-full mb-4 mx-auto max-w-full"
                />
              </div>
              <div className="">
                <h2 className="text-[32px] text-left laptop:text-[42px] font-bold  text-[#fff]">
                  Water Softening
                </h2>
                <p className="text-[#c2621c] font-bold text-[24px] mb-5">
                  Softer Water, Better Living: Water Softening
                </p>
                <p className="text-[#cfcfcf] max-w-[500px] font-semibold">
                  Extend the life of your appliances and enjoy softer skin and
                  hair with our Whole Home Water Softening systems. Hard water
                  can cause scale buildup in pipes and appliances, reducing
                  their efficiency and lifespan. Our water softeners effectively
                  remove minerals such as calcium and magnesium, preventing
                  scale and providing softer, more manageable water for all your
                  household needs.
                </p>
              </div>
              {/* 4 */}
              <div className="">
                <h2 className="text-[32px] text-left laptop:text-[42px] font-bold  text-[#fff]">
                  Water Heater
                </h2>
                <p className="text-[#c2621c] font-bold text-[24px] mb-5">
                  Endless Hot Water: Efficient Water Heating
                </p>
                <p className="text-[#cfcfcf] max-w-[500px] font-semibold">
                  Ensure a consistent supply of hot water with our Whole Home
                  Water Heating solutions. From traditional tank water heaters
                  to energy-efficient tankless models, we offer a range of
                  options to suit your home's specific needs. Enjoy the
                  convenience of reliable hot water for showers, laundry, and
                  dishwashing with our expertly installed and maintained water
                  heating systems.
                </p>
              </div>
              <div className="">
                <Image
                  src={"/images/global-hero-products-2000x625.webp"}
                  alt="Nest Camera"
                  width={350}
                  height={350}
                  className=" rounded-full mb-4 mx-auto max-w-full"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* section4 */}

      <div
        className="bg-center bg-cover bg-no-repeat w-full h-full"
        style={{
          backgroundImage:
            "url(/images/07-Where-Should-You-Install-a-Whole-House-Water-Filter.webp)",
        }}
      >
        <div className="min-h-[600px] relative py-20">
          <div className="bg-[#fff] opacity-[0.4] absolute top-0 z-10 left-0 h-full w-full"></div>
          <div className="absolute top-0 left-0 z-50 h-full w-full flex justify-center items-center">
            <div className="max-w-[1400px]   mx-auto px-4 laptop:px-16 py-10 laptop:16 ">
              <div className="">
                <h2 className="text-[32px]  laptop:text-[66px] text-[#111] font-extrabold text-center ">
                  Why Choose EverCool Mechanical for Your Clean Water
                  HeatinSolutions?
                </h2>
                <p className="text-[#111] text-[20px] max-w-[1000px] mx-auto text-center">
                  Improve your home's water quality with EverCool Mechanical's
                  comprehensive water solutions. Contact us today to learn more
                  about our clean water solution Reverse Osmosis, Whole Home
                  Water Purification, Whole Home Water Softening, and Whole Home
                  Water Heating services. Take the first step towards a cleaner,
                  safer, efficient and purified clean water supply for your
                  home.
                </p>
                <Link className="" href="/hvac/#blog">
                  <div className="text-center mt-6 max-w-[200px] mx-auto btn_bg bg-gradient-to-r from-[#d36b1b] to-[#fe9320] rounded-full text-white py-3 px-4  laptop:py-3 laptop:px-6 gap-2">
                    <span className="font-bold text-[13px] laptop:text-[22px]">
                      READ MORE
                    </span>
                  </div>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* section */}

      <div className="bg-gradient-to-r from-[#3b2d22] to-[#c2621c] ">
        <div className="max-w-[1400px]   mx-auto px-4 laptop:px-16 py-10 laptop:16 ">
          <div
            id="blog"
            className="tablet:flex mt-5 justify-center items-center  gap-x-6 gap-y-10"
          >
            <div className="flex flex-col gap-10">
              <div className="flex gap-5 tablet:gap-10">
                <BsWrench className="text-[60px] text-[#c2621c]" />

                <div className="">
                  <h3 className="text-[24px] text-left laptop:text-[28px] font-bold  text-[#fff]">
                    Expert Installation:
                  </h3>
                  <p className="text-[20px] text-left max-w-[600px] font-thin text-[#fff]">
                    Our certified technicians provide professional installation,
                    ensuring optimal performance and longevity of your water
                    systems.
                  </p>
                </div>
              </div>
              <div className="flex gap-5 tablet:gap-10">
                <BsEmojiSmile className="text-[60px] text-[#c2621c]" />

                <div className="">
                  <h3 className="text-[24px] text-left laptop:text-[28px] font-bold  text-[#fff]">
                    Customized Solutions:
                  </h3>
                  <p className="text-[20px] text-left max-w-[600px] font-thin text-[#fff]">
                    We assess your specific water needs and recommend the best
                    systems for your home, ensuring you get the most effective
                    and efficient solution.
                  </p>
                </div>
              </div>
              <div className="flex gap-5 tablet:gap-10">
                <BsClockHistory className="text-[60px] text-[#c2621c]" />

                <div className="">
                  <h3 className="text-[24px] text-left laptop:text-[28px] font-bold  text-[#fff]">
                    Quality Products:
                  </h3>
                  <p className="text-[20px] text-left max-w-[600px] font-thin text-[#fff]">
                    We use only the highest quality products and materials,
                    ensuring reliable and long-lasting water solutions for your
                    home.
                  </p>
                </div>
              </div>
              <div className="flex gap-5 tablet:gap-10">
                <BsAwardFill className="text-[60px] text-[#c2621c]" />

                <div className="">
                  <h3 className="text-[24px] text-left laptop:text-[28px] font-bold  text-[#fff]">
                    Comprehensive Support:
                  </h3>
                  <p className="text-[20px] text-left max-w-[600px] font-thin text-[#fff]">
                    From installation to maintenance and repair, we offer
                    complete support to keep your water systems running smoothly
                    and efficiently.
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
