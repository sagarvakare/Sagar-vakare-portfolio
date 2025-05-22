import {
  BackpackIcon,
  ChatBubbleIcon,
  Component1Icon,
  CrumpledPaperIcon,
  HomeIcon,
  IdCardIcon,
  QuoteIcon,
  RocketIcon,
} from "@radix-ui/react-icons";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const Icons = {
  Home: HomeIcon,
  About: IdCardIcon,
  Education: CrumpledPaperIcon,
  Projects: RocketIcon,
  Testimonials: QuoteIcon,
  Journey: Component1Icon,
  Experience: BackpackIcon,
  Contact: ChatBubbleIcon,
};

export const gridItems: {
  id: number;
  title: string;
  description: string;
  className: string;
  imgClassName: string;
  titleClassName: string;
  img: string;
  spareImg: string;
}[] = [
  {
    id: 1,
    title: "I prioritize client collaboration, fostering open communication ",
    description: "",
    className: "lg:col-span-3 md:col-span-6 md:row-span-4 lg:min-h-[60vh]",
    imgClassName: "w-full h-full",
    titleClassName: "justify-end",
    img: "",
    spareImg: "",
  },
  {
    id: 2,
    title: "I'm very flexible with time zone communications",
    description: "",
    className: "lg:col-span-2 md:col-span-3 md:row-span-2",
    imgClassName: "",
    titleClassName: "justify-start",
    img: "",
    spareImg: "",
  },
  {
    id: 3,
    title: "I easily adjust to varying time zones, making me readily available for international meetings and project coordination.",
    description: "",
    className: "lg:col-span-2 md:col-span-3 md:row-span-2",
    imgClassName: "",
    titleClassName: "justify-center",
    img: "",
    spareImg: "",
  },
  {
    id: 4,
    title: "Tech enthusiast with a passion for development.",
    description: "",
    className: "lg:col-span-2 md:col-span-3 md:row-span-1",
    imgClassName: "",
    titleClassName: "justify-start",
    img: "/grid.svg",
    spareImg: "",
  },

  {
    id: 5,
    title: "Currently learning Spring Framework & DevOps.",
    description: "The Inside Scoop",
    className: "md:col-span-3 md:row-span-2",
    imgClassName: "absolute right-0 bottom-0 md:w-96 w-60",
    titleClassName: "justify-center md:justify-start lg:justify-center",
    img: "/b5.svg",
    spareImg: "/grid.svg",
  },
  {
    id: 6,
    title: "Do you want to start a project together?",
    description: "",
    className: "lg:col-span-2 md:col-span-3 md:row-span-1",
    imgClassName: "",
    titleClassName: "justify-center md:max-w-full max-w-60 text-center",
    img: "",
    spareImg: "",
  },
];

