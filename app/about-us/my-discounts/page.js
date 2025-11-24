"use client";
import { useState, useEffect } from "react";
import { Tab, Popover, Transition, Dialog } from "@headlessui/react";
import { ChevronDownIcon } from "@heroicons/react/20/solid";
import { Fragment } from "react";
import Image from "next/image";
import BookBtn from "@/components/Home/BookBtn";
import { BsXLg } from "react-icons/bs";
import Head from "next/head";

function classNames(...classes) {
  return classes.filter(Boolean).join(" ");
}

const solutions = [
  {
    name: "Insights",
    description: "Measure actions your users take",
    href: "##",
    icon: IconOne,
  },
  {
    name: "Automations",
    description: "Create your own targeted content",
    href: "##",
    icon: IconTwo,
  },
  {
    name: "Reports",
    description: "Keep track of your growth",
    href: "##",
    icon: IconThree,
  },
];

export default function Example() {
  let [categories] = useState({
    All: [
      {
        id: 1,
        title: "New Carrier AC as low as $79.95 per month",
        date: "5h ago",
        commentCount: 5,
        shareCount: 2,
        cdescription:
          "*** With Approved credit. It cannot be combined with any other offer.",
      },
      {
        id: 2,
        title: "New Carrier AC as low as $79.95 per month",
        date: "2h ago",
        commentCount: 3,
        shareCount: 2,
        cdescription:
          "*** With Approved credit. It cannot be combined with any other offer.",
      },
      {
        id: 3,
        title: "New Carrier AC as low as $79.95 per month",
        date: "2h ago",
        commentCount: 4,
        shareCount: 3,
        cdescription:
          "*** With Approved credit. It cannot be combined with any other offer.",
      },
      {
        id: 4,
        title: "So you've bought coffee... now what?",
        date: "2h ago",
        commentCount: 5,
        shareCount: 4,
        cdescription:
          "*** With Approved credit. It cannot be combined with any other offer.",
      },

      {
        id: 5,
        title: "So you've bought coffee... now what?",
        date: "2h ago",
        commentCount: 4,
        shareCount: 3,
        cdescription:
          "*** With Approved credit. It cannot be combined with any other offer.",
      },
      {
        id: 6,
        title: "So you've bought coffee... now what?",
        date: "2h ago",
        commentCount: 4,
        shareCount: 3,
        cdescription:
          "*** With Approved credit. It cannot be combined with any other offer.",
      },
      {
        id: 7,
        title: "So you've bought coffee... now what?",
        date: "2h ago",
        commentCount: 4,
        shareCount: 3,
        cdescription:
          "*** With Approved credit. It cannot be combined with any other offer.",
      },
      {
        id: 8,
        title: "So you've bought coffee... now what?",
        date: "2h ago",
        commentCount: 4,
        shareCount: 3,
        cdescription:
          "*** With Approved credit. It cannot be combined with any other offer.",
      },
    ],
    "Air Condition": [
      {
        id: 1,
        title: "Is tech making coffee better or worse?",
        date: "Jan 7",
        commentCount: 29,
        shareCount: 16,
        cdescription:
          "*** With Approved credit. It cannot be combined with any other offer.",
      },
      {
        id: 2,
        title: "The most innovative things happening in coffee",
        date: "Mar 19",
        commentCount: 24,
        shareCount: 12,
        cdescription:
          "*** With Approved credit. It cannot be combined with any other offer.",
      },

      {
        id: 3,
        title: "The most innovative things happening in coffee",
        date: "Mar 19",
        commentCount: 24,
        shareCount: 12,
        cdescription:
          "*** With Approved credit. It cannot be combined with any other offer.",
      },
      {
        id: 4,
        title: "The most innovative things happening in coffee",
        date: "Mar 19",
        commentCount: 24,
        shareCount: 12,
        cdescription:
          "*** With Approved credit. It cannot be combined with any other offer.",
      },
    ],
    "WATER PURIFICATION": [
      {
        id: 1,
        title: "Ask Me Anything: 10 answers to your questions about coffee",
        date: "2d ago",
        commentCount: 9,
        shareCount: 5,
        cdescription:
          "*** With Approved credit. It cannot be combined with any other offer.",
      },
      {
        id: 2,
        title: "The worst advice we've ever heard about coffee",
        date: "4d ago",
        commentCount: 1,
        shareCount: 2,
        cdescription:
          "*** With Approved credit. It cannot be combined with any other offer.",
      },
      {
        id: 3,
        title: "The worst advice we've ever heard about coffee",
        date: "4d ago",
        commentCount: 1,
        shareCount: 2,
        cdescription:
          "*** With Approved credit. It cannot be combined with any other offer.",
      },
      {
        id: 4,
        title: "The worst advice we've ever heard about coffee",
        date: "4d ago",
        commentCount: 1,
        shareCount: 2,
        cdescription:
          "*** With Approved credit. It cannot be combined with any other offer.",
      },
    ],
  });

  // State to manage modal visibility and data
  const [selectedCard, setSelectedCard] = useState(null);
  const [isOpen, setIsOpen] = useState(false);

  const openModal = (post) => {
    setSelectedCard(post);
    setIsOpen(true);
  };

  const closeModal = () => {
    setIsOpen(false);
    setSelectedCard(null);
  };
  useEffect(() => {
    document.title = "My Page Title";
    const metaDescription = document.createElement("meta");
    metaDescription.name = "description";
    metaDescription.content = "This is a description of my page";
    document.head.appendChild(metaDescription);

    const metaKeywords = document.createElement("meta");
    metaKeywords.name = "keywords";
    metaKeywords.content = "nextjs, meta tags, seo";
    document.head.appendChild(metaKeywords);

    return () => {
      document.head.removeChild(metaDescription);
      document.head.removeChild(metaKeywords);
    };
  }, []);
  return (
    <>
      {/* Add other meta tags as needed */}
      <div className="w-full z-[999999999999999999999999999999999] max-w-[1400px] mx-auto px-4 py-16 sm:px-16">
        <Tab.Group>
          <Tab.List className="tablet:flex space-x-1 pb-5 rounded-xl gap-4 tablet:gap-8 w-full tablet:w-[800px] mx-auto">
            {Object.keys(categories).map((category) => (
              <Tab
                key={category}
                className={({ selected }) =>
                  classNames(
                    "bg-[#fe9320] text-[#eeecec] my-2 tablet:my-0 shadow-lg w-full py-6 px-4 text-[22px] font-semibold leading-5",
                    selected
                      ? "bg-gradient-to-l from-[#fe9320] to-footerBottombg text-[#fff] text-[22px] shadow-lg font-bold focus:border-0 focus:ring-0 outline-none focus:outline-none"
                      : ""
                  )
                }
              >
                {category}
              </Tab>
            ))}
          </Tab.List>
          <Tab.Panels className="mt-2">
            {Object.values(categories).map((posts, idx) => (
              <Tab.Panel key={idx}>
                <ul className="grid grid-cols-1 tablet:grid-cols-2 desktop:grid-cols-4 gap-4 desktop:gap-8">
                  {posts.map((post) => (
                    <li
                      key={post.id}
                      className="relative rounded-md pb-20 p-3 bg-white border border-[#004f9d] border-dashed shadow hover:bg-gray-100"
                    >
                      <Image
                        src={"/images/logo.png"}
                        alt="logo"
                        width={150}
                        height={150}
                        className="mx-auto"
                      />
                      <h3 className="text-[#004f9d] text-[25px] text-center font-bold ">
                        {post.title}
                      </h3>
                      <p className="text-center py-4 text-[20px] ">
                        {post.cdescription}
                      </p>
                      {/* <ul className="mt-1 flex items-center justify-center space-x-1 text-xs font-normal leading-4 text-gray-500">
                      <li>{post.date}</li>
                      <li>&middot;</li>
                      <li>{post.commentCount} comments</li>
                      <li>&middot;</li>
                      <li>{post.shareCount} shares</li>
                    </ul> */}
                      <div className="flex justify-center min-h-[140px] absolute bottom-[-30px] left-0 w-full items-center text-center">
                        <button
                          onClick={() => openModal(post)}
                          className="bg-gradient-to-l w-[85%] py-3 px-2 from-[#004f9d] to-[#14579b] text-[#fff] text-[20px] rounded-full shadow-lg font-medium"
                        >
                          View Offer Details
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
                {/* Modal for displaying card details */}
                <Transition appear show={isOpen} as={Fragment}>
                  <Dialog
                    as="div"
                    className="fixed  inset-0 z-[999999] overflow-y-auto"
                    onClose={closeModal}
                  >
                    <Transition.Child
                      as={Fragment}
                      enter="ease-out duration-300"
                      enterFrom="opacity-0"
                      enterTo="opacity-100"
                      leave="ease-in duration-200"
                      leaveFrom="opacity-100"
                      leaveTo="opacity-0"
                    >
                      <div className="fixed inset-0 bg-black bg-opacity-25" />
                    </Transition.Child>

                    <div className="flex w-full min-h-full items-center justify-center p-4 text-center">
                      <Transition.Child
                        as={Fragment}
                        enter="ease-out duration-300"
                        enterFrom="opacity-0 scale-95"
                        enterTo="opacity-100 scale-100"
                        leave="ease-in duration-200"
                        leaveFrom="opacity-100 scale-100"
                        leaveTo="opacity-0 scale-95"
                      >
                        <Dialog.Panel className="w-full max-w-md transform overflow-hidden min-h-[600px] rounded-2xl bg-white p-6 text-left align-middle shadow-xl transition-all">
                          <div className="mt-[-20px] flex justify-between items-center">
                            <p className="font-bold text-[20px] text-[#004f9d]">
                              Select Offer
                            </p>
                            <button
                              type="button"
                              className="font-thin text-[25px] text-[#004f9d]"
                              onClick={closeModal}
                            >
                              <BsXLg />
                            </button>
                          </div>
                          <Image
                            src={"/images/logo.png"}
                            alt="logo"
                            width={150}
                            height={150}
                            className="mx-auto"
                          />
                          <Dialog.Title
                            as="h3"
                            className="text-lg desktop:text-[28px] desktop:leading-[37px] font-medium leading-6 text-gray-900"
                          >
                            {selectedCard?.title}
                          </Dialog.Title>
                          {/* <div className="mt-2">
                          <p className="text-sm text-gray-500">
                            {selectedCard?.date}
                          </p>
                          <p className="text-sm text-gray-500 mt-4">
                            {selectedCard?.commentCount} comments
                          </p>
                          <p className="text-sm text-gray-500">
                            {selectedCard?.shareCount} shares
                          </p>
                        </div> */}
                          <p className="text-[20px]  font-medium">
                            Offer Details
                          </p>
                          <ul className="font-normal  py-4 h-40 overflow-y-scroll list-disc list-inside space-y-1 scrollbar-thin scrollbar-thumb-black scrollbar-thumb-rounded scrollbar-track-gray-300">
                            <li>
                              Carrier “Comfort Series” 2 Ton Single Stage Heat
                              Pump
                            </li>
                            <li>ECM-based Standard Air Handler</li>
                            <li>Efficiency Rating: 15.2 SEER(2)</li>
                            <li>AHRI Certificate #: 209690260</li>
                            <li>25SCA524A003 Carrier Condenser</li>
                            <li>FJ4DNXA24L00 Carrier Air Handler</li>
                            <li>5 KW Heater</li>
                            <li>Honeywell T-6 Pro Thermostat</li>
                            <li>Labor (Standard Installation)</li>
                            <li>Permit</li>
                            <li>Material Kit</li>
                            <li>New Condenser Pad</li>
                            <li>
                              9.99% for 132 Months. See the dealer for more
                              details.
                            </li>
                          </ul>
                          <div className="mt-[50px] w-[80%] mx-auto">
                            <BookBtn
                              className={"text-center"}
                              text={"SCHEDULE NOW"}
                            />
                          </div>

                          <p className="text-[20px] text-center mt-2 ">
                            Have Questions? Call Us.{" "}
                            <span className="text-[20px] text-[#fe6e20] text-center font-medium">
                              (407) 698-3471
                            </span>
                          </p>
                        </Dialog.Panel>
                      </Transition.Child>
                    </div>
                  </Dialog>
                </Transition>
              </Tab.Panel>
            ))}
          </Tab.Panels>
        </Tab.Group>
      </div>
    </>
  );
}

function IconOne() {
  return (
    <svg
      width="48"
      height="48"
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect width="48" height="48" rx="8" fill="#FFEDD5" />
      <path
        d="M24 11L35.2583 17.5V30.5L24 37L12.7417 30.5V17.5L24 11Z"
        stroke="#FB923C"
        strokeWidth="2"
      />
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M16.7417 19.8094V28.1906L24 32.3812L31.2584 28.1906V19.8094L24 15.6188L16.7417 19.8094Z"
        stroke="#FDBA74"
        strokeWidth="2"
      />
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M20.7417 22.1196V25.882L24 27.7632L27.2584 25.882V22.1196L24 20.2384L20.7417 22.1196Z"
        stroke="#FDBA74"
        strokeWidth="2"
      />
    </svg>
  );
}
function IconTwo() {
  return (
    <svg
      width="48"
      height="48"
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect width="48" height="48" rx="8" fill="#FFEDD5" />
      <path
        d="M28.0413 20L23.9998 13L19.9585 20M32.0828 27.0001L36.1242 34H28.0415M19.9585 34H11.8755L15.9171 27"
        stroke="#FB923C"
        strokeWidth="2"
      />
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M18.804 30H29.1963L24.0001 21L18.804 30Z"
        stroke="#FDBA74"
        strokeWidth="2"
      />
    </svg>
  );
}
function IconThree() {
  return (
    <svg
      width="48"
      height="48"
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect width="48" height="48" rx="8" fill="#FFEDD5" />
      <rect x="13" y="32" width="2" height="4" fill="#FDBA74" />
      <rect x="17" y="28" width="2" height="8" fill="#FDBA74" />
      <rect x="21" y="24" width="2" height="12" fill="#FDBA74" />
      <rect x="25" y="20" width="2" height="16" fill="#FDBA74" />
      <rect x="29" y="16" width="2" height="20" fill="#FB923C" />
      <rect x="33" y="12" width="2" height="24" fill="#FB923C" />
    </svg>
  );
}
