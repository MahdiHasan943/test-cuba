"use client";
import React from "react";
import { Oswald, Rubik } from "next/font/google";
import BookBtn from "./BookBtn";
import { motion } from "framer-motion";
import { textVariant2, textVariant3 } from "@/font-utils/motion";
// const oswal = Oswald({
//   weight: ["200", "300", "400", "500", "600", "700"],
//   subsets: ["latin"],
//   display: "swap",
// });
const oswal = Rubik({
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin"],
  display: "swap",
});

const Hero = () => {
  return (
    <>
      <div className="hidden tablet:block">
        <main
          className={`main gs:h-[230px] gultra:h-[250px]   h-[200px] tablet:h-auto laptop:h-auto   landScapeLaptop:h-[500px] desktop:h-[44vh]   seventeenii:h-[35vh] abovtwosounaids:h-[300px] wildScreen:h-[60vh]   laptop:px-6 desktop:px-16 laptop:py-20`}
        >
          <div
            className={` h-[100%] laptop:pb-[150px] aboveDesktop:px-16   tablet:pt-[40px] largeMonitor:pt-[100px]   w-full max-w-[1400px]`}
          >
            <motion.h1
              variants={textVariant2}
              initial="hidden"
              whileInView="show"
              className={`text-[26px] leading-[32px] mb-4 pt-[30px] tablet:pt-0 px-6   font-extrabold tablet:mb-8 tablet:text-[44px] tablet:leading-[50px] desktop:text-[66px] desktop:leading-[73px] largeMonitor:text-[80px] largeMonitor:leading-[90px] laptop:mb-8 text-white ${oswal.className}`}
            >
              Orlando's Trusted Air <br />
              Conditioning & <span className="text-[#d36b1b]">Heating </span>
              <br></br>Company
            </motion.h1>
            <div
              className={`w-full max-w-[1900px] pb-[30px] tablet:pb-0 test_purpose flex justify-start`}
            >
              <motion.div
                className="px-6"
                variants={textVariant3}
                initial="hidden"
                whileInView="show"
              >
                <BookBtn text={"FREE ESTIMATE"} />
              </motion.div>
            </div>
          </div>
          <video src={"/herov.mp4"} autoPlay muted loop className={`video`} />
        </main>
      </div>
      <div className="block tablet:hidden m-0 p-0">
        <div
          className="bg-center bg-cover bg-no-repeat w-full rounded-md min-h-[280px]  tablet:mt-0 laptop:min-h-[500px]"
          style={{
            backgroundImage: "url('/hero_image_for_everl_mechanical.webp')",
          }}
          aria-label="Reverse osmosis system"
        >
          <h1
            className={`text-[28px] leading-[36px] mb-4 pt-[40px] tablet:pt-0 px-6   font-extrabold tablet:mb-8 tablet:text-[44px] tablet:leading-[50px] laptop:text-[80px] laptop:leading-[90px] laptop:mb-8 text-white ${oswal.className}`}
          >
            Orlando's Trusted Air <br />
            Conditioning & <span className="text-[#d36b1b]">Heating </span>
            <br></br>Company
          </h1>
          <div
            className={`w-full max-w-[1900px] pb-[30px] tablet:pb-0 test_purpose flex justify-start`}
          >
            <div className="px-6">
              <BookBtn text={"FREE ESTIMATE"} />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Hero;
