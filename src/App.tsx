import {
  ArrowRight,
  Bezier2,
  Gear,
  Github,
  Instagram,
  JournalText,
  Whatsapp,
} from "react-bootstrap-icons";
import { projects } from "./data/projects";
import hightlightImage from "./img/highlight.jpg";
import React from "react";
import clsx from "clsx";
import { XIcon } from "lucide-react";
import { motion } from "framer-motion";
import LogoMark from "@/assets/Mark.svg";
import LogoType from "@/assets/Mark + Type.svg";

interface ProjectType {
  thumbnail: string;
  images: string[];
  title: string;
  description: string;
  source_code?: string;
}

function App() {
  const [selectedProject, setSelectedProject] = React.useState<ProjectType>();
  const expertiseRef = React.useRef<HTMLImageElement>(null);
  const contactRef = React.useRef<HTMLDivElement>(null);

  const fade = {
    initial: {
      filter: "blur(50px)",
      opacity: 0,
      y: 100,
    },
    animate: {
      filter: "blur(0px)",
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.75,
      },
    },
  };

  const projectAnimate = {
    blury: {
      filter: "blur(50px)",
      opacity: 0,
      y: 100,
    },
    initial: {
      opacity: 0,
      y: 100,
    },
    animate: (index: number) => {
      return {
        filter: "blur(0px)",
        opacity: 1,
        y: 0,
        transition: {
          delay: 0.1 * index,
          duration: 0.5,
        },
      };
    },
  };

  return (
    <div className="relative  text-primary overflow-x-hidden ">
      {selectedProject && (
        <div
          onClick={() => setSelectedProject(undefined)}
          className="fixed w-full h-screen bg-black/35 z-[49]"
        />
      )}
      <div
        className={clsx(
          "fixed flex flex-col p-8 h-screen max-h-screen overflow-auto sm:w-2/5 w-full bg-white right-0 transition-transform duration-1000 shadow-2xl z-50 space-y-8",
          !selectedProject && "translate-x-[100rem]",
        )}
      >
        <div className="w-full flex justify-end">
          <XIcon onClick={() => setSelectedProject(undefined)} />
        </div>
        <div>
          <h1 className="text-lg font-light tracking-wider">Project Name</h1>
          <h1 className="text-2xl font-semibold">{selectedProject?.title}</h1>
        </div>
        <div>
          <h1 className="text-lg font-light tracking-wider">Description</h1>
          <h1 className="sm:text-xl opacity-65 text-justify">
            {selectedProject?.description}
          </h1>
        </div>
        {selectedProject?.source_code && (
          <div>
            <h1 className="text-lg font-light tracking-wider">Source Code</h1>
            <a
              className="text-xl opacity-65 text-justify flex items-center gap-2 text-secondary"
              href={selectedProject?.source_code}
            >
              Github <Github size={20} />
            </a>
          </div>
        )}
        <div className="space-y-4">
          <h1 className="text-lg font-light tracking-wider">Preview</h1>
          <div className="flex flex-col gap-8">
            {selectedProject?.images.map((image, index) => (
              <img src={image} alt={index.toString()} key={index} />
            ))}
          </div>
        </div>
      </div>
      <div className="absolute top-0 left-0 -z-10 h-screen w-full bg-background/65">
        <div className="absolute bottom-auto left-0 top-0 h-[50rem] w-[50rem] -translate-x-[30%] translate-y-[20%] rounded-full bg-[rgba(71,162,185,0.5)] opacity-45 blur-[100px]"></div>
      </div>
      <div className="md:h-screen w-full ">
        <div className="fixed flex justify-between items-center w-full py-6 px-6 md:px-14 font-medium z-[48] backdrop-blur">
          <img
            src={LogoMark}
            alt="logo"
            className="size-10 sm:size-14 drop-shadow-white-thin"
          />
          {/* <div className="flex items-center gap-6 invisible md:visible">
            <a href="https://github.com/zuraLagiNgoding/">
              <Github size={20} />
            </a>
            <a href="https://www.instagram.com/z.zuraaa_/">
              <Instagram size={20} />
            </a>
            <Discord
              className="cursor-pointer"
              size={20}
              onClick={() => navigator.clipboard.writeText("gyuuuu.")}
            />
          </div> */}
          <button
            className="border-2 border-primary py-2 px-4 rounded-full"
            onClick={() => {
              if (contactRef.current) {
                contactRef.current.scrollIntoView({
                  behavior: "smooth",
                });
              }
            }}
          >
            Get in touch
          </button>
        </div>
        <div className="flex flex-col gap-8 justify-center px-4 md:px-[8rem] py-[12rem] h-dvh">
          {/* <motion.div
            variants={fade}
            initial={{ opacity: 0, y: 40, filter: "blur(20px)" }}
            whileInView="animate"
            className="md:w-full flex justify-end md:mb-[15rem] text-6xl md:text-6xl xl:text-8xl font-medium "
          >
            <h1>Fullstack Developer</h1>
          </motion.div> */}
          <motion.div
            variants={fade}
            whileInView="animate"
            initial="initial"
            className="flex flex-col  gap-8"
          >
            <img src={LogoType} alt="logo" className="max-w-3xl" />
            <p className="md:text-xl text-primary/65 xl:w-1/2 w-full text-justify">
              {/* Hi there! i'm a junior web developer that passionate about turning ideas into
              functional, beautiful websites. Check out my work and let’s create
              something amazing together! */}
              To deliver exceptional web development solutions by combining
              technical expertise with creative design, fostering digital
              transformation and driving business growth.
            </p>
          </motion.div>
          <motion.button
            variants={fade}
            initial={{ opacity: 0, y: 40, filter: "blur(20px)" }}
            whileInView="animate"
            whileHover={{ translateX: 6 }}
            className="flex gap-2 md:text-xl text-lg font-extralight items-center border border-primary w-fit px-4 py-2 rounded-full"
            onClick={() => {
              if (expertiseRef.current) {
                expertiseRef.current.scrollIntoView({
                  behavior: "smooth",
                });
              }
            }}
          >
            Read more
            <ArrowRight />
          </motion.button>
        </div>
      </div>
      <img
        ref={expertiseRef}
        src={hightlightImage}
        className="h-[25rem] object-cover w-full"
      />
      <div className="flex flex-col relative lg:px-[4rem] xl:px-[8rem] px-[2rem] py-[8rem] pb-[12rem] gap-24">
        <div className="relative space-y-4 z-10 w-full">
          <motion.h1
            variants={fade}
            initial={{ opacity: 0, y: 40, filter: "blur(20px)" }}
            whileInView="animate"
            className="md:text-3xl text-xl font-medium"
          >
            ── About Us
          </motion.h1>
          <motion.p
            variants={fade}
            initial="initial"
            whileInView="animate"
            className="text-justify opacity-75 lg:w-1/2"
          >
            Neo Archipelago Asia is a forward-thinking technology and multimedia
            company committed to shaping the future through innovation and
            creativity. We specialize in delivering cutting-edge IT solutions
            and multimedia experiences that empower businesses, elevate brands,
            and connect people.
          </motion.p>
        </div>
        <div className="w-full flex flex-col items-center z-10 space-y-6">
          <motion.h1
            variants={fade}
            initial={{ opacity: 0, y: 40, filter: "blur(20px)" }}
            whileInView="animate"
            className="md:text-3xl text-xl font-medium text-center"
          >
            ── Our Mission
          </motion.h1>
          <div className="grid md:grid-cols-3 gap-6 w-fit">
            <motion.div
              variants={fade}
              initial="initial"
              whileInView="animate"
              className="flex flex-col bg-white/75 rounded-xl items-center py-6 px-10 max-w-sm"
            >
              <JournalText size={28} className="text-sky-600" />
              <p className="text-xl font-medium mb-4">Research</p>
              <p>
                Explore and gather insights through thorough investigation,
                observation, and analysis to understand challenges and
                opportunities.
              </p>
            </motion.div>
            <motion.div
              variants={fade}
              initial="initial"
              whileInView="animate"
              transition={{ delay: 0.2 }}
              className="flex flex-col bg-white/75 rounded-xl items-center py-6 px-10 max-w-sm"
            >
              <Bezier2 size={28} className="text-sky-600" />
              <p className="text-xl font-medium mb-4">Design</p>
              <p>
                Transform research findings into structured concepts,
                strategies, and blueprints that are both functional and
                innovative.
              </p>
            </motion.div>
            <motion.div
              variants={fade}
              initial="initial"
              whileInView="animate"
              transition={{ delay: 0.4 }}
              className="flex flex-col bg-white/75 rounded-xl items-center py-6 px-10 max-w-sm"
            >
              <Gear size={28} className="text-sky-600" />
              <p className="text-xl font-medium mb-4">Transform</p>
              <p>
                Implement and evolve ideas into impactful solutions that drive
                meaningful change and lasting value.
              </p>
            </motion.div>
          </div>
        </div>
        <div className="absolute -top-10 -left-5 w-[110%] h-[110%] bg-background md:rotate-2" />
      </div>
      <div className="xl:px-[8rem] px-[2rem] py-[5rem]">
        <h1 className="md:text-3xl text-xl font-medium w-full text-center">
          ── Projects
        </h1>
        <div className="grid grid-cols-12 mt-12 xl:gap-6 gap-3">
          {projects.map((item, index) => {
            return (
              <motion.div
                variants={projectAnimate}
                custom={index}
                initial="initial"
                whileInView="animate"
                onClick={() => setSelectedProject(item)}
                key={index}
                className="w-full relative md:col-span-4 col-span-12 h-[18rem] xl:rounded-2xl rounded-lg overflow-hidden shadow-xl group cursor-pointer"
              >
                <div className="flex flex-col md:gap-4 w-full h-full bg-primary/65 group-hover:opacity-0 duration-500 transition-all text-white font-medium md:text-xl absolute left-0 top-0 items-center justify-center z-10">
                  <h1 className="text-center">{item.title}</h1>
                  <div className="flex items-center gap-3 md:text-4xl text-xl">
                    {item.techs?.map((Tech, index) => (
                      <Tech key={index} />
                    ))}
                  </div>
                </div>
                <img
                  src={item.thumbnail}
                  alt={item.title}
                  className="w-full h-full absolute left-0 group-hover:scale-110 transition-all object-cover object-left"
                />
              </motion.div>
            );
          })}
        </div>
      </div>
      <div className="xl:px-[10rem] px-[2rem] py-[12rem] flex w-full">
        <div className="space-y-8 basis-1/2">
          <div className="space-y-4" ref={contactRef}>
            <p className="md:text-xl opacity-75">
              Interested in a potential partnership?
            </p>
            <h1 className="text-7xl font-medium">Let's Talk </h1>
          </div>
          <div>
            <div className="flex items-center gap-6 ">
              <a
                href="mailto:neoarchipelagoasia@gmail.com"
                className="text-sky-600"
              >
                neoarchipelagoasia@gmail.com
              </a>
              <a href="https://wa.me/6285179927185">
                <Whatsapp size={20} />
              </a>
              <a href="https://www.instagram.com/neoarchipelago.asia/">
                <Instagram size={20} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
