import { SiMysql } from "react-icons/si";
import img3 from "../img/projects/3.png";
import img31 from "../img/projects/31.png";
import img32 from "../img/projects/32.png";
import img33 from "../img/projects/33.png";
import img5 from "../img/projects/5.png";
import img51 from "../img/projects/51.png";
import img7 from "../img/projects/7.png";
import img71 from "../img/projects/71.png";
import img72 from "../img/projects/72.png";
import img8 from "../img/projects/8.png";
import img81 from "../img/projects/81.png";
import img82 from "../img/projects/82.png";
import img83 from "../img/projects/83.png";
import img9 from "../img/projects/9.png";
import img91 from "../img/projects/91.jpg";
import img92 from "../img/projects/92.jpg";
import img93 from "../img/projects/93.jpg";
import img94 from "../img/projects/94.jpg";
import img95 from "../img/projects/95.png";
import img96 from "../img/projects/96.png";
import { BiLogoTypescript } from "react-icons/bi";
import {
  RiJavascriptFill,
  RiNodejsLine,
  RiReactjsFill,
  RiTailwindCssFill,
} from "react-icons/ri";
import { IoLogoElectron } from "react-icons/io5";

export const projects = [

  {
    id: 3,
    title: "PT. Manunggal Teknik Persada Company Profile",
    description:
      "PT. Manunggal Teknik Persada specializes in manufacturing supplies and construction consulting. With a focus on quality and precision, the company also offers professional maintenance and repair services, catering to diverse industrial and construction needs.",
    thumbnail: img3,
    images: [img31, img32, img33],
    techs: [RiJavascriptFill, RiReactjsFill, RiTailwindCssFill],
  },
  {
    id: 4,
    title: "FIEMS - Fleet Management",
    description:
      "FIEMS is a comprehensive Enterprise Resource Planning (ERP) application designed to support and optimize various business operations. It provides integrated solutions for managing logistics, financial processes, human resources, and other essential company functions. With its scalable and adaptable features, FIEMS enables organizations to enhance efficiency, ensure data accuracy, and streamline workflows across multiple departments.",
    thumbnail: img7,
    images: [img71, img72],
    techs: [
      BiLogoTypescript,
      RiReactjsFill,
      RiNodejsLine,
      RiTailwindCssFill,
      SiMysql,
    ],
  },
  {
    id: 6,
    title: "GoUmrah - Admin",
    description:
      '"GoUmrah" is a mobile application by PT. Kabarhaji that revolutionizes the Umrah booking process by offering users a wide selection of flexible packages tailored to individual needs. My role in this project focuses on developing its comprehensive admin dashboard. The dashboard serves as the backbone of the application, allowing administrators to efficiently manage Umrah packages, track user bookings, monitor operational workflows, and send timely updates to users. By ensuring a seamless backend system, the admin dashboard contributes to enhancing user experience and maintaining the app’s operational excellence.',
    thumbnail: img5,
    images: [img51],
    techs: [BiLogoTypescript, RiReactjsFill, RiTailwindCssFill],
  },
  {
    id: 6,
    title: "Nexa POS",
    description:
      "Nexa POS is a modern desktop application built with web technologies using Electron, designed specifically to empower micro, small, and medium enterprises (MSMEs). Tailored to support the daily operations of retail businesses, Nexa POS offers an intuitive and reliable point-of-sale system that streamlines sales and customer interactions. With its offline-first architecture and user-friendly design, Nexa POS is the perfect solution for growing businesses seeking a reliable, easy-to-use desktop POS system without the complexity of traditional software.",
    thumbnail: img8,
    images: [img81, img82, img83],
    techs: [
      BiLogoTypescript,
      RiReactjsFill,
      RiTailwindCssFill,
      IoLogoElectron,
      RiNodejsLine,
      SiMysql,
    ],
  },
  {
    id: 7,
    title: "FIEMS - Custom Inventory",
    description:
      "FIEMS is a comprehensive Enterprise Resource Planning (ERP) application designed to support and optimize various business operations. It provides integrated solutions for managing logistics, financial processes, human resources, and other essential company functions. With its scalable and adaptable features, FIEMS enables organizations to enhance efficiency, ensure data accuracy, and streamline workflows across multiple departments.",
    thumbnail: img9,
    images: [img91, img92, img93, img94, img95, img96],
    techs: [
      BiLogoTypescript,
      RiReactjsFill,
      RiNodejsLine,
      RiTailwindCssFill,
      SiMysql,
    ],
  },
];
