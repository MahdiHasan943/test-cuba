import Script from "next/script";

const page = () => {
  return (
    <div>
      <div className="bg-gradient-to-r h-[160px] tablet:min-h-[280px] from-[#0b4e9d] via-[#1266cb] to-[#0f85df]">
        <div className="max-w-[1400px] flex justify-center items-center h-[160px] tablet:min-h-[280px] mx-auto">
          <h1 className="text-[32px] laptop:text-[88px] text-[#fff] font-extrabold">
            Areas We Serve
          </h1>
        </div>
      </div>
      <div className="max-w-[1400px] mx-auto px-4 laptop:px-16 py-10 laptop:16">
        <div>
          {/* <h2 className="text-[#111] font-bold text-[40px]">Our Areas</h2> */}
          <div id="slmp-geojuice-container"></div>

          {/* Geojuice Script */}
          <Script
            type="text/javascript"
            id="slmp-js-js"
            data-id="11685"
            data-zoom="9"
            data-token="YWOKrxpxY9s3Ff30ttrdiM6x6HkYBri7Re2rd53z"
            data-num_checkins="2"
            src="https://www.surefirelocal.com/public/slmp-geojuice/v1/dist/js/main.min.js"
            strategy="afterInteractive" // Ensures the script is loaded after the page has been interactive
          />
        </div>
      </div>
    </div>
  );
};

export default page;
