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
            backgroundImage: 'url("/bryant-dealer-servicing-furnace.avif")',
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          {/* Other content can go here */}
        </div>
        <div className="py-4">
          <h1 className="text-[28px]  desktop:text-[48px] font-bold">
            How Often Should You Service Your Air Conditioner?
          </h1>
          <p className="text-[18px]">
            Keeping your air conditioner in good shape requires regular service
            and maintenance. How often should you do it? Here's a simple guide
            to help you stay on top of your AC's needs.
          </p>

          <h3 className="text-[18px] desktop:text-[28px] font-semibold">
            Annual Service
          </h3>
          <p className="text-[18px]">
            Most experts recommend servicing your air conditioner at least once
            a year. Ideally, this should be done in the spring before the
            cooling season starts. Annual service includes checking the
            refrigerant levels, cleaning the coils, inspecting the electrical
            components, and ensuring everything is working correctly.
          </p>

          <h3 className="text-[18px] desktop:text-[28px] font-semibold">
            Bi-Annual Service
          </h3>
          <p className="text-[18px]">
            In areas with extreme weather conditions, it might be beneficial to
            service your air conditioner twice a year. This includes a check-up
            in the spring and another in the fall. Bi-annual service ensures
            your system is ready for both the cooling and heating seasons.
          </p>

          <h3 className="text-[18px] desktop:text-[28px] font-semibold">
            Monthly Maintenance
          </h3>
          <p className="text-[18px]">
            While professional service is crucial, there are simple tasks you
            can perform monthly to keep your AC running smoothly:
          </p>
          <ul className="list-disc pl-8 text-[18px]">
            <li>
              <strong>Change the Filters:</strong> Replace or clean the air
              filters every month to ensure good airflow and efficiency.
            </li>
            <li>
              <strong>Inspect the Thermostat:</strong> Check your thermostat
              settings and batteries to ensure it’s functioning correctly.
            </li>
            <li>
              <strong>Clear Debris:</strong> Remove any debris from around the
              outdoor unit to maintain good airflow.
            </li>
          </ul>

          <h3 className="text-[18px] desktop:text-[28px] font-semibold">
            Signs Your Air Conditioner Needs Service
          </h3>
          <p className="text-[18px]">
            Even with regular maintenance, sometimes your AC might need extra
            attention. Look out for these signs:
          </p>
          <ul className="list-disc pl-8 text-[18px]">
            <li>Reduced cooling performance</li>
            <li>Unusual noises like banging or hissing</li>
            <li>Increased energy bills</li>
            <li>Bad odors like musty or burning smells</li>
          </ul>

          <h3 className="text-[18px] desktop:text-[28px] font-semibold">
            Why Regular AC Service is Important
          </h3>
          <p className="text-[18px]">
            Regular air conditioner service offers several benefits:
          </p>
          <ul className="list-disc pl-8 text-[18px]">
            <li>
              <strong>Improved Efficiency:</strong> Regular maintenance helps
              your AC run more efficiently, reducing energy costs.
            </li>
            <li>
              <strong>Longer Lifespan:</strong> Routine service can extend the
              life of your unit.
            </li>
            <li>
              <strong>Better Air Quality:</strong> Clean filters and coils mean
              better air quality in your home.
            </li>
            <li>
              <strong>Fewer Repairs:</strong> Preventive maintenance can catch
              issues before they become major problems.
            </li>
          </ul>

          <h3 className="text-[18px] desktop:text-[28px] font-semibold">
            Choosing a Professional AC Service
          </h3>
          <p className="text-[18px]">
            When selecting an HVAC professional for your air conditioner
            service, consider the following:
          </p>
          <ul className="list-disc pl-8 text-[18px]">
            <li>
              <strong>Experience and Certification:</strong> Ensure the
              technician is certified and experienced.
            </li>
            <li>
              <strong>Customer Reviews:</strong> Look for reviews and
              testimonials from previous customers.
            </li>
            <li>
              <strong>Service Guarantees:</strong> A good service provider will
              offer guarantees on their work.
            </li>
            <li>
              <strong>Upfront Pricing:</strong> Choose a company that provides
              transparent and upfront pricing.
            </li>
          </ul>

          <h2 className="text-[22px] desktop:text-[36px] font-semibold">
            Conclusion
          </h2>
          <p className="text-[18px]">
            Regular air conditioner service ensures your system works
            efficiently, lasts longer, and provides better air quality. While
            annual professional service is essential, simple monthly maintenance
            can also keep your AC running smoothly. If you’re looking for
            reliable AC repair or maintenance, contact{" "}
            <Link className="text-[blue]" href={"/"}>
              EverCool Mechanical
            </Link>{" "}
            for expert assistance.
          </p>
        </div>
      </div>
    </div>
  );
};

export default page;
