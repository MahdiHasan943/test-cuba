import Image from "next/image";
import React from "react";

const page = () => {
  return (
    <div>
      <div className="max-w-[1400px] text-[#111] mx-auto py-4 px-4 desktop:px-16">
        <div
          className="rounded-lg h-[280px] tablet:h-[580px]"
          style={{
            backgroundImage:
              'url("/images/screenshot_2023-09-26_at_103805_am.png")',
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          {/* Other content can go here */}
        </div>
        <div className="py-4 ">
          <h1 className="text-[28px]  desktop:text-[48px] font-bold">
            How Often Should You Change Your HVAC Filter?
          </h1>

          <h3 className=" mt-2 text-[18px] desktop:text-[28px] font-semibold">
            Standard Recommendation
          </h3>
          <p className="text-[18px]">
            Most HVAC filters should be replaced every 1 to 3 months. However,
            the exact timeframe can vary based on several factors:
          </p>
          <p className="text-[18px] py-2">
            <strong>Type of Filter:</strong> Different filters have different
            lifespans. For example, HEPA filters can last up to 6 to 12 months,
            while standard fiberglass filters may need changing every month.
          </p>
          <p className="text-[18px] py-2">
            <strong>Usage:</strong> If your HVAC system runs frequently, you
            might need to change the filter more often. During peak seasons,
            such as summer and winter, the system works harder, which can clog
            the filter faster.
          </p>
          <p className="text-[18px]">
            <strong>Allergies:</strong> If anyone in your household has
            allergies, a cleaner filter can help reduce allergens. In such
            cases, it might be necessary to change the filter more frequently.
          </p>

          <h3 className=" mt-4 text-[18px] desktop:text-[28px] font-semibold">
            Signs That Indicate It’s Time to Replace the Filter
          </h3>
          <p className="text-[18px] py-2">
            <strong>Reduced Airflow:</strong> If the airflow from your vents
            seems weak, it could be a sign that the filter is clogged and needs
            replacing.
          </p>
          <p className="text-[18px]">
            <strong>Increased Energy Bills:</strong> A clogged filter forces
            your HVAC system to work harder, leading to higher energy bills. If
            you notice a sudden increase in your energy costs, check the filter.
          </p>
          <p className="text-[18px] py-3">
            <strong>Visible Dirt and Dust:</strong> If you can see dirt and dust
            on the filter, it's time for a replacement. A dirty filter is less
            effective at trapping particles.
          </p>
          <p className="text-[18px]">
            <strong>Unpleasant Odors:</strong> If you detect musty or stale
            odors coming from your vents, it could be due to a dirty filter.
            Replacing the filter can help eliminate these smells.
          </p>

          <h2 className="text-[22px] mt-3 desktop:text-[36px] font-semibold">
            Tips for Changing Your HVAC Filter
          </h2>
          <p className="text-[18px] mt-4 ">
            <strong>Turn Off the System:</strong> Always turn off your HVAC
            system before replacing the filter to avoid any damage.
          </p>
          <p className="text-[18px] mt-4 ">
            <strong>Check the Size:</strong> Ensure you get the correct size
            filter. Check the dimensions on the old filter or consult your HVAC
            system’s manual.
          </p>
          <p className="text-[18px]">
            <strong>Install Properly:</strong> Make sure the new filter is
            installed correctly, following the arrows on the filter that
            indicate airflow direction.
          </p>
          <p className="text-[18px] mt-4 ">
            <strong>Regular Checks:</strong> Even if you follow the standard
            recommendation, it's a good idea to check your filter regularly.
            Every month is a good practice.
          </p>
        </div>
      </div>
    </div>
  );
};

export default page;
