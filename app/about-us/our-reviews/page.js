import Reviews from "@/components/Home/Reviews";
import Image from "next/image";
import Link from "next/link";
export const metadata = {
  title: "Our Reviews (EverCool Mechanical)",
  description: "Our Reviews (EverCool Mechanical)",
};
const page = () => {
  return (
    <>
      {" "}
      <section>
        <div className="bg-gradient-to-r from-[#0b4e9d] via-[#1266cb] to-[#0f85df] ">
          <div className=" grid grid-cols-1 tablet:grid-cols-2 max-w-[1400px] px-4 laptop:px-16 py-10 laptop:py-20 mx-auto w-full  gap-4">
            <div className="flex flex-col justify-center ">
              <p className="text-[25px] laptop:text-[30px] text-[#dcd7d7]">
                listen to your local neighbors
              </p>
              <h1 className="text-[#fff] text-[35px] font-extrabold laptop:text-[66px]">
                Our Satisfied Customers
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
                backgroundImage: "url('/Dealer-HandshakeWithCoupleHP.webp')",
              }}
              aria-label="Water heating system"
            ></div>
          </div>
        </div>
        {/* section two */}
        <div className="bg-gradient-to-r from-[#332924] to-[#111] py-10">
          <div className="  max-w-[1400px] px-4 laptop:px-16 py-10 laptop:py-20 mx-auto w-full  gap-20">
            <div className=" text-center">
              <p className="text-[25px] laptop:text-[26px] text-[#fff]">
                At EverCool Mechanical, our customers’ satisfaction is our top
                priority. We take pride in delivering high-quality HVAC and
                specialty services that exceed expectations. Don’t just take our
                word for it—read what our customers have to say about their
                experiences with EverCool Mechanical.
              </p>
            </div>
          </div>
        </div>

        {/* <div className="w-full review_bg py-[50px] px4 tablet:px-16 min-h-[480px]">
          <h2 className="text-[40px] text-center tablet:text-[80px] text-white">
            Customer Reviews
          </h2>
          <p className="text-white text-[22px] text-center">
            WHAT IS OUR LOCAL COMMUNITY SAYING?
          </p>
          <div ref={iframeContainerRef} className="max-w-[1000px] mx-auto">
     
          </div>
        </div> */}
        <Reviews />
        {/* <Reviews /> */}

        {/* section3 */}
        <div className="bg-gradient-to-r from-[#332924] to-[#111] py-10">
          <div className="  max-w-[1400px] px-4 laptop:px-16 py-10 laptop:py-20 mx-auto w-full  gap-20">
            <div className=" text-center">
              <p className="text-[25px] laptop:text-[26px] text-[#fff]">
                At EverCool Mechanical, we strive to provide the highest level
                of service and customer satisfaction. We are dedicated to
                continuous improvement and always welcome your feedback. Thank
                you for trusting us with your HVAC and specialty service needs.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default page;
