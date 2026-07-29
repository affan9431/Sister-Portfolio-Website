import Container from "@/components/Container";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  type CarouselApi
} from "@/components/ui/carousel";
import { cn, scrollTo } from "@/lib/utils";
import styles from "@/styles/Home.module.css";
import { TriangleDownIcon } from "@radix-ui/react-icons";
import Spline from "@splinetool/react-spline";
import { motion } from "framer-motion";
import {
  ChevronRight,
  FileImage,
  Image as ImageIcon,
  LayoutTemplate,
  Package,
  PenTool,
  Youtube,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Suspense, useEffect, useRef, useState } from "react";
import VanillaTilt from "vanilla-tilt";

const aboutStats = [
  { label: "Years of experience", value: "1+" },
];


const projects = [
  {
    title: "Strawberry Milk Packaging",
    description:
      "A vibrant and refreshing packaging design created to showcase the sweetness and freshness of strawberry milk while enhancing shelf appeal.",
    image: "/images/NEW_GD_1.jpeg",
    href: "#",
  },
  {
    title: "Natural Collagen Cream Packaging",
    description:
      "Elegant skincare packaging designed with a clean and premium aesthetic to communicate quality, beauty, and trust.",
    image: "/images/NEW_GD_2.jpeg",
    href: "#",
  },
  {
    title: "Pear Juice Packaging",
    description:
      "Fresh and colorful juice packaging that highlights natural ingredients and creates a healthy, appealing brand image.",
    image: "/images/NEW_GD_3.jpeg",
    href: "#",
  },
  {
    title: "Meat Masala Powder Packaging",
    description:
      "Bold and eye-catching spice packaging designed to emphasize rich flavors while standing out on retail shelves.",
    image: "/images/NEW_GD_4.jpeg",
    href: "#",
  },
  {
    title: "Banana Chips Packaging",
    description:
      "Creative snack packaging designed to reflect freshness, crunch, and quality while attracting customers at first glance.",
    image: "/images/NEW_GD_5.jpeg",
    href: "#",
  },
  {
    title: "Premium Raisin Packaging",
    description:
      "Sophisticated packaging concept developed to showcase premium raisins with a clean, elegant, and trustworthy visual identity.",
    image: "/images/NEW_GD_6.jpeg",
    href: "#",
  },
  {
    title: "Roasted Peanuts Packaging",
    description:
      "Modern packaging designed for roasted peanuts with bold visuals that communicate freshness, flavor, and quality.",
    image: "/images/NEW_GD_7.jpeg",
    href: "#",
  },
  {
    title: "Roasted Peanuts Packaging",
    description:
      "Modern packaging designed for roasted peanuts with bold visuals that communicate freshness, flavor, and quality.",
    image: "/images/NEW_GD_8.jpeg",
    href: "#",
  },
  {
    title: "Roasted Peanuts Packaging",
    description:
      "Modern packaging designed for roasted peanuts with bold visuals that communicate freshness, flavor, and quality.",
    image: "/images/NEW_GD_9.jpeg",
    href: "#",
  },
  {
    title: "Roasted Peanuts Packaging",
    description:
      "Modern packaging designed for roasted peanuts with bold visuals that communicate freshness, flavor, and quality.",
    image: "/images/NEW_GD_10.jpeg",
    href: "#",
  },
  {
    title: "Roasted Peanuts Packaging",
    description:
      "Modern packaging designed for roasted peanuts with bold visuals that communicate freshness, flavor, and quality.",
    image: "/images/NEW_GD_11.jpeg",
    href: "#",
  },
  {
    title: "Roasted Peanuts Packaging",
    description:
      "Modern packaging designed for roasted peanuts with bold visuals that communicate freshness, flavor, and quality.",
    image: "/images/NEW_GD_12.jpeg",
    href: "#",
  },
  {
    title: "Roasted Peanuts Packaging",
    description:
      "Modern packaging designed for roasted peanuts with bold visuals that communicate freshness, flavor, and quality.",
    image: "/images/NEW_GD_13.jpeg",
    href: "#",
  },
  {
    title: "Roasted Peanuts Packaging",
    description:
      "Modern packaging designed for roasted peanuts with bold visuals that communicate freshness, flavor, and quality.",
    image: "/images/NEW_GD_14.jpeg",
    href: "#",
  },
  {
    title: "Roasted Peanuts Packaging",
    description:
      "Modern packaging designed for roasted peanuts with bold visuals that communicate freshness, flavor, and quality.",
    image: "/images/NEW_GD_15.jpeg",
    href: "#",
  },
  {
    title: "Roasted Peanuts Packaging",
    description:
      "Modern packaging designed for roasted peanuts with bold visuals that communicate freshness, flavor, and quality.",
    image: "/images/NEW_GD_16.jpeg",
    href: "#",
  },
  {
    title: "Roasted Peanuts Packaging",
    description:
      "Modern packaging designed for roasted peanuts with bold visuals that communicate freshness, flavor, and quality.",
    image: "/images/NEW_GD_17.jpeg",
    href: "#",
  },
  {
    title: "Roasted Peanuts Packaging",
    description:
      "Modern packaging designed for roasted peanuts with bold visuals that communicate freshness, flavor, and quality.",
    image: "/images/NEW_GD_18.jpeg",
    href: "#",
  },
  {
    title: "Roasted Peanuts Packaging",
    description:
      "Modern packaging designed for roasted peanuts with bold visuals that communicate freshness, flavor, and quality.",
    image: "/images/NEW_GD_19.jpeg",
    href: "#",
  },
  {
    title: "Roasted Peanuts Packaging",
    description:
      "Modern packaging designed for roasted peanuts with bold visuals that communicate freshness, flavor, and quality.",
    image: "/images/NEW_GD_20.jpeg",
    href: "#",
  },
  {
    title: "Diamond Heart Logo",
    description:
      "A minimalist logo combining elegance and symbolism to create a memorable and timeless brand identity.",
    image: "/images/LOGO-2.jpeg",
    href: "#",
  },
  {
    title: "Qasida Tech Studio Logo",
    description:
      "A modern technology-inspired logo crafted with clean typography and a professional visual identity for a creative digital brand.",
    image: "/images/LOGO-1.jpeg",
    href: "#",
  },
  {
    title: "Grouthre Logo",
    description:
      "A distinctive and modern logo designed to represent innovation, growth, and a strong, recognizable brand presence.",
    image: "/images/LOGO-3.jpeg",
    href: "#",
  },
  {
    title: "Grouthre Logo",
    description:
      "A distinctive and modern logo designed to represent innovation, growth, and a strong, recognizable brand presence.",
    image: "/images/GD-5.jpeg",
    href: "#",
  },
  {
    title: "Grouthre Logo",
    description:
      "A distinctive and modern logo designed to represent innovation, growth, and a strong, recognizable brand presence.",
    image: "/images/GD-6.jpeg",
    href: "#",
  },
];

