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
  title: "#1 Air Duct Cleaning in Orlando FL | EverCool Mechanical",
  description:
    "Top-rated air duct cleaning in Orlando, FL by EverCool Mechanical. Improve your indoor air quality with professional, efficient, and reliable service.",
};
const page = () => {
  return (
    <section>
      <div className="bg-gradient-to-r from-[#0b4e9d] via-[#1266cb] to-[#0f85df] ">
        <div className=" grid grid-cols-1 tablet:grid-cols-2 max-w-[1400px] px-4 laptop:px-16 py-10 laptop:py-20 mx-auto w-full  gap-4">
          <div className="flex flex-col justify-center ">
            <p className="text-[25px] laptop:text-[30px] text-[#dcd7d7]">
              Fresh and clean Air Starts Here
            </p>
            <h1 className="text-[#fff] text-[35px] font-extrabold laptop:text-[66px]">
              Orlando's Best Duct Cleaning Services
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
              backgroundImage: "url('/images/hvax5.webp')",
            }}
            aria-label="duct cleaning "
          ></div>
        </div>
      </div>
      {/* section two */}
      <div className="bg-gradient-to-r from-[#3b2d22] to-[#c2621c] py-10">
        <div className="  max-w-[1400px] px-4 laptop:px-16 py-10 laptop:py-20 mx-auto w-full  gap-20">
          <div className=" text-center">
            <h2 className="text-[#fff] text-[35px] font-extrabold laptop:text-[66px]">
              Professional Duct Cleaning
            </h2>
            <p className="text-[25px] laptop:text-[26px] text-[#fff]">
              Ensure your home or business has clean and healthy indoor air with
              professional duct cleaning services from EverCool Mechanical. Over
              time, dust, allergens, and debris can accumulate in your HVAC
              ducts, reducing indoor air quality and potentially aggravating
              respiratory issues. Our expert duct cleaning services are designed
              to remove built-up contaminants, improve airflow, and enhance the
              efficiency of your HVAC system.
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
            <div className=" text-center mt-[-10px] pb-10">
              <h2 className="text-[#111] text-[35px] font-extrabold laptop:text-[66px]">
                Why is Duct Cleaning so Important?
              </h2>
              <p className="text-[25px] laptop:text-[26px] text-[#111]">
                Ensure your home or business has clean and healthy indoor air
                with professional duct cleaning services from EverCool
                Mechanical. Over time, dust, allergens, and debris can
                accumulate in your HVAC ducts, reducing indoor air quality and
                potentially aggravating respiratory issues. Our expert duct
                cleaning services are designed to remove built-up contaminants,
                improve airflow, and enhance the efficiency of your HVAC system.
              </p>
            </div>
            <div
              id="blog"
              className="tablet:flex justify-center  gap-x-6 gap-y-10"
            >
              <div className="">
                <Image
                  src={"/images/duct-cleaning.svg"}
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
                      Odor Reduction
                    </h3>
                    <p className="text-[20px] text-left max-w-[400px] font-thin text-[#111]">
                      Duct cleaning helps eliminate musty odors and unpleasant
                      smells that can linger in your home or business, creating
                      a fresher and more inviting indoor environment.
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
                      Sanitization and Deodorization:
                    </h3>
                    <p className="text-[20px] text-left max-w-[400px] font-thin text-[#111]">
                      We provide complimentary sanitization and deodorization
                      treatments to further enhance the cleanliness and
                      freshness of your ductwork.
                    </p>
                  </div>
                </div>
              </div>
              <div className="">
                <h2 className="text-[32px] text-left laptop:text-[42px] font-bold  text-[#111]">
                  Clean Air Benefits
                </h2>
                <p className="text-[#c2621c]  text-[20px] mb-5">
                  Don't wait to improve your indoor air quality. Contact
                  EverCool Mechanical <br /> today to schedule your duct
                  cleaning service and breathe easier
                  <br /> in your home or business. Our team is ready to help you{" "}
                  <br /> achieve cleaner air and a healthier indoor environment.
                </p>
                <div className="flex mt-20 gap-5 tablet:gap-10">
                  <BsCompass className="text-[60px]" />

                  <div className="">
                    <h3 className="text-[24px] text-left laptop:text-[28px] font-bold  text-[#111]">
                      Energy Efficiency
                    </h3>
                    <p className="text-[20px] text-left max-w-[400px] font-thin text-[#111]">
                      Clean air ducts help to reduce airborne pollutants such as
                      dust, pollen, pet dander, and mold spores, creating a
                      healthier living or working environment.
                    </p>
                  </div>
                </div>
                <div className="flex mt-10  gap-5 tablet:10">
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
                      Energy Efficiency
                    </h3>
                    <p className="text-[20px] text-left max-w-[400px] font-thin text-[#111]">
                      Removing debris from your ductwork allows air to flow more
                      freely, reducing strain on your HVAC system and
                      potentially lowering your energy bills.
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
            Duct Cleaning by EverCool Mechanical
          </h2>
          <div
            id="blog"
            className="tablet:flex mt-5 justify-center items-center  gap-x-6 gap-y-10"
          >
            <div className="">
              <Image
                src={"/images/duct-cleaning2.svg"}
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