export const projects: {
  id: number;
  title: string;
  des: string;
  link: string;
}[] = [
  {
    id: 0,
    title: "Banking Console Based Application",
    des: "Developed using JAVA",
    link: "https://github.com/sagarvakare/Banking-Console-Based-Application",
  },
  {
    id: 1,
    title: "Lumpy-Skin-disease-detection",
    des: "Developed using HTML ,CSS ,Javascript ,Python ,Jupiter Notebook",
    link: "https://github.com/sagarvakare/Lumpy-Skin-disease-detection",
  },
  {
    id: 2,
    title: "Virtual-Trial-Room",
    des: "Developed using HTML ,CSS ,Javascript ,Python",
    link: "https://github.com/sagarvakare/Virtual-Trial-Room",
  },
   {
    id: 3,
    title: "Hospital-Management-System",
    des: "Developed using HTML ,CSS ,Javascript ,Java",
    link: "https://github.com/sagarvakare/Hospital-Management-System",
  },
     {
    id: 4,
    title: "Calculator",
    des: "Developed using HTML ,CSS ,Javascript ,Java",
    link: "https://github.com/sagarvakare/Calculator",
  },
     {
    id: 5,
    title: "College-Management-System",
    des: "Developed using HTML ,CSS ,Javascript ,Java",
    link: "https://github.com/sagarvakare/College-Management-System",
  },
  {
    id: 6,
    title: "E-commerce-website",
    des: "Developed using HTML ,CSS ,Javascript and Java",
    link: "https://github.com/sagarvakare/E-commerce-website",
  },

  
  {
    id: 0,
    title: "Storybook",
    des: "Storybook is a frontend workshop for building UI components and pages in isolation. Thousands of teams use it for UI development, testing, and documentation. It's open source and free.",
    link: "https://souraevshing.github.io/storybook-ui/",
  },
  {
    id: 1,
    title: "Recipes app",
    des: "Recipes app for fetching, updating and deleting recipes from database. Only authenticated user can access the app.",
    link: "https://memories-fullstack-app.netlify.app/",
  },
  {
    id: 2,
    title: "Jotion",
    des: "Jotion a Software-as-a-Service app to add, update and delete notes. And only authenticated user can add notes",
    link: "https://notion-clone-v1.vercel.app/",
  },
  {
    id: 3,
    title: "Spring microservice",
    des: "Implemented microservice architecture using eureka server, config server, feign client.",
    link: "#",
  },
  
  {
    id: 4,
    title: "Lets Connect",
    des: "Developed using React.js",
    link: "https://letsconnectio.netlify.app/",
  },
  {
    id: 5,
    title: "Weather app",
    des: "Developed using React.js",
    link: "https://findmeweather.netlify.app/",
  },

  {
    id: 6,
    title: "TODO List in React.js",
    des: "Developed using React.js",
    link: "https://react-todolist-app-01.netlify.app/",
  },
  {
    id: 7,
    title: "Pokemon app",
    des: "Developed using React.js",
    link: "https://pokemongame-01.netlify.app/",
  },
  
 
 
  {
    id: 8,
    title: "Starbucks clone",
    des: "Starbucks clone using html, css, js",
    link: "https://star-bucks-clone.netlify.app/",
  },
  {
    id: 9,
    title: "TicTacToe app",
    des: "Developed using html, css and modern ES6 javascript",
    link: "https://my-tictactoe-01-game.netlify.app/",
  },

  {
    id: 10,
    title: "Springboot Employees app",
    des: "Developed using Springboot",
    link: "https://employees-angular.netlify.app/",
  },
  {
    id: 11,
    title: "Supply management System",
    des: "Developed using Springboot",
    link: "https://employees-angular.netlify.app/",
  }

  
];

export const testimonials: {
  quote: string;
  name: string;
  src?: string;
  designation: string;
}[] = [
  // {
  //   quote:
  //     "Sagar Kumar performed extremely well during the workshop and showed excellent skills as seen in the Project submissions and participation in the regular activities. As the mentor, I have seen that in every Live video class session, Sagar Kumar was very participative and always willing to learn and enhance skills in every aspect.",
  //   name: "Swarup Hegde",
  //   designation: "Mentor Full Stack Development Workshop",
  // },
  // {
  //   quote:
  //     "At the time of leaving the company, he has designated as Full Stack Developer. During his tenure, we found him sincere and thoroughly professional employees.",
  //   name: "Devendra Mangiani",
  //   designation: "Head of Operation, Green Story",
  // },
  // {
  //   quote:
  //     "During his tenure, we found him hardworking and sincere. He fulfilled all the work responsibilities on time. We wish him success in all his future endeavors. At the time of leaving his role was Software Development Engineer I.",
  //   name: "Sanat Ravindra Bhat",
  //   designation: "Co-Founder, BIND Systems Inc",
  // },
  // {
  //   quote:
  //     "Sagar, is an exceptional software developer with comprehensive technical knowledge, outstanding problem-solving skills, and a strong commitment to continuous learning. He is a valuable team player and consistently delivers high-quality work on time. I wholeheartedly recommend him for any software development role.",
  //   name: "Himanshu Singour",
  //   designation: "Founder, AlgorithmXlr8",
  // },
  // {
  //   quote:
  //     "Sagar Kumar who has successfully participated in and completed the workshop on Techquizapp a comprehensive set of topics pertaining were covered in the workshop and student was able to present a satisfactory project at the completion of the project",
  //   name: "Sachin Kapoor",
  //   designation: "CEO, Sharma Computer Academy",
  // },
];

