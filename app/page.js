import Banner from "@/components/Home/Banner";
import Hero from "@/components/Home/Hero";
import OURSERVICES from "@/components/Home/OURSERVICES";
import Reviews from "@/components/Home/Reviews";
import Text_section from "@/components/Home/Text_section";
import Image from "next/image";
export const metadata = {
  title: "#1 Air Conditioning & Heating Company Orlando | EverCool Mechanical",
  description:
    "Trusted by Orlando homeowners for superior air conditioning & heating services. From installation to repair, we've got you covered. Contact us for a free quote.",
};
export default function Home() {
  return (
    <main className=" ">
      <Hero></Hero>
      <Banner />
      <Text_section />
      <OURSERVICES />
      <Reviews />
    </main>
  );
}
