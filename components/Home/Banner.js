import Image from "next/image";
import React from "react";
import Link from "next/link";

const Banner = () => {
  return (
    <div className="px-4 bannaer_animation">
      <div className="w-full mt-[-30px]   tablet:mt-[50px]  laptop:mt-[0px] desktop:mt-[120px] largeMonitor:mt-[200px]   seventeenii:mt-[250px]  z-50">
        <div className="bg_banner  py-5 px-6  laptop:px-16 flex justify-between  h-[156px] tablet:h-[240px] w-full max-w-[1200px] mx-auto">
          <div className="flex flex-col gap-2 tablet:gap-6">
            <h2 className="text-white text-[16px] tablet:text-[36px] font-bold">
              {" "}
              Now Offering Financing{" "}
            </h2>
            <Image
              src={"/images/Screenshot_1-1920w.webp"}
              width={150}
              height={100}
              alt="offer text"
              className="hidden tablet:block"
            />

            <Image
              src={"/images/Screenshot_1-1920w.webp"}
              width={100}
              height={100}
              alt="offer text"
              className="block tablet:hidden"
            />

            <p className="text-white  text-[13px] tablet:text-[26px] font-bold">
              up to 24 months*
            </p>
          </div>

          <div className="flex flex-col  justify-between items-center  gap-2 tablet:gap-6">
            <Image
              src={"/images/Screenshot_4-1920w.webp"}
              width={308}
              height={68}
              alt="offer text"
              className="hidden tablet:block"
            />

            <div className="overflow-hidden max-w-[180px]">
              <Image
                src={"/images/Screenshot_4-1920w.webp"}
                width={308}
                height={68}
                alt="offer text"
                className="block  tablet:hidden"
              />
            </div>

            <Link href="https://wisetack.us/#/8uybe9s/prequalify">
              <div className="text-center btn_bg bg-gradient-to-r from-[#d36b1b] to-[#fe9320] rounded-full text-white py-2 px-4  laptop:py-2 laptop:px-6 gap-2">
                <span className="font-bold text-[12px] laptop:text-[22px]">
                  PRE-QUALIFY NOW
                </span>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Banner;
