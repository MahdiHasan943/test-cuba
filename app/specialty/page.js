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
  title: "Specialty & Expert Services in Orlando | EverCool Mechanical",
  description:
    "EverCool Mechanical offers professional air conditioning and heating services in Orlando, FL. Trust our experts for quality installations and repairs. Call us!",
};
const page = () => {
  return (
    <section>
      <div className="bg-gradient-to-r from-[#0b4e9d] via-[#1266cb] to-[#0f85df] ">
        <div className=" grid grid-cols-1 tablet:grid-cols-2 max-w-[1400px] px-4 laptop:px-16 py-10 laptop:py-20 mx-auto w-full  gap-4">
          <div className="flex flex-col justify-center ">
            <p className="text-[25px] laptop:text-[30px] text-[#dcd7d7]">
              enhancing Comfort and Efficiency
            </p>
            <h1 className="text-[#fff] text-[35px] font-extrabold laptop:text-[66px]">
              Expert Specialty Solutions{" "}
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
                "url('/images/Climb-Maebashi-Office-SAKUMAESHIMA.webp')",
            }}
            aria-label="specialty services
"
          ></div>
        </div>
      </div>
      {/* section two */}
      <div className="bg-gradient-to-r from-[#111] to-[#000] py-10">
        <div className="  max-w-[1400px] px-4 laptop:px-16 py-10 laptop:py-20 mx-auto w-full  gap-20">
          <div className=" text-center">
            <h2 className="text-[#fff] py-4 text-[35px] font-extrabold laptop:text-[66px]">
              Specialty and Expert Services
            </h2>
            <p className="text-[25px] laptop:text-[26px] text-[#fff]">
              Discover the specialized services offered by EverCool Mechanical.
              Our expertise goes beyond traditional HVAC solutions to include
              Commercial HVAC, Air Filters, Low Voltage Lighting, and Tesla
              Chargers. Each service is tailored to meet the specific needs of
              our clients, ensuring exceptional quality and performance. Explore
              our specialty services and see how we can enhance your commercial
              and residential environments.
            </p>
          </div>
        </div>
      </div>
      {/* section3 */}
      <div className="bg-center bg-cover bg-no-repeat w-full h-full">
        <div className="bg-gradient-to-r from-[#332924] to-[#c0641b] ">
          <div className="max-w-[1400px]   mx-auto px-4 laptop:px-16 py-10 laptop:16 ">
            <div
              id="blog"
              className="grid max-w-[1000px] mx-auto grid-cols-1 tablet:grid-cols-2 justify-center items-center  gap-x-6 gap-y-10"
            >
              <div className="">
                <Image
                  src={"/images/Bryant-Products-1024x858.webp"}
                  alt="Commercial HVAC"
                  width={350}
                  height={350}
                  className=" rounded-full mb-4 mx-auto max-w-full"
                />
              </div>
              <div className="">
                <h2 className="text-[32px] text-left laptop:text-[42px] font-bold  text-[#fff]">
                  Commercial HVAC
                </h2>
                <p className="text-[#c2621c] font-bold text-[24px] mb-5">
                  Efficient Climate: Control for Your Business
                </p>
                <p className="text-[#cfcfcf] max-w-[500px] font-semibold">
                  Ensure the comfort and efficiency of your commercial spaces
                  with EverCool Mechanical's Commercial HVAC services. We
                  provide comprehensive HVAC solutions, including installation,
                  maintenance, and repairs, designed to meet the demands of
                  businesses. Our experienced technicians work with a variety of
                  commercial HVAC systems to ensure optimal performance, energy
                  efficiency, and reliability. Trust us to keep your business
                  environment comfortable and productive year-round.
                </p>
              </div>

              {/* 2 */}

              <div className="">
                <h2 className="text-[32px] text-left laptop:text-[42px] font-bold  text-[#fff]">
                  HVAC Air Filters
                </h2>
                <p className="text-[#c2621c] font-bold text-[24px] mb-5">
                  Clean Air: Healthier Living
                </p>
                <p className="text-[#cfcfcf] max-w-[500px] font-semibold">
                  Improve your indoor air quality with high-efficiency air
                  filters from EverCool Mechanical. Regular replacement and
                  maintenance of air filters are crucial for maintaining clean,
                  healthy air in your home or office. Our range of air filters
                  effectively captures dust, pollen, pet dander, and other
                  airborne contaminants, ensuring a healthier environment.
                  Breathe easier and enjoy cleaner air with our top-quality air
                  filtration solutions.
                </p>
              </div>
              <div className="">
                <Image
                  src={"/images/hvac-filters-image.webp"}
                  alt="HVAC Air Filters"
                  width={350}
                  height={350}
                  className=" rounded-full mb-4 mx-auto max-w-full"
                />
              </div>
              {/* 3 */}
              <div className="">
                <Image
                  src={"/images/IMG_2686.webp"}
                  alt="Low Voltage Lighting"
                  width={350}
                  height={350}
                  className=" rounded-full mb-4 w-[350px] h-[350px] mx-auto max-w-full"
                />
              </div>
              <div className="">
                <h2 className="text-[32px] text-left laptop:text-[42px] font-bold  text-[#fff]">
                  Low Voltage Lighting
                </h2>
                <p className="text-[#c2621c] font-bold text-[24px] mb-5">
                  Energy Efficiency: Illuminate Your Space
                </p>
                <p className="text-[#cfcfcf] max-w-[500px] font-semibold">
                  Transform your space with EverCool Mechanical's Low Voltage
                  Lighting solutions. Ideal for both residential and commercial
                  applications, low voltage lighting enhances ambiance,
                  increases energy efficiency, and provides versatile lighting
                  options. Whether you're looking to highlight architectural
                  features, create a cozy atmosphere, or improve outdoor
                  lighting, our expert technicians will design and install the
                  perfect low voltage lighting system.
                </p>
              </div>
              {/* 4 */}
              <div className="">
                <h2 className="text-[32px] text-left laptop:text-[42px] font-bold  text-[#fff]">
                  Tesla Chargers
                </h2>
                <p className="text-[#c2621c] font-bold text-[24px] mb-5">
                  Renewable Energy:Power Your Journey
                </p>
                <p className="text-[#cfcfcf] max-w-[500px] font-semibold">
                  Support your electric vehicle lifestyle with professional
                  Tesla Charger installation from EverCool Mechanical. Our
                  certified technicians ensure safe and efficient installation
                  of Tesla charging stations, providing you with the convenience
                  of charging your vehicle at home or work. Enjoy the benefits
                  of fast, reliable charging and contribute to a greener future
                  with our expert Tesla Charger installation services.
                </p>
              </div>
              <div className="">
                <Image
                  src={"/images/HomeCharging_SocialImage.webp"}
                  alt="Tesla Chargers"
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
            "url(/images/65ef3ab94bfe94e3a0b6df03_cim_marketing_a_commercial_buildings_HVAC_system.webp)",
        }}
      >
        <div className="min-h-[600px] relative py-20">
          <div className="bg-[#fff] opacity-[0.5] absolute top-0 z-10 left-0 h-full w-full"></div>
          <div className="absolute top-0 left-0 z-50 h-full w-full flex justify-center items-center">
            <div className="max-w-[1400px]   mx-auto px-4 laptop:px-16 py-10 laptop:16 ">
              <div className="">
                <h2 className="text-[32px]  laptop:text-[66px] text-[#111] font-extrabold text-center ">
                  Why Choose EverCool Mechanical For Your Specialty Services?
                </h2>
                <p className="text-[#111] text-[20px] max-w-[1000px] mx-auto text-center">
                  Explore EverCool Mechanical's specialty services and discover
                  how we can enhance your commercial and residential
                  environments. Contact us today to learn more about our
                  Commercial HVAC, Air Filters, Low Voltage Lighting, and Tesla
                  Chargers, and take the first step towards a more efficient,
                  comfortable, and innovative space.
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
                    Expert Technicians:
                  </h3>
                  <p className="text-[20px] text-left max-w-[600px] font-thin text-[#fff]">
                    Our skilled professionals are trained and certified to
                    provide exceptional service across all specialty areas.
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
                    We tailor our services to meet your specific needs, ensuring
                    optimal performance and satisfaction.
                  </p>
                </div>
              </div>
              <div className="flex gap-5 tablet:gap-10">
                <BsClockHistory className="text-[60px] text-[#c2621c]" />

                <div className="">
                  <h3 className="text-[24px] text-left laptop:text-[28px] font-bold  text-[#fff]">
                    Quality and Reliability:
                  </h3>
                  <p className="text-[20px] text-left max-w-[600px] font-thin text-[#fff]">
                    We use only the highest quality products and materials to
                    ensure long-lasting results.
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
                    From consultation to installation and maintenance, we offer
                    complete support for all your specialty service needs.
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
