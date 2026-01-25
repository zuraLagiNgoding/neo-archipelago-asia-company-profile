import { SiExpress, SiMysql, SiTauri } from "react-icons/si";
import img3 from "../img/projects/3.png";
import img31 from "../img/projects/31.png";
import img32 from "../img/projects/32.png";
import img33 from "../img/projects/33.png";
import img4 from "../img/projects/4.png";
import img41 from "../img/projects/41.png";
import img42 from "../img/projects/42.png";
import img43 from "../img/projects/43.png";
import img6 from "../img/projects/6.png";
import img61 from "../img/projects/61.png";
import img62 from "../img/projects/62.png";
import img63 from "../img/projects/63.png";
import img1 from "../img/projects/1.png";
import img11 from "../img/projects/11.png";
import img12 from "../img/projects/12.png";
import img13 from "../img/projects/13.png";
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
import img2 from "../img/projects/2.png";
import img21 from "../img/projects/21.png";
import img22 from "../img/projects/22.png";
import img23 from "../img/projects/23.png";
import img24 from "../img/projects/24.png";
import img25 from "../img/projects/25.png";
import img26 from "../img/projects/26.png";
import { BiLogoTypescript } from "react-icons/bi";
import {
  RiJavascriptFill,
  RiNodejsLine,
  RiReactjsFill,
  RiTailwindCssFill,
  RiWordpressFill,
} from "react-icons/ri";
import { IoLogoElectron } from "react-icons/io5";
import { FaElementor } from "react-icons/fa";

export const projects = [
  {
    id: 2,
    title: "PT. Manunggal Teknik Persada Company Profile",
    description:
      "PT. Manunggal Teknik Persada specializes in manufacturing supplies and construction consulting. With a focus on quality and precision, the company also offers professional maintenance and repair services, catering to diverse industrial and construction needs.",
    thumbnail: img3,
    images: [img31, img32, img33],
    techs: [RiJavascriptFill, RiReactjsFill, RiTailwindCssFill],
  },
  {
    id: 3,
    title: "Gearbox Electro Company Profile",
    description:
      "Gearbox Electro specializes in manufacturing high-quality electrical components and systems. With a strong commitment to innovation and customer satisfaction, the company offers a wide range of products tailored to meet the diverse needs of the electrical industry.",
    thumbnail: img4,
    images: [img41, img42, img43],
    techs: [RiWordpressFill, FaElementor],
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
  {
    id: 8,
    title: "CMM Hospital System",
    description:
      "CMM Hospital System is a web application designed to monitor and manage hospital room and bed assignments in real time. It helps medical and administrative staff track room availability, patient status, and doctor activities through an intuitive and informative dashboard. With its interactive interface and structured workflow, the system enhances operational efficiency and accuracy in hospital data management.",
    thumbnail: img1,
    images: [img11, img12, img13],
    techs: [BiLogoTypescript, RiReactjsFill, RiTailwindCssFill],
  },
  {
    id: 9,
    title: "Retail Management System",
    description:
      "This project is a web application designed to streamline daily retail operations. It provides comprehensive tools for managing inventory, sales, purchases, orders, and financial reports. Equipped with an interactive dashboard to monitor cashflow, product performance, and operational activities in real time, this system enables business owners to make faster, data-driven decisions with improved accuracy and efficiency.",
    thumbnail: img2,
    images: [img21, img22, img23, img24, img25, img26],
    techs: [BiLogoTypescript, RiReactjsFill, RiTailwindCssFill],
  },
  {
    id: 10,
    title: "Neo Frame",
    description:
      "Neo Frame Apps is a web-based photo booth system that lets you design custom photo frames and use them directly in a guided photo-taking flow. The app provides a frame editor with shape tools, layer control, background and sticker support, plus a live preview that matches the final booth output. Users can select a frame, follow an on-screen countdown and pose guide, and capture photos that fit multi-slot layouts like photo strips or collages. The system is built for kiosk and desktop use with a simple and touch-friendly UI.",
    thumbnail: img6,
    images: [img6, img61, img62, img63],
    techs: [
      BiLogoTypescript,
      RiReactjsFill,
      RiTailwindCssFill,
      SiTauri,
      RiNodejsLine,
      SiExpress,
    ],
  },
];
