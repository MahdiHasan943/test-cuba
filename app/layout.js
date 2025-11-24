// import { Oswald } from "next/font/google"; // Commenting out Oswald import
import { Rubik } from "next/font/google"; // Importing Rubik
import "./globals.css";
import Header from "@/components/Header/Header";
import Footer from "@/components/Footer/Footer";
import ChatScript from "@/components/ChatScript";
import TagManagerScript from "@/components/TagManagerScript";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Analytics } from "@vercel/analytics/react";
import Script from "next/script";

export const metadata = {
  title: "Ever Cool",
  description: "Air Conditioning & Heating Experts in Central Florida",
};

// Commenting out Oswald and replacing it with Rubik
const rubik = Rubik({
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin"],
  display: "swap",
});
// const oswal = Oswald({
//   weight: ["200", "300", "400", "500", "600", "700"],
//   subsets: ["latin"],
//   display: "swap",
// });

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <meta
          name="google-site-verification"
          content="gTtRVukeUpoGyWbCzdUCvYqIiNVPQ_ci6Xqwi0PdjMw"
        />
        <Script id="google-tag-manager" strategy="afterInteractive">
          {`
            (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
            new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
            j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
            'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','GTM-NV6XLX9Q');
          `}
        </Script>
        {/* knowledge */}
        <script
          async
          src="https://knowledgetags.yextapis.com/embed?key=qWwjcxLf04pQPV9nBDOPEH7JoPkcOr8IhpkFlSXHTYBEzfmC855gU2NZCGuQhXk_&account_id=me&entity_id=11685_uWC2t&locale=en&v=20210504"
          type="text/javascript"
        ></script>
        {/* call tracking */}
        <script async src="//518125.tctm.co/t.js"></script>
      </head>
      <body className={`${rubik.className} relative`}>
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-P7HT537Q"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          ></iframe>
        </noscript>
        <Header />
        {children}
        <Footer />
        <ChatScript />

        {/* jQuery CDN */}
        <Script
          src="https://code.jquery.com/jquery-3.4.1.min.js"
          integrity="sha256-CSXorXvZcTkaix6Yvo6HppcZGetbYMGWSFlBw8HfCJo="
          crossOrigin="anonymous"
          strategy="beforeInteractive"
        />

        {/* Custom jQuery Script */}
        <Script id="custom-form-script" strategy="afterInteractive">
          {`
            jQuery(document).ready(function($){
              var url = 'https://api.promio.com/api/postdata';
              var pAuth = '36E90758-A4E6-4126-B93D-F3D86E63BE6D';
              jQuery( ":input" ).each( function(index, elem) {
                if(jQuery(elem).attr('id') !== undefined){
                  jQuery(elem).attr('name',jQuery(elem).attr('id'));
                }
              });
              jQuery("form").on("submit", function(e){
                console.log("Kick in");
                var cf_ld_id = jQuery( this ).attr('id');
                var cf_ld_className = jQuery(this).attr('class');
                var cf_formData = jQuery(this).serializeArray();
                var cf_ld_formValid = true;  var cf_elem;
                var cf_parentForm = null;  var cf_child = null;
                var cf_str  = { source: window.location.href, fields: [] };
                jQuery.each(cf_formData, function(i, obj) {
                  if(obj.name.indexOf('wpcf7') === -1){
                    cf_child = jQuery('form').find('[name="'+obj.name+'"]');
                    cf_elem = cf_child.attr('aria-required');
                    if(typeof cf_elem !== typeof undefined){
                      if(cf_elem && obj.value == '' && (!cf_child.hasClass('wpcf7-quiz'))){
                        cf_ld_formValid = false;
                        console.log(obj.name);
                      }
                      else if(cf_child.hasClass('wpcf7-validates-as-email')){
                        if(!ldValidateEmail(obj.value)){
                          cf_ld_formValid = false;
                          console.log('Email:'+obj.name);
                        }
                      }
                    }
                    var attrList  = [];
                    attrList = getAttributes(cf_child);
                    attrList.value = obj.value;
                    attrList.style = '';
                    cf_str.fields.push(attrList);
                  }
                });
                if(cf_ld_formValid){
                  console.log("Sending Request");
                  jQuery.ajax({
                    type:"POST",
                    contentType: "application/json",
                    async: false,
                    crossDomain: true,
                    url:url+ '?AuthToken='+pAuth+'&DataMap=PromioExternalLead',
                    data: JSON.stringify(cf_str),
                    success: function(response){
                      console.log(response);
                    }
                  });
                }
              });
            });

            function getAttributes ( node ) {
              var attrs = {};
              jQuery.each( node[0].attributes, function ( index, attribute ) {
                attrs[attribute.name] = attribute.value;
              });
              return attrs;
            };

            function ldValidateEmail(email) {
              var expr = /^([\\w-\\.]+)@((\\[[0-9]{1,3}\\.[0-9]{1,3}\\.[0-9]{1,3}\\.)|(([\\w-]+\\.)+))([a-zA-Z]{2,4}|[0-9]{1,3})(\\]?)$/;
              return expr.test(email);
            };
          `}
        </Script>
      </body>
    </html>
  );
}
