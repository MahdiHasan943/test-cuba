import Image from "next/image";
import Link from "next/link";
import React from "react";

const page = () => {
  return (
    <div>
      <div className="max-w-[1400px] text-[#111] mx-auto py-4 px-4 desktop:px-16">
        <div
          className="rounded-lg h-[280px] tablet:h-[580px]"
          style={{
            backgroundImage:
              'url("/bryant-airquality-tech-wide_original.webp")',
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          {/* Other content can go here */}
        </div>
        <div className="py-4">
          <h1 className="text-[28px]  desktop:text-[48px] font-bold">
            Does an Air Conditioner Filter Smoke?
          </h1>
          <p className="text-[18px]">
            The ability of your air conditioner to filter smoke depends mostly
            on the type of filter it has. Standard filters are not very
            effective at filtering smoke. For better results, you should upgrade
            to a HEPA filter or use an air purifier with an activated carbon
            filter along with your AC.
          </p>

          <h2 className="text-[22px] desktop:text-[36px] font-semibold">
            Tips for Improving Indoor Air Quality During Smoke Events
          </h2>
          <ul className="text-[18px]">
            <li>
              <strong>Upgrade Your Filter:</strong> If your AC can use a HEPA
              filter, upgrading to one can greatly reduce smoke particles in
              your home.
            </li>
            <li>
              <strong>Use an Air Purifier:</strong> An air purifier with a HEPA
              and activated carbon filter can work with your AC to improve
              indoor air quality.
            </li>
            <li>
              <strong>Seal Your Home:</strong> Close windows and doors to keep
              outdoor smoke from coming in. Use weather stripping to seal any
              gaps.
            </li>
            <li>
              <strong>Limit Indoor Pollutants:</strong> Avoid activities that
              create indoor smoke, like burning candles or using a fireplace.
            </li>
            <li>
              <strong>Regular Maintenance:</strong> Keep your AC and air
              purifier filters clean and replace them regularly to keep them
              working well.
            </li>
          </ul>

          <h2 className="text-[22px] desktop:text-[36px] font-semibold">
            Types of Air Filters
          </h2>
          <h3 className="text-[18px] desktop:text-[28px] font-semibold">
            Standard Filters
          </h3>
          <p className="text-[18px]">
            These are basic filters that come with most AC units. They are made
            of fiberglass or pleated paper and can catch larger particles like
            dust and lint. However, they are not very good at catching tiny
            smoke particles.
          </p>

          <h3 className="text-[18px] desktop:text-[28px] font-semibold">
            HEPA Filters
          </h3>
          <p className="text-[18px]">
            High-Efficiency Particulate Air (HEPA) filters can catch 99.97% of
            tiny particles, including smoke. But not all AC units can use HEPA
            filters because they are thick and can slow down the airflow.
          </p>

          <h3 className="text-[18px] desktop:text-[28px] font-semibold">
            Activated Carbon Filters
          </h3>
          <p className="text-[18px]">
            These filters have activated carbon that can absorb smells and
            gases, including smoke. They work well with HEPA filters to clean
            the air. Activated carbon filters can help reduce smoke smells but
            might not catch all smoke particles.
          </p>

          <h2 className="text-[22px] desktop:text-[36px] font-semibold">
            Conclusion
          </h2>
          <p className="text-[18px]">
            A standard air conditioner filter may not be very good at removing
            smoke particles. However, upgrading to a HEPA filter or using an air
            purifier can greatly improve indoor air quality during smoke events.
            By taking these steps, you can make your home safer and more
            comfortable.
          </p>

          <p className="text-[18px]">
            Need air conditioner repair service?{" "}
            <Link className="text-[blue]" href="/hvac">
              Visit ourservice page.
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default page;
