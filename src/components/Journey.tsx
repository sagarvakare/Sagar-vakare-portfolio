"use client";

import { IconArrowBadgeRightFilled } from "@tabler/icons-react";
import { ReactNode } from "react";

import { Timeline } from "@/components/ui/Timeline";

const Journey = () => {
  const data: { title: string; content: ReactNode }[] = [
    // {
    //   title: "Innova Solutions",
    //   content: (
    //     <div>
    //       <span className="text-white text-2xl">
    //         Associate Software Engineer
    //       </span>
    //       <p>
    //         Implemented backend APIs into frontend apps built with React.js and
    //         Angular, also worked on Spring Boot for backend services. Used
    //         Swagger UI for API documentation.
    //       </p>
    //       <span className="flex items-center text-[#1fd476] text-lg">
    //         Jan 2024
    //         <IconArrowBadgeRightFilled color="white" className="mx-2" />
    //         May 2024
    //       </span>
    //     </div>
    //   ),
    // },
    // {
    //   title: "Bind Systems",
    //   content: (
    //     <div>
    //       <span className="text-white text-2xl">SDE I</span>
    //       <p>
    //         Led the frontend team to create a payment interface using React.js
    //         and Angular, ensuring smooth design and integration of APIs. Used
    //         Swagger UI for API documentation.
    //       </p>
    //       <span className="flex items-center text-[#1fd476] text-lg">
    //         Jan 2023
    //         <IconArrowBadgeRightFilled color="white" className="mx-2" /> Dec
    //         2023
    //       </span>
    //     </div>
    //   ),
    // },
    // {
    //   title: "Green Story",
    //   content: (
    //     <div>
    //       <span className="text-white text-2xl">Full Stack Developer</span>
    //       <p>
    //         Worked with a team to develop an open-source component-based library
    //         using React.js, Next.js, and TypeScript. Optimized the library for
    //         reusability.
    //       </p>
    //       <span className="flex items-center text-[#1fd476] text-lg">
    //         Apr 2021
    //         <IconArrowBadgeRightFilled color="white" className="mx-2" /> Dec
    //         2022
    //       </span>
    //     </div>
    //   ),
    // },

    {
      title: "Inventron Technologies",
      content: (
        <div>
          <span className="text-white text-2xl">Internship</span>
          <p>Worked on HTML,CSS,JS and React.js language.</p>
          <span className="flex items-center text-[#1fd476] text-lg">
             15 August 2024
            <IconArrowBadgeRightFilled color="white" className="mx-2" /> 15 Septmber
            2024
          </span>
        </div>
      ),
    },
    {
      title: "Jspiders",
      content: (
        <div>
          <span className="text-white text-2xl">Student</span>
          <p>
            Implemented 3 major projects using react.js and Spring and used
             API KEY to fetch data asynchronously.
          </p>
          <span className="flex items-center text-[#1fd476] text-lg">
            June 2024
            <IconArrowBadgeRightFilled color="white" className="mx-2" /> March
            2025
          </span>
        </div>
      ),
    },
    // {
    //   title: "A2I Infotech",
    //   content: (
    //     <div>
    //       <span className="text-white text-2xl">Self Paced</span>
    //       <p>
    //         Implemented and developed a thorough understanding of languages such
    //         as C, C++ and Java technology. Also, developed projects for all of
    //         them.
    //       </p>
    //       <span className="flex items-center text-[#1fd476] text-lg">
    //         Jan 2020
    //         <IconArrowBadgeRightFilled color="white" className="mx-2" /> Jan
    //         2021
    //       </span>
    //     </div>
    //   ),
    // },
  ];

  return (
    <div id="journey">
      <Timeline data={data} category="Journey" />
    </div>
  );
};

export default Journey;
