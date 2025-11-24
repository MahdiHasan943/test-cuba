import Image from "next/image";
import React from "react";

const page = () => {
  return (
    <div>
      <div className="max-w-[1400px] text-[#111] mx-auto py-4 px-4 desktop:px-16">
        <div
          className="rounded-lg h-[280px] tablet:h-[580px]"
          style={{
            backgroundImage: 'url("/ConditionerFilter.jpeg")',
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          {/* Other content can go here */}
        </div>
        <div className="py-4">
          <h1 className="text-[28px]  desktop:text-[48px] font-bold">
            Where to Find the Air Conditioner Filter?
          </h1>
          <p className="text-[18px]">
            The location of the air conditioner filter can vary depending on the
            type of unit you have. Here are the common places to check:
          </p>
          <h3 className="text-[18px] desktop:text-[28px] font-semibold">
            1. Central Air Conditioning System
          </h3>
          <p className="text-[18px]">
            For central air conditioning systems, the filter is usually located
            in one of the following places:
          </p>
          <ul className="text-[18px]">
            <li>
              <strong>Return Air Duct:</strong> The return air duct is where the
              air returns to the AC system to be cooled again. The filter is
              often found behind a vent grill in a wall, ceiling, or utility
              closet.
            </li>
            <li>
              <strong>Air Handler Unit:</strong> The air handler unit is
              typically located in a basement, attic, or utility closet. The
              filter may be inside or next to the air handler unit. Look for a
              slot or compartment where the filter slides in and out.
            </li>
          </ul>

          <h3 className="text-[18px] desktop:text-[28px] font-semibold">
            2. Window Air Conditioning Unit
          </h3>
          <p className="text-[18px]">
            In window air conditioning units, the filter is usually located
            behind the front grill. Here’s how to find it:
          </p>
          <ul className="text-[18px]">
            <li>Turn off the AC unit.</li>
            <li>Remove the front panel or grill.</li>
            <li>Locate the filter directly behind the grill.</li>
          </ul>

          <h3 className="text-[18px] desktop:text-[28px] font-semibold">
            3. Ductless Mini-Split System
          </h3>
          <p className="text-[18px]">
            Ductless mini-split systems have filters located in the indoor unit.
            To find the filter:
          </p>
          <ul className="text-[18px]">
            <li>Turn off the AC unit.</li>
            <li>Open the front cover of the indoor unit.</li>
            <li>The filter will be located directly behind the cover.</li>
          </ul>

          <h2 className="text-[22px] desktop:text-[36px] font-semibold">
            How to Change or Clean the Air Conditioner Filter?
          </h2>
          <h3 className="text-[18px] desktop:text-[28px] font-semibold">
            For Disposable Filters:
          </h3>
          <ul className="text-[18px]">
            <li>Turn off the AC unit.</li>
            <li>Remove the old filter.</li>
            <li>
              Insert the new filter, making sure the arrows on the filter frame
              match the airflow direction.
            </li>
            <li>Close any panels or grills and turn the AC unit back on.</li>
          </ul>

          <h3 className="text-[18px] desktop:text-[28px] font-semibold">
            For Washable Filters:
          </h3>
          <ul className="text-[18px]">
            <li>Turn off the AC unit.</li>
            <li>Remove the filter.</li>
            <li>Clean the filter with water and mild detergent.</li>
            <li>Let the filter dry completely before reinserting it.</li>
            <li>
              Replace the filter, close any panels or grills, and turn the AC
              unit back on.
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default page;
