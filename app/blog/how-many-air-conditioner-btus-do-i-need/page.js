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
              'url("/images/evolution-extreme-26-variable-speed-air-conditioner-red-shield-186C.png")',
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          {/* Other content can go here */}
        </div>
        <div className="py-4">
          <h1 className="text-[28px]  desktop:text-[48px] font-bold">
            How Many Air Conditioner BTUs Do I Need?
          </h1>

          <h2 className="text-[22px]     desktop:text-[36px] font-semibold">
            Important Factors to Consider
          </h2>

          <h3 className="text-[20px] mt-4  desktop:text-[32px] font-semibold">
            Room Size
          </h3>

          <h4 className="text-[18px] desktop:text-[28px] font-semibold">
            Small Rooms (up to 150 sq. ft.)
          </h4>
          <p className="text-[18px]">
            For smaller rooms, like a cozy bedroom or a small office, an air
            conditioner with around 5,000 BTUs is usually enough. This amount of
            cooling power can keep the room comfortable without overworking the
            unit.
          </p>

          <h4 className="text-[18px] desktop:text-[28px] font-semibold">
            Medium Rooms (150-250 sq. ft.)
          </h4>
          <p className="text-[18px]">
            Medium-sized rooms, such as a larger bedroom or a family room,
            generally need an AC unit with 8,000 BTUs. This level of power helps
            ensure that the room stays cool even if it’s a bit bigger.
          </p>

          <h4 className="text-[18px] desktop:text-[28px] font-semibold">
            Large Rooms (250-350 sq. ft.)
          </h4>
          <p className="text-[18px]">
            If the space is bigger, like a spacious living room or an open area,
            you’ll need an AC with about 12,000 BTUs. This will provide enough
            cooling to cover the extra space effectively.
          </p>

          <h4 className="text-[18px] desktop:text-[28px] font-semibold">
            Extra Large Rooms (350-450 sq. ft.)
          </h4>
          <p className="text-[18px]">
            For very large rooms, such as a big family room or a large open-plan
            area, look for an air conditioner with around 15,000 BTUs. This will
            ensure the unit can handle the extra size and keep the room cool.
          </p>

          <h3 className="text-[20px] mt-4  desktop:text-[32px] font-semibold">
            Room Conditions
          </h3>

          <h4 className="text-[18px] desktop:text-[28px] font-semibold">
            Sunlight
          </h4>
          <p className="text-[18px]">
            Rooms that get a lot of direct sunlight can heat up quickly. If the
            room has lots of windows or is in a sunny spot, you might need an
            air conditioner with a higher BTU rating to balance out the extra
            heat from the sun.
          </p>

          <h4 className="text-[18px] desktop:text-[28px] font-semibold">
            Number of People
          </h4>
          <p className="text-[18px]">
            More people in a room means more heat. If the room is frequently
            used by several people at once, such as a living room where family
            and friends gather, a higher BTU unit will help maintain a
            comfortable temperature.
          </p>

          <h4 className="text-[18px] desktop:text-[28px] font-semibold">
            Appliances and Electronics
          </h4>
          <p className="text-[18px]">
            Appliances like computers, TVs, and kitchen equipment produce heat.
            If the room has a lot of these devices, you might need extra BTUs to
            cool the room effectively because these items add to the overall
            heat load.
          </p>

          <h3 className="text-[20px] mt-4  desktop:text-[32px] font-semibold">
            Insulation and Windows
          </h3>

          <h4 className="text-[18px] desktop:text-[28px] font-semibold">
            Insulation
          </h4>
          <p className="text-[18px]">
            Good insulation helps keep the cool air inside and the heat outside.
            If your room is well-insulated, it retains cool air better, so you
            might not need as many BTUs. On the other hand, if the insulation is
            poor, the room may require a more powerful AC to maintain a
            comfortable temperature.
          </p>

          <h4 className="text-[18px] desktop:text-[28px] font-semibold">
            Windows
          </h4>
          <p className="text-[18px]">
            Rooms with large or many windows can let in a lot of heat. If the
            windows are not well-shaded or have little insulation, the room can
            get warmer. In such cases, a higher BTU rating is beneficial to
            counteract the extra heat coming through the windows.
          </p>

          <h2 className="text-[22px]  mt-4   desktop:text-[36px] font-semibold">
            Conclusion
          </h2>
          <p className="text-[18px]">
            Choosing the right BTU rating for an air conditioner involves
            considering the room’s size, sunlight exposure, the number of people
            and electronics, and the room’s insulation and windows. By taking
            these factors into account, you can select an air conditioner that
            will keep the room comfortably cool without wasting energy. If
            unsure, a professional can provide personalized advice to help
            choose the best unit for your needs.
          </p>
        </div>
      </div>
    </div>
  );
};

export default page;
