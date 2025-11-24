"use client";
import { Popover, Transition } from "@headlessui/react";
import { BsChevronDown, BsPhoneFlip, BsXLg } from "react-icons/bs";
import { BiMessageRoundedDetail } from "react-icons/bi";

import { Fragment } from "react";
import Link from "next/link";
import { FiPhoneCall } from "react-icons/fi";

export default function ModalBtn({ text }) {
  return (
    <>
      <div className="hidden tablet:block">
        <Popover className="">
          {({ open }) => (
            <>
              <Popover.Button
                className={`
                ${open ? "text-white" : "text-white/90"}
               flex outline-none focus:border-0 items-center btn_bg bg-gradient-to-r from-[#d36b1b] to-[#fe9320] rounded-full text-white py-2 px-3  laptop:py-2 laptop:px-6 gap-2`}
              >
                <BsPhoneFlip className="text-[#fff] mb-[-5px] hover:scale-[1.3] duration-300 delay-100 ease-linear text-[18px]" />
                <span className="font-semibold laptop:font-bold text-[12px] laptop:text-[22px]">
                  {" "}
                  {text}
                </span>
              </Popover.Button>
              <Transition
                as={Fragment}
                enter="transition ease-out duration-200"
                enterFrom="opacity-0 translate-y-1"
                enterTo="opacity-100 translate-y-0"
                leave="transition ease-in duration-150"
                leaveFrom="opacity-100 translate-y-0"
                leaveTo="opacity-0 translate-y-1"
              >
                <Popover.Panel className="absolute top-[200%] right-0 z-10 mt-3 w-screen max-w-sm  transform px-4 sm:px-0 lg:max-w-3xl">
                  <div className="overflow-hidden rounded-lg shadow-lg ring-1 ring-black/5">
                    <div className="relative grid gap-8 rounded-lg bg-white p-7 lg:grid-cols-2">
                      <Popover.Button
                        className={`
                absolute top-[20px] right-[20px]
               `}
                      >
                        <BsXLg className="text-[#000] text-[20px]" />
                      </Popover.Button>
                      <p className="text-[22px]">Click to Call or Message Us</p>
                      <Link
                        href={"tel:(407) 698-3471"}
                        className="flex gap-4 items-center "
                      >
                        <span className="bg-[#d36b1b] flex justify-center items-center p-[10px] rounded-full">
                          <FiPhoneCall className="text-[#fff]  font-bold text-[22px] " />
                        </span>

                        <span className="text-[26px] font-semibold text-[#d36b1b]">
                          (407) 698-3471
                        </span>
                      </Link>

                      <Link
                        href={"sms:(407) 698-3471"}
                        className="flex gap-4 items-center "
                      >
                        <span className="bg-[#d36b1b] flex justify-center items-center p-[10px] rounded-full">
                          <BiMessageRoundedDetail className="text-[#fff] font-bold text-[22px] " />
                        </span>

                        <span className="text-[26px] font-semibold text-[#d36b1b]">
                          (407) 698-3471
                        </span>
                      </Link>
                    </div>
                  </div>
                </Popover.Panel>
              </Transition>
            </>
          )}
        </Popover>
      </div>

      <div className="block overflow-hidden z-[999999999999999999999999999999!important] tablet:hidden">
        <Popover className="z-[999999999999999999999999999999!important]">
          {({ open }) => (
            <>
              <Popover.Button
                className={`
                ${open ? "text-white" : "text-white/90"}
               flex outline-none focus:border-0 items-center btn_bg bg-gradient-to-r from-[#d36b1b] to-[#fe9320] rounded-full text-white py-2 px-5  laptop:py-2 laptop:px-6 gap-2`}
              >
                <BsPhoneFlip className="text-[#fff] hover:scale-[1.3] duration-300 delay-100 ease-linear text-[18px]" />
                <span className="font-semibold laptop:font-bold text-[13px] laptop:text-[22px]">
                  {" "}
                  407-698-3471
                </span>
              </Popover.Button>
              <Transition
                as={Fragment}
                enter="transition ease-out duration-200"
                enterFrom="opacity-0 translate-y-1"
                enterTo="opacity-100 translate-y-0"
                leave="transition ease-in duration-150"
                leaveFrom="opacity-100 translate-y-0"
                leaveTo="opacity-0 translate-y-1"
              >
                <Popover.Panel className="absolute z-[99999999999999999999999999999!important] top-0 min-h-screen left-0 bg-gradient-to-r from-[#e64c00] to-[#fe9320] w-screen transform">
                  <div className="">
                    <div className="relative grid gap-8  p-7 lg:grid-cols-2">
                      <Popover.Button
                        className={`
                absolute top-[20px] right-[20px]
               `}
                      >
                        <BsXLg className="text-[#fff] text-[20px]" />
                      </Popover.Button>
                      <p className="text-[22px] pb-8 pt-10 text-[#fff]">
                        Click to Call or Message Us
                      </p>
                      <Link
                        href={"tel:(407) 698-3471"}
                        className="flex gap-4 border border-[#fff] rounded-full py-3 px-3 items-center "
                      >
                        <span className=" flex justify-center items-center p-[10px] rounded-full">
                          <FiPhoneCall className="text-[#fff]  font-bold text-[22px] " />
                        </span>

                        <span className="text-[26px] font-semibold text-[#fff]">
                          (407) 698-3471
                        </span>
                      </Link>

                      <Link
                        href={"sms:(407) 698-3471"}
                        className="flex gap-4 border border-[#fff] rounded-full py-3 px-3 items-center "
                      >
                        <span className="bg-[] flex justify-center items-center p-[10px] rounded-full">
                          <BiMessageRoundedDetail className="text-[#fff] font-bold text-[27px] " />
                        </span>

                        <span className="text-[26px] font-semibold text-[#fff]">
                          (407) 698-3471
                        </span>
                      </Link>
                    </div>
                  </div>
                </Popover.Panel>
              </Transition>
            </>
          )}
        </Popover>
      </div>
    </>
  );
}