const services = [
  {
    service: "Logo Design",
    description:
      "Crafting unique and memorable logos that capture your brand's identity and leave a lasting impression.",
    icon: PenTool,
  },
  {
    service: "Social Media Design",
    description:
      "Designing engaging social media posts, banners, and promotional graphics that boost your online presence.",
    icon: ImageIcon,
  },
  {
    service: "Poster & Print Design",
    description:
      "Creating eye-catching posters, flyers, brochures, and other print materials for marketing and events.",
    icon: FileImage,
  },
  {
    service: "Package Design",
    description:
      "Designing attractive and functional product packaging that enhances your brand and grabs customer attention.",
    icon: Package,
  },
  {
    service: "YouTube Thumbnail Design",
    description:
      "Creating bold, click-worthy YouTube thumbnails that increase visibility and improve click-through rates.",
    icon: Youtube,
  },
  {
    service: "Canva Design",
    description:
      "Designing professional presentations, templates, marketing materials, and social media assets using Canva.",
    icon: LayoutTemplate,
  },
];

export default function Home() {
  const refScrollContainer = useRef(null);
  const [isScrolled, setIsScrolled] = useState<boolean>(false);
  const [carouselApi, setCarouselApi] = useState<CarouselApi | null>(null);
  const [current, setCurrent] = useState<number>(0);
  const [count, setCount] = useState<number>(0);

  // handle scroll
  useEffect(() => {
    const sections = document.querySelectorAll("section");
    const navLinks = document.querySelectorAll(".nav-link");

    async function getLocomotive() {
      const Locomotive = (await import("locomotive-scroll")).default;
      new Locomotive({
        el: refScrollContainer.current ?? new HTMLElement(),
        smooth: true,
      });
    }

    function handleScroll() {
      let current = "";
      setIsScrolled(window.scrollY > 0);

      sections.forEach((section) => {
        const sectionTop = section.offsetTop;
        if (window.scrollY >= sectionTop - 250) {
          current = section.getAttribute("id") ?? "";
        }
      });

      navLinks.forEach((li) => {
        li.classList.remove("nav-active");

        if (li.getAttribute("href") === `#${current}`) {
          li.classList.add("nav-active");
          console.log(li.getAttribute("href"));
        }
      });
    }

    void getLocomotive();
    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    if (!carouselApi) return;

    setCount(carouselApi.scrollSnapList().length);
    setCurrent(carouselApi.selectedScrollSnap() + 1);

    carouselApi.on("select", () => {
      setCurrent(carouselApi.selectedScrollSnap() + 1);
    });
  }, [carouselApi]);

  // card hover effect
  useEffect(() => {
    const tilt: HTMLElement[] = Array.from(document.querySelectorAll("#tilt"));
    VanillaTilt.init(tilt, {
      speed: 300,
      glare: true,
      "max-glare": 0.1,
      gyroscope: true,
      perspective: 900,
      scale: 0.9,
    });
  }, []);

  return (
    <Container>
      <div ref={refScrollContainer}>
        <Gradient />

        {/* Intro */}
        <section
          id="home"
          data-scroll-section
          className="mt-40 flex w-full flex-col items-center xl:mt-0 xl:min-h-screen xl:flex-row xl:justify-between"
        >
          <div className={styles.intro}>
            <div
              data-scroll
              data-scroll-direction="horizontal"
              data-scroll-speed=".09"
              className="flex flex-row items-center space-x-1.5"
            >
              <span className={styles.pill}>Canva</span>
            </div>
            <div>
              <h1
                data-scroll
                data-scroll-enable-touch-speed
                data-scroll-speed=".06"
                data-scroll-direction="horizontal"
              >
                <span className="text-6xl tracking-tighter text-foreground 2xl:text-8xl">
                  Hello, I&apos;m
                  <br />
                </span>
                <span className="clash-grotesk text-gradient text-6xl 2xl:text-8xl">
                  Insha.
                </span>
              </h1>
              <p
                data-scroll
                data-scroll-enable-touch-speed
                data-scroll-speed=".06"
                className="mt-1 max-w-lg tracking-tight text-muted-foreground 2xl:text-xl"
              >
                A creative graphic designer with a passion for crafting visually compelling and memorable brand experiences.

              </p>
            </div>
            <span
              data-scroll
              data-scroll-enable-touch-speed
              data-scroll-speed=".06"
              className="flex flex-row items-center space-x-1.5 pt-6"
            >
              <Link href="mailto:wendoj@proton.me" passHref>
                <Button>
                  Get in touch <ChevronRight className="ml-1 h-4 w-4" />
                </Button>
              </Link>
              <Button
                variant="outline"
                onClick={() => scrollTo(document.querySelector("#about"))}
              >
                Learn more
              </Button>
            </span>

            <div
              className={cn(
                styles.scroll,
                isScrolled && styles["scroll--hidden"],
              )}
            >
              Scroll to discover{" "}
              <TriangleDownIcon className="mt-1 animate-bounce" />
            </div>
          </div>
          <div
            data-scroll
            data-scroll-speed="-.01"
            id={styles["canvas-container"]}
            className="mt-14 h-full w-full xl:mt-0"
          >
            <Suspense fallback={<span>Loading...</span>}>
              <Spline scene="/assets/scene.splinecode" />
            </Suspense>
          </div>
        </section>

        {/* About */}
        <section id="about" data-scroll-section>
          <div
            data-scroll
            data-scroll-speed=".4"
            data-scroll-position="top"
            className="my-14 flex max-w-6xl flex-col justify-start space-y-10"
          >
            
            <h2 className="py-16 pb-2 text-3xl font-light leading-normal tracking-tighter text-foreground xl:text-[40px]">
  I&apos;m a creative graphic designer passionate about transforming ideas into visually compelling designs. My expertise includes{" "}
  <Link
    href="#"
    className="underline"
  >
    Logo Design, Poster Design, Social Media Posts, Canva Design, Package Design, and YouTube Thumbnails
  </Link>. I focus on creating clean, impactful, and brand-focused visuals that help businesses stand out. From concept development and creative brainstorming to delivering polished final designs, I enjoy collaborating with clients to bring their vision to life.
</h2>

            <div className="grid grid-cols-2 gap-8 xl:grid-cols-3">
              {aboutStats.map((stat) => (
                <div
                  key={stat.label}
                  className="flex flex-col items-center text-center xl:items-start xl:text-start"
                >
                  <span className="clash-grotesk text-gradient text-4xl font-semibold tracking-tight xl:text-6xl">
                    {stat.value}
                  </span>
                  <span className="tracking-tight text-muted-foreground xl:text-lg">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

       {/* Projects */}
<section id="projects" data-scroll-section>
  {/* Gradient */}
  <div className="relative isolate -z-10">
    <div
      className="absolute inset-x-0 -top-40 transform-gpu overflow-hidden blur-[100px] sm:-top-80 lg:-top-60"
      aria-hidden="true"
    >
      <div
        className="relative left-[calc(50%-11rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-primary via-primary to-secondary opacity-10 sm:left-[calc(50%-30rem)] sm:w-[72.1875rem]"
        style={{
          clipPath:
            "polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)",
        }}
      />
    </div>
  </div>

  <div data-scroll data-scroll-speed=".4" className="my-64">
    <span className="text-gradient clash-grotesk text-sm font-semibold tracking-tighter">
      ✨ Projects
    </span>

    <h2 className="mt-3 text-4xl font-semibold tracking-tight xl:text-6xl">
      Creative visual solutions.
    </h2>

    <p className="mt-1.5 max-w-3xl text-base tracking-tight text-muted-foreground xl:text-lg">
      I&apos;ve worked on a wide range of creative projects, from logo designs and
      social media graphics to posters, packaging, and YouTube thumbnails.
      Here are some of my favorite creations.
    </p>

    {/* Projects Grid */}
    <div className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
      {projects.map((project) => (
        <Card
          key={project.title}
          id="tilt"
          className="group overflow-hidden rounded-2xl border border-white/10 bg-white/5 backdrop-blur transition-all duration-300 hover:-translate-y-2 hover:border-primary/40 hover:shadow-2xl"
        >
          <Link href={project.href} target="_blank">
            <div className="overflow-hidden">
              {project.image.endsWith(".webm") ? (
                <video
                  src={project.image}
                  autoPlay
                  loop
                  muted
                  className="aspect-[3/4] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              ) : (
                <Image
                  src={project.image}
                  alt={project.title}
                  width={600}
                  height={800}
                  quality={100}
                  className="aspect-[3/4] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              )}
            </div>
          </Link>

          {/* <CardContent className="space-y-2 p-6">
            <h3 className="text-xl font-semibold tracking-tight">
              {project.title}
            </h3>

            <p className="text-sm leading-relaxed text-muted-foreground">
              {project.description}
            </p>
          </CardContent> */}
        </Card>
      ))}
    </div>
  </div>
</section>

        {/* Services */}
        <section id="services" data-scroll-section>
          <div
            data-scroll
            data-scroll-speed=".4"
            data-scroll-position="top"
            className="my-24 flex flex-col justify-start space-y-10"
          >
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{
                duration: 1,
                staggerChildren: 0.5,
              }}
              viewport={{ once: true }}
              className="grid items-center gap-1.5 md:grid-cols-2 xl:grid-cols-3"
            >
              <div className="flex flex-col py-6 xl:p-6">
                <h2 className="text-4xl font-medium tracking-tight">
                  Need more info?
                  <br />
                  <span className="text-gradient clash-grotesk tracking-normal">
                    I got you.
                  </span>
                </h2>
                <p className="mt-2 tracking-tighter text-secondary-foreground">
                  Here are some of the services I offer. If you have any
                  questions, feel free to reach out.
                </p>
              </div>
              {services.map((service) => (
                <div
                  key={service.service}
                  className="flex flex-col items-start rounded-md bg-white/5 p-14 shadow-md backdrop-blur transition duration-300 hover:-translate-y-0.5 hover:bg-white/10 hover:shadow-md"
                >
                  <service.icon className="my-6 text-primary" size={20} />
                  <span className="text-lg tracking-tight text-foreground">
                    {service.service}
                  </span>
                  <span className="mt-2 tracking-tighter text-muted-foreground">
                    {service.description}
                  </span>
                </div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" data-scroll-section className="my-64">
          <div
            data-scroll
            data-scroll-speed=".4"
            data-scroll-position="top"
            className="flex flex-col items-center justify-center rounded-lg bg-gradient-to-br from-primary/[6.5%] to-white/5 px-8 py-16 text-center xl:py-24"
          >
            <h2 className="text-4xl font-medium tracking-tighter xl:text-6xl">
              Let&apos;s work{" "}
              <span className="text-gradient clash-grotesk">together.</span>
            </h2>
            <p className="mt-1.5 text-base tracking-tight text-muted-foreground xl:text-lg">
              I&apos;m currently available for freelance work and open to
              discussing new projects.
            </p>
            <Link href="mailto:inshasayeed0786@gmail.com" passHref>
              <Button className="mt-6">Get in touch</Button>
            </Link>
          </div>
        </section>
      </div>
    </Container>
  );
}

function Gradient() {
  return (
    <>
      {/* Upper gradient */}
      <div className="absolute -top-40 right-0 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80">
        <svg
          className="relative left-[calc(50%-11rem)] -z-10 h-[21.1875rem] max-w-none -translate-x-1/2 rotate-[30deg] sm:left-[calc(50%-30rem)] sm:h-[42.375rem]"
          viewBox="0 0 1155 678"
        >
          <path
            fill="url(#45de2b6b-92d5-4d68-a6a0-9b9b2abad533)"
            fillOpacity=".1"
            d="M317.219 518.975L203.852 678 0 438.341l317.219 80.634 204.172-286.402c1.307 132.337 45.083 346.658 209.733 145.248C936.936 126.058 882.053-94.234 1031.02 41.331c119.18 108.451 130.68 295.337 121.53 375.223L855 299l21.173 362.054-558.954-142.079z"
          />
          <defs>
            <linearGradient
              id="45de2b6b-92d5-4d68-a6a0-9b9b2abad533"
              x1="1155.49"
              x2="-78.208"
              y1=".177"
              y2="474.645"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#7980fe" />
              <stop offset={1} stopColor="#f0fff7" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Lower gradient */}
      <div className="absolute inset-x-0 top-[calc(100%-13rem)] -z-10 transform-gpu overflow-hidden blur-3xl sm:top-[calc(100%-30rem)]">
        <svg
          className="relative left-[calc(50%+3rem)] h-[21.1875rem] max-w-none -translate-x-1/2 sm:left-[calc(50%+36rem)] sm:h-[42.375rem]"
          viewBox="0 0 1155 678"
        >
          <path
            fill="url(#ecb5b0c9-546c-4772-8c71-4d3f06d544bc)"
            fillOpacity=".1"
            d="M317.219 518.975L203.852 678 0 438.341l317.219 80.634 204.172-286.402c1.307 132.337 45.083 346.658 209.733 145.248C936.936 126.058 882.053-94.234 1031.02 41.331c119.18 108.451 130.68 295.337 121.53 375.223L855 299l21.173 362.054-558.954-142.079z"
          />
          <defs>
            <linearGradient
              id="ecb5b0c9-546c-4772-8c71-4d3f06d544bc"
              x1="1155.49"
              x2="-78.208"
              y1=".177"
              y2="474.645"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#9A70FF" />
              <stop offset={1} stopColor="#838aff" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </>
  );
}