export const companies: {
  id: number;
  name: string;
  link: string;
  description: string;
}[] = [
  // {
  //   id: 0,
  //   name: "Storybook",
  //   link: "https://storybook.js.org/",
  //   description:
  //     "Storybook is a frontend workshop for building UI components and pages in isolation. Thousands of teams use it for UI development, testing, and documentation. It's open source and free.",
  // },
  // {
  //   id: 1,
  //   name: "Innova Solutions",
  //   link: "https://www.innovasolutions.com/",
  //   description:
  //     "Innova Solutions is an award-winning global technology services company committed to transforming organizations through innovative technology and business.",
  // },
  // {
  //   id: 2,
  //   name: "Bind Systems",
  //   link: "https://ibindsystems.io/",
  //   description:
  //     "Bind Systems is a next-gen fintech startup that focuses on providing financial institutions with the most intelligent digital solutions.",
  // },
  // {
  //   id: 3,
  //   name: "Green Story",
  //   link: "https://www.greenstory.io/",
  //   description:
  //     "Instantly quantify your fashion brand's environmental footprint, ensure global compliance, and streamline supply chain management.",
  // },
  // {
  //   id: 4,
  //   name: "AlgorithmXlr8",
  //   link: "https://algorithmxlr8.org/",
  //   description:
  //     "AlgorithmXLR8 is a nextjs app to help coders all around the corner to get upskilled and land to their favorite job.",
  // },
  // {
  //   id: 5,
  //   name: "Wipro Technologies",
  //   link: "https://www.wipro.com/",
  //   description:
  //     "Wipro's technology and IT consulting services enable enterprises to build innovative solutions for addressing the most complex digital transformation needs.",
  // },
  // {
  //   id: 6,
  //   name: "My Captain",
  //   link: "https://mycaptain.in/",
  //   description:
  //     "MyCaptain provides beginner to advanced Live & Online Cohort based courses in the fields of Business, Content, Design and Product.",
  // },
  // {
  //   id: 7,
  //   name: "SCA",
  //   link: "https://scalive.in/",
  //   description:
  //     "SCAlive is a premier education institute. SCAlive is a pioneer in providing career-orientated courses to aspiring students and professionals since 1998.",
  // },
  // {
  //   id: 8,
  //   name: "Redytable",
  //   link: "https://redytable.com/",
  //   description:
  //     "Redytable is one place to order food instantly at your own pace.",
  // },
];

export const workExperience: {
  id: number;
  title: string;
  desc: string;
  className: string;
  thumbnail: string;
}[] = [
  // {
  //   id: 1,
  //   title: "Associate Software Engineer",
  //   desc: "Assisted in the development of a web-based platform using React.js, Angular enhancing interactivity. Worked with Verizon to develop full fledged platform for customers to place orders and new services to their MTN.",
  //   className: "md:col-span-2",
  //   thumbnail: "/exp1.svg",
  // },
  // {
  //   id: 2,
  //   title: "SDE I",
  //   desc: "• Collaborated seamlessly with UI/UX designers by utilizing Figma and angular to transform design concepts into pixel-perfect, responsive interfaces. Used Swagger for implementation and testing.",
  //   className: "md:col-span-2",
  //   thumbnail: "/exp2.svg",
  // },
  // {
  //   id: 3,
  //   title: "Full Stack Developer",
  //   desc: "Worked on open source project, Storybook. Played a key role in the development of full stack app using React.js and Next.js.",
  //   className: "md:col-span-2",
  //   thumbnail: "/exp3.svg",
  // },
  // {
  //   id: 4,
  //   title: "Intern",
  //   desc: "Successfully developed weather application and pokedex application using React.js, Next.js and Tailwind CSS. Also utilized external API's and and secret keys to fetch data.",
  //   className: "md:col-span-2",
  //   thumbnail: "/exp1.svg",
  // },
  // {
  //   id: 5,
  //   title: "Intern",
  //   desc: "Completed and developed application using Core Java (JSE) & Advance Java (JEE). The final production build '.jar' can be also directly run or deployed anywhere over the cloud.",
  //   className: "md:col-span-2",
  //   thumbnail: "/exp2.svg",
  // },
  // {
  //   id: 6,
  //   title: "Self Paced",
  //   desc: "Learnt and got decent idea about the working and it's uses in today's application using Linux as environment to run the application.",
  //   className: "md:col-span-2",
  //   thumbnail: "/exp3.svg",
  // },
];

export const footerLinks = [
  {
    id: 1,
    title: "Github",
    icon: "/git.svg",
    href: "https://github.com/sagarvakare",
  },
  {
    id: 2,
    title: "X",
    icon: "/twit.svg",
    href: "https://x.com/SagarVakare",
  },
  {
    id: 3,
    title: "LinkedIn",
    icon: "/link.svg",
    href: "https://www.linkedin.com/in/sagar-vakare-135340280/",
  },
  {
    id: 4,
    title: "Facebook",
    icon: "/fb.svg",
    href: "https://www.facebook.com/sagar.vakare.3",
  },
  {
    id: 5,
    title: "Instagram",
    icon: "/instagram.svg",
    href: "https://www.instagram.com/sagar_1024_/?hl=en",
  },
  
];
