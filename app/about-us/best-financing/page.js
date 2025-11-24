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
  title: "Financing EverCool Mechanical",
  description: "Financing  EverCool Mechanical",
};

const page = () => {
  return (
    <section>
      <div className="bg-gradient-to-r from-[#0b4e9d] via-[#1266cb] to-[#0f85df] ">
        <div className=" grid grid-cols-1 tablet:grid-cols-2 max-w-[1400px] px-4 laptop:px-16 py-10 laptop:py-20 mx-auto w-full  gap-4">
          <div className="flex flex-col justify-center ">
            <p className="text-[25px] laptop:text-[30px] text-[#dcd7d7]">
              Easy Payment Plans for Your Comfort Needs
            </p>
            <h1 className="text-[#fff] text-[35px] font-extrabold laptop:text-[66px]">
              Flexible Financing Options
            </h1>
            <Link className="" href="/hvac/#blog">
              <div className="text-center mt-6 max-w-[200px] btn_bg bg-gradient-to-r from-[#d36b1b] to-[#fe9320] rounded-full text-white py-3 px-4  laptop:py-3 laptop:px-6 gap-2">
                <span className="font-bold text-[13px] laptop:text-[22px]">
                  READ MORE
                </span>
              </div>
            </Link>
          </div>
          <div className="">
            <Image
              src={"/24mo_blue_badge.webp"}
              alt="Financing "
              width={600}
              height={500}
              className="hidden laptop:block laptop:mb-[-200px]"
            />
            <Image
              src={"/24mo_blue_badge.webp"}
              alt="Financing "
              width={300}
              height={300}
              className="block mx-auto laptop:hidden mb-[-100px]"
            />
          </div>
        </div>
      </div>
      {/* section two */}
      <div className="bg-gradient-to-r from-[#332924] to-[#111] py-10">
        <div className="  max-w-[1400px] px-4 laptop:px-16 py-10 laptop:py-20 mx-auto w-full  gap-20">
          <div className=" text-center">
            <h2 className="text-[#fff] py-4 text-[35px] font-extrabold laptop:text-[66px]">
              Affordable Comfort and Quality
            </h2>
            <p className="text-[25px] laptop:text-[26px] text-[#fff]">
              Explore our flexible financing options tailored to make quality
              HVAC and water solutions accessible. With Wisetack offering 0%
              financing for qualified buyers and{" "}
              <a
                className="text-[#fe9320]"
                href="https://dealer.microf.com/?did=0zQ3kK9wJ3zG0xP1dN"
              >
                Microf
              </a>{" "}
              providing osolutions for the not so perfect credit scores,
              achieving comfort has never been more affordable. Discover how
              easy it is to invest in your home's efficiency and comfort with
              EverCool Mechanical.
            </p>
          </div>
        </div>
      </div>
      {/* section3 */}
      <div className="px-4 max-w-[1400px] mx-auto desktop:px-16 py-10">
        <>
          <div class="section-code-example wf-section">
            <div class="container-code-example">
              <div class="content-code-example-1">
                <div class="box-code-example">
                  <div class="margin-bot-24-code-example">
                    <h2 class="title-code-example">
                      We offer financing <br />{" "}
                    </h2>
                  </div>
                  <div class="margin-bot-24-code-example">
                    <p class="paragraph-code-example-lg">
                      We’ve partnered with{" "}
                      <a
                        href="https://wisetack.us/#/8uybe9s/prequalify"
                        target="_blank"
                        class="link-blue"
                      >
                        Wisetack{" "}
                      </a>{" "}
                      to offer our customers flexible financing options, so you
                      can pay over time rather than all at once. The application
                      takes about a minute to complete, and checking your
                      options does not impact your credit score.{" "}
                    </p>
                  </div>
                  <div class="margin-bot-32-code-example">
                    <ul role="list" class="list-code-example">
                      <li class="list-item-code-example">
                        Finance projects up to $25,000*
                      </li>
                      <li class="list-item-code-example">
                        Terms from 3 to 60 months*
                      </li>
                      <li class="list-item-code-example">
                        APRs range from 0 to 35.9%*
                      </li>
                      <li class="list-item-code-example">
                        No hidden fees or compounding interest
                      </li>
                    </ul>
                  </div>
                  <div class="margin-bot-32-code-example">
                    <p class="paragraph-code-example-lg">
                      <a
                        href="https://wisetack.us/#/8uybe9s/prequalify"
                        class="link-blue"
                      >
                        Prequalify today
                      </a>{" "}
                      with no impact to your credit and contact us to learn
                      about financing your next project!
                    </p>
                  </div>
                  <div class="margin-bot-32-code-example">
                    <a
                      href="https://wisetack.us/#/8uybe9s/prequalify"
                      class="btn-code-example buttonh w-button"
                    >
                      PREQUALIFY NOW{" "}
                    </a>
                  </div>
                  <p
                    className="paragraph-code-example"
                    style={{ fontSize: "16px" }}
                  >
                    *All financing is subject to credit approval. Your terms may
                    vary. Payment options through Wisetack are provided by our
                    lending partners. For example, a $1,200 purchase could cost
                    $104.89 a month for 12 months, based on an 8.9% APR, or $400
                    a month for 3 months, based on a 0% APR. Offers range from
                    0-35.9% APR based on creditworthiness. No other financing
                    charges or participation fees. See additional terms at{" "}
                    <a
                      href="http://wisetack.com/faqs"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link-blue"
                    >
                      http://wisetack.com/faqs
                    </a>
                    .
                  </p>
                </div>
                <img
                  src="https://assets.website-files.com/5f194315e6b47c1697925302/63ff515202d8072e4de31a7c_offers-mockup%402x%201%20(1)%20(1).png"
                  loading="lazy"
                  width="496"
                  alt=""
                  class="iphone-img-code-example"
                />
              </div>
            </div>
          </div>
        </>
      </div>
      <Link href={"https://dealer.microf.com/?did=0zQ3kK9wJ3zG0xP1dN"}>
        {" "}
        <img src="/finance.webp" alt="microsoft" className="w-full" />
      </Link>
    </section>
  );
};

export default page;
