"use client";
import React, { useState } from "react";
import { FiPhoneCall } from "react-icons/fi";
import ModalBtn from "./ModalBtn";
import Image from "next/image";
import BtnBody from "./BtnBody";
import Link from "next/link";

const OURSERVICES = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleIncreasez = () => {
    setIsModalOpen(true);
  };

  const handleClose = () => {
    setIsModalOpen(false);
  };

  return (
    <div
      className={` px-4 relative py-10 tablet:px-16 ${
        isModalOpen ? "formzindex footer__m" : ""
      }`}
    >
      <h2 className="text-[40px] text-center font-extrabold tablet:text-[80px] text-[#000]">
        OUR REVIEWS
      </h2>
      <p className="text-[#d36b1b] font-thin text-[26px] tablet:text-[35px] text-center">
        Creating Comfort, Innovation, and Purity for Your Space{" "}
      </p>

      <div className="laptop:flex gap-20 justify-center py-8">
        <div className="flex flex-col pb-8 laptop:pb-0 gap-10">
          <div className="tablet:flex  gap-10">
            <Image
              src={"/images/os1.webp"}
              alt="service-images"
              width={200}
              height={200}
              className="rounded-full hidden desktop:block min-w-[200px]"
            />
            <Image
              src={"/images/os1.webp"}
              alt="service-images"
              width={150}
              height={150}
              className="rounded-full mx-auto tablet:mx-0 w-[150px] h-[150px] block desktop:hidden "
            />
            <div className="">
              <h3 className="text-[28px] text-center tablet:text-left laptop:text-[40px] font-bold  text-[#111]">
                HVAC SOLUTIONS
              </h3>
              <p className="text-[25px] text-center tablet:text-left max-w-[600px] font-thin text-[#111]">
                Experience ultimate comfort with our HVAC solutions. From expert
                installations to prompt repairs, we ensure your indoor quality
                is just right, all year round.
              </p>
            </div>
          </div>
          {/* 2 */}
          <div className="tablet:flex gap-10">
            <div className="max-w-[200px] ">
              <Image
                src={"/images/os2.webp"}
                alt="service-images"
                width={256}
                height={256}
                className="rounded-full hidden desktop:block min-w-[200px]"
              />
            </div>
            <div className="max-w-[150px] mx-auto block desktop:hidden">
              <Image
                src={"/images/os2.webp"}
                alt="service-images"
                width={256}
                height={256}
                className="rounded-full mx-auto tablet:mx-0  w-[150px] h-[150px] block desktop:hidden "
              />
            </div>
            <div className="">
              <h3 className="text-[28px] text-center tablet:text-left laptop:text-[40px] font-bold  text-[#111]">
                GOOGLE INNOVATIONS{" "}
              </h3>
              <p className="text-[25px] text-center tablet:text-left max-w-[600px] font-thin text-[#111]">
                Discover cutting-edge convenience with our Google products.
                Explore smart thermostat solutions and innovative home
                automation technologies designed to elevate your living space.
              </p>
            </div>
          </div>
          {/* 3 */}
          <div className="tablet:flex gap-10">
            <div className="max-w-[200px] ">
              <Image
                src={"/images/os3.webp"}
                alt="service-images"
                width={256}
                height={256}
                className="rounded-full hidden desktop:block min-w-[200px]"
              />
            </div>
            <div className="max-w-[150px] mx-auto block desktop:hidden">
              <Image
                src={"/images/os3.webp"}
                alt="service-images"
                width={256}
                height={256}
                className="rounded-full mx-auto tablet:mx-0  block desktop:hidden "
              />{" "}
            </div>
            <div className="">
              <h3 className="text-[28px] text-center tablet:text-left laptop:text-[40px] font-bold  text-[#111]">
                WATER PURIFICATION{" "}
              </h3>
              <p className="text-[25px] text-center tablet:text-left max-w-[600px] font-thin text-[#111]">
                Refreshing reverse osmosis systems to comprehensive whole house
                water purification and efficient water softeners, we ensure your
                water is clean, pure, and perfectly suited for your needs.
              </p>
            </div>
          </div>
        </div>
        <div className="bg-[#171717]  p-4 py-[50px] rounded-md">
          <div className="border h-full border-[#5a5d62] mx-auto rounded-md flex flex-col items-center gap-8 p-[25px] laptop:p-[50px]">
            <FiPhoneCall className="text-[#fc901f] text-center text-[50px] tablet:text-[70px]"></FiPhoneCall>
            <h3 className="text-[25px] font-bold text-center text-[#fff]">
              TECHNICAL SUPPORT
            </h3>
            <p className="text-[25px]  text-center text-[#fff]">
              Fast and Reliable with 24/7
              <br /> emergency service.{" "}
            </p>

            <Link href={"tel:407-698-3471"}>
              <p className="text-[40px] font-bold text-center text-[#d36b1b]">
                407-698-3471
              </p>
            </Link>
            <BtnBody
              text={"CALL/TEXT"}
              handleIncreasez={handleIncreasez}
              handleClose={handleClose}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default OURSERVICES;
