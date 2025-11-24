import BlogList from "@/components/Home/BlogList";
import React from "react";

const Page = () => {
  return (
    <div>
      <div className="bg-gradient-to-r h-[160px] tablet:min-h-[280px] from-[#0b4e9d] via-[#1266cb] to-[#0f85df]">
        <div className="max-w-[1400px] flex justify-center items-center h-[160px] tablet:min-h-[280px] mx-auto">
          <h2 className="text-[32px] laptop:text-[88px] text-[#fff] font-extrabold">
            Our Blog
          </h2>
        </div>
      </div>
      <div className="max-w-[1400px] mx-auto px-4 laptop:px-16 py-10 laptop:16">
        <BlogList />
      </div>
    </div>
  );
};

export default Page;
