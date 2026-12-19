import React, { useEffect } from "react";
import {
  FaCalendar,
  FaFileAlt,
  FaGlobeAmericas,
  FaMicrophoneAlt,
  FaThLarge,
} from "react-icons/fa";
import { MdLocationOn } from "react-icons/md";
import { NavLink, useLocation } from "react-router-dom";
import image from "../assets/image.jpeg";
import about from "../assets/about2.jpeg";
import banner1 from "../assets/banner1.png";
import banner2 from "../assets/b2.jpg";
import banner3 from "../assets/gujcoc.png";
import banner4 from "../assets/banner4.png";
import banner5 from "../assets/icacs.png";
// import banner4 from "../assets/b4.jpeg";

function Home() {
  const location = useLocation();

  const CONFERENCE_START_DATE = new Date("2027-01-16T00:00:00");

  const getTimeLeft = () => {
    const diff = CONFERENCE_START_DATE.getTime() - new Date().getTime();
    if (diff <= 0) {
      return { days: 0, hours: 0, minutes: 0, seconds: 0 };
    }
    return {
      days: Math.floor(diff / (1000 * 60 * 60 * 24)),
      hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((diff / (1000 * 60)) % 60),
      seconds: Math.floor((diff / 1000) % 60),
    };
  };

  const [timeLeft, setTimeLeft] = React.useState(getTimeLeft());

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(getTimeLeft());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const SUBMISSION_DEADLINE = new Date("2026-12-15T23:59:59");
  const submissionDaysLeft = Math.ceil(
    (SUBMISSION_DEADLINE.getTime() - new Date().getTime()) /
      (1000 * 60 * 60 * 24),
  );

  const countdownItems = [
    [String(timeLeft.days), "Days"],
    [String(timeLeft.hours).padStart(2, "0"), "Hours"],
    [String(timeLeft.minutes).padStart(2, "0"), "Minutes"],
    [String(timeLeft.seconds).padStart(2, "0"), "Seconds"],
  ];

  useEffect(() => {
    if (location.hash) {
      const el = document.querySelector(location.hash);

      if (el) {
        setTimeout(() => {
          el.scrollIntoView({
            behavior: "smooth",
            block: "start",
          });
        }, 100);
      }
    } else {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    }
  }, [location.pathname, location.hash]);

  return (
    <>
      <section className="relative overflow-hidden bg-gradient-to-br from-red-900 via-red-800 to-red-700 text-white">
        {/* faint dotted network texture */}
        <div
          className="absolute inset-0 opacity-[0.15] pointer-events-none"
          style={{
            backgroundImage:
              "radial-gradient(rgba(255,255,255,0.6) 1px, transparent 1px)",
            backgroundSize: "26px 26px",
          }}
        ></div>

        {/* diagonal light-streak / network lines, confined to the right side behind the photo */}
        <svg
          className="absolute inset-y-0 right-0 w-[60%] h-full pointer-events-none"
          preserveAspectRatio="none"
          viewBox="0 0 660 500"
        >
          <line
            x1="60"
            y1="0"
            x2="500"
            y2="500"
            stroke="rgba(255,255,255,0.12)"
            strokeWidth="1"
          />
          <line
            x1="150"
            y1="0"
            x2="600"
            y2="500"
            stroke="rgba(255,255,255,0.1)"
            strokeWidth="1"
          />
          <line
            x1="300"
            y1="0"
            x2="660"
            y2="380"
            stroke="rgba(255,255,255,0.08)"
            strokeWidth="1"
          />
          <line
            x1="0"
            y1="120"
            x2="660"
            y2="330"
            stroke="rgba(255,255,255,0.07)"
            strokeWidth="1"
          />
          <line
            x1="0"
            y1="300"
            x2="450"
            y2="0"
            stroke="rgba(255,255,255,0.1)"
            strokeWidth="1"
          />
          <line
            x1="200"
            y1="0"
            x2="660"
            y2="260"
            stroke="rgba(250,204,21,0.18)"
            strokeWidth="1.5"
          />
          <line
            x1="380"
            y1="0"
            x2="660"
            y2="180"
            stroke="rgba(250,204,21,0.12)"
            strokeWidth="1"
          />
          <circle cx="500" cy="500" r="2.5" fill="rgba(250,204,21,0.6)" />
          <circle cx="600" cy="500" r="2" fill="rgba(255,255,255,0.5)" />
          <circle cx="450" cy="0" r="2" fill="rgba(255,255,255,0.5)" />
          <circle cx="660" cy="260" r="2.5" fill="rgba(250,204,21,0.5)" />
        </svg>

        {/* campus photo as full banner background */}
        <img
          src={image}
          alt="JG University campus"
          className="absolute inset-0 h-full w-full object-cover"
        />
        {/* ADJUSTED: Lighter overlay gradients to match the base section */}
        <div className="absolute inset-0 bg-gradient-to-r from-red-900 via-red-900/85 to-red-900/40"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-red-900/70 via-transparent to-transparent"></div>

        <div className="relative max-w-7xl mx-auto px-6 pb-8 flex items-center">
          <div className="max-w-2xl flex flex-col items-center">
            <h1 className="text-6xl font-bold leading-tight text-center text-yellow-400">
              ICSISDG 2027
            </h1>
            <p className="mt-4 text-3xl text-white-200 max-w-xl text-center">
              International Conference on Smart Innovation for Sustainable
              Development Goals
            </p>
            <p className="mt-4 text-lg text-white-200 max-w-xl text-center">
              In Association with Gujarat Council on Science and Technology
              (GUJCOST), Govt. of Gujarat
            </p>
            <p className="mt-3 text-lg text-white text-center">
              Organized In-person and Online (Hybrid Mode){" "}
            </p>
            <p className="font-semibold text-m text-yellow-400 text-center">
              School of Computing
            </p>

            {/* Metadata items */}
            <div className="flex flex-wrap justify-center gap-6 mt-6 text-sm">
              <div className="flex items-center gap-2">
                <MdLocationOn className="text-yellow-400" />
                <span>
                  JG University
                  <br />
                  Ahmedabad, India
                </span>
              </div>
              <div className="flex items-center gap-2">
                <FaCalendar className="text-yellow-400" />
                <span>16 &ndash; 17 January, 2027</span>
              </div>
            </div>

            {/* Extended deadline badge */}
            {/* {submissionDaysLeft > 0 && (
              <div className="mt-6 flex items-center gap-3 rounded-full border border-yellow-400/60 bg-white/10 px-5 py-2 backdrop-blur-sm">
                <span className="relative flex h-3 w-3 shrink-0">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-yellow-400 opacity-75"></span>
                  <span className="relative inline-flex h-3 w-3 rounded-full bg-yellow-400"></span>
                </span>
                <span className="text-sm text-white">
                  <b className="text-yellow-400">
                    Submission deadline extended
                  </b>{" "}
                  to 15 Dec 2026 &middot; {submissionDaysLeft}{" "}
                  {submissionDaysLeft === 1 ? "day" : "days"} left
                </span>
              </div>
            )} */}

            {/* Buttons container */}
            <div className="flex flex-wrap justify-center gap-4 mt-8">
              <NavLink to="/submission">
                <button className="bg-yellow-400 text-red-900 px-6 py-3 rounded-lg font-semibold text-sm hover:bg-yellow-300 transition-colors">
                  Submit Paper
                </button>
              </NavLink>
              <NavLink to="/registration">
                <button className="border border-white/50 text-white px-6 py-3 rounded-lg font-semibold text-sm hover:bg-white/10 transition-colors">
                  Register Now
                </button>
              </NavLink>
            </div>
          </div>

          <div className="hidden md:flex absolute top-6 right-6 flex-col items-center gap-3">
            {/* First three logos in a straight horizontal row */}
            <div className="flex flex-row items-center gap-8">
              <img
                src={banner1}
                alt="Atlantis Press"
                className="h-[4.5rem] w-auto object-contain"
              />

              <img
                src={banner2}
                alt="Department of Science & Technology"
                className="h-[4.5rem] w-auto object-contain"
              />

              <img
                src={banner3}
                alt="Gujarat Council on Science and Technology"
                className="h-20 w-20 object-contain"
              />
            </div>

            {/* Springer Nature centered below DST logo */}
            <div className="flex justify-center w-full">
              <img
                src={banner4}
                alt="Springer Nature"
                className="h-14 w-auto object-contain"
              />
              <img
                src={banner5}
                alt="Springer Nature"
                className="h-20 ml-10 w-auto object-contain"
              />
            </div>
          </div>

          {/* countdown card, floating on the right side of the banner */}
          <div className="hidden md:block absolute bottom-8 right-6 w-[420px] bg-red-900/80 backdrop-blur-sm border border-white/10 rounded-xl px-6 py-4 shadow-xl">
            <span className="block text-sm font-medium text-gray-200 mb-3">
              Conference Starts In
            </span>
            <div className="flex gap-10">
              {countdownItems.map(([num, label], i) => (
                <div key={i} className="text-center pl-6 first:pl-0">
                  <p className="text-2xl font-bold text-yellow-400">{num}</p>
                  <p className="text-[11px] uppercase tracking-wide text-white-300">
                    {label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* countdown card, mobile version */}
        <div className="md:hidden relative px-6 pb-8 -mt-6">
          <div className="bg-red-900/80 backdrop-blur-sm border border-white/10 rounded-xl px-6 py-5">
            <span className="block text-sm font-medium text-gray-200 text-center mb-5">
              Conference Starts In
            </span>

            <div className="grid grid-cols-4 gap-2 text-center">
              {countdownItems.map(([num, label], i) => (
                <div
                  key={i}
                  className="flex flex-col items-center justify-center"
                >
                  <p className="text-2xl font-bold text-yellow-400 leading-none">
                    {num}
                  </p>
                  <p className="mt-2 text-[11px] uppercase tracking-wide text-gray-300">
                    {label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* partner logos, mobile */}

          <div className="mt-4 flex items-center justify-around gap-3">
            <img
              src={banner1}
              alt="Atlantis Press"
              className="h-11 w-auto object-contain"
            />

            <div className="flex flex-col items-center gap-2">
              <img
                src={banner2}
                alt="Department of Science & Technology"
                className="h-11 w-auto object-contain"
              />
              <img
                src={banner4}
                alt="Springer Nature"
                className="h-7 w-auto object-contain"
              />
            </div>

            <img
              src={banner3}
              alt="Gujarat Council on Science and Technology"
              className="h-12 w-12 object-contain"
            />
            <img
              src={banner4}
              alt="Gujarat Council on Science and Technology"
              className="h-12 w-12 object-contain"
            />
            <img
              src={banner5}
              alt="Gujarat Council on Science and Technology"
              className="h-12 w-12 object-contain"
            />
          </div>
        </div>

        {/* marquee announcement strip */}
        <div className="relative overflow-hidden bg-yellow-400 py-2">
          <style>{`
            @keyframes icsisdgMarqueeScroll {
              0% { transform: translateX(0); }
              100% { transform: translateX(-50%); }
            }
            .icsisdg-marquee-track {
              display: flex;
              width: max-content;
              animation: icsisdgMarqueeScroll 25s linear infinite;
            }
          `}</style>
          <div className="icsisdg-marquee-track">
            <span className="whitespace-nowrap px-8 text-sm font-semibold text-red-900">
              <span className="mr-3 rounded-full bg-red-800 px-3 py-0.5 text-white">
                DEADLINE EXTENDED
              </span>
              Paper submission is now open until 15th December 2026 &mdash;
              submit your research today! &nbsp;&bull;&nbsp; High Quality papers
              will be submitted for publication in the Scopus/WoS -indexed
              proceedings . All accepted papers will be published in
              Peer-Reviewed Journals/Proceedings
            </span>
            {/* <span className="whitespace-nowrap px-8 text-sm font-semibold text-red-900">
              <span className="mr-3 rounded-full bg-red-800 px-3 py-0.5 text-white">
                DEADLINE EXTENDED
              </span>
              Paper submission is now open until 5th December 2026 &mdash;
              submit your research today! &nbsp;&bull;&nbsp; High Quality papers
              will be submitted for publication in the Scopus/WoS -indexed
              proceedings . All accepted papers will be published in
              Peer-Reviewed Journals/Proceedings
            </span> */}
          </div>
        </div>

        {/* stats strip */}
        <div className="relative border-t border-white/10 bg-black/20">
          <div className="max-w-7xl mx-auto px-6 py-6 grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-0 sm:divide-x sm:divide-white/10">
            {[
              [FaFileAlt, "200+", "Research Papers"],
              [FaMicrophoneAlt, "6+", "Speakers"],
              [FaThLarge, "5", "Tracks"],
            ].map(([Icon, num, label], i) => (
              <div
                key={i}
                className="flex items-start sm:items-center justify-center gap-3 py-2 sm:py-0"
              >
                <span className="flex items-center justify-center w-10 h-10 rounded-full bg-red-700/60 text-yellow-400 shrink-0">
                  <Icon size={16} />
                </span>

                <div className="flex flex-col justify-start min-h-[42px] text-center sm:text-left">
                  <p className="text-2xl font-bold text-yellow-400 leading-none">
                    {num}
                  </p>

                  <p className="text-xs text-gray-300 mt-1 leading-4">
                    {label}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="py-10 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* <div className="w-full">
              <img
                src={about}
                alt="JG University Building"
                className="w-150 sm:h-80 md:h-96 object-cover rounded-2xl shadow-lg h-auto"
              />
            </div> */}
            <div class="w-full h-80 md:h-96 rounded-xl overflow-hidden shadow-md relative">
              <img
                src={about}
                alt="Section preview"
                class="w-full h-full object-cover object-center"
              />
            </div>
            <div>
              <h2 className="text-4xl font-bold text-red-800 mb-6">
                About JG University
              </h2>
              <p className="text-gray-700 leading-8 mb-4">
                <b>JG University</b> is a new-age, technology-driven university
                committed to delivering future-focused education aligned with
                evolving industry needs and global academic standards. It offers
                undergraduate, postgraduate, doctoral and professional
                programmes across Engineering, Computer Science, Management,
                Commerce, Law, Science & Technology, and Investigative & Applied
                Sciences.
              </p>
              <p className="text-gray-700 leading-8 mb-4">
                At <b>JG University</b>, experiential and immersive learning is
                at the core. The programmes offered aim to prepare students to
                solve real-world problems using technology, creativity and
                innovation.
              </p>
              <p className="text-gray-700 leading-8 mb-4">
                Sponsored by the ASIA Charitable Trust (established in 1965),
                <b> JG University</b> builds on more than six decades of
                educational excellence, preparing globally competent
                professionals committed to sustainable development.
              </p>

              {/* <p className="text-gray-700 leading-8 mb-4">
                The Conference on Smart Innovation for Sustainable Development
                Goals (ICSISDG 2026) offers a global platform for academics,
                researchers, industry professionals, scientists, and scholars to
                present innovative research, exchange ideas, and explore
                emerging technologies that support the Sustainable Development
                Goals (SDGs).
              </p>
              <p className="text-gray-700 leading-8 mb-4">
                The conference emphasizes interdisciplinary research in
                Artificial Intelligence and Machine Learning for Sustainable
                Development, the Internet of Things (IoT), Smart Systems,
                Emerging Technologies, Smart Finance and FinTech, Business
                Intelligence and Data Analytics, Entrepreneurship, Innovation,
                and Sustainable Startup Ecosystems. It aims to foster
                collaboration among academia, industry, and policymakers to
                develop intelligent, sustainable solutions to real-world
                challenges.
              </p>
              <p className="text-gray-700 leading-8">
                ICSISDG 2026 will feature keynote lectures, invited talks,
                technical paper presentations, panel discussions, tutorials, and
                workshops, providing an excellent forum for knowledge sharing,
                networking, and the promotion of research excellence toward a
                smarter and more sustainable future.
              </p> */}
            </div>
          </div>
        </div>
      </section>

      <section id="aboutCon" className="bg-white pb-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className=" gap-12 items-center">
            <h2 className="text-4xl font-bold text-red-800 mb-6">
              About ICSISDG 2027
            </h2>

            <p className="text-gray-700 leading-8 mb-4">
              The Conference on Smart Innovation for Sustainable Development
              Goals (ICSISDG 2027) offers a global platform for academics,
              researchers, industry professionals, scientists, and scholars to
              present innovative research, exchange ideas, and explore emerging
              technologies that support the Sustainable Development Goals
              (SDGs).
            </p>
            <p className="text-gray-700 leading-8 mb-4">
              The conference emphasizes interdisciplinary research in Artificial
              Intelligence and Machine Learning for Sustainable Development, the
              Internet of Things (IoT), Smart Systems, Emerging Technologies,
              Smart Finance and FinTech, Business Intelligence and Data
              Analytics, Entrepreneurship, Innovation, and Sustainable Startup
              Ecosystems. It aims to foster collaboration among academia,
              industry, and policymakers to develop intelligent, sustainable
              solutions to real-world challenges.
            </p>
            <p className="text-gray-700 leading-8">
              ICSISDG 2027 will feature keynote lectures, invited talks,
              technical paper presentations, panel discussions, tutorials, and
              workshops, providing an excellent forum for knowledge sharing,
              networking, and the promotion of research excellence toward a
              smarter and more sustainable future.
            </p>
          </div>
        </div>
      </section>

      <section className="py-10" style={{ backgroundColor: "#FBF3E7" }}>
        <div className="max-w-screen-2xl mx-auto px-6">
          <h2 className="text-center text-4xl font-bold text-red-800 mb-16">
            Important Dates
          </h2>
          <style>{`
            @keyframes icsisdgDeadlineGlow {
              0%   { box-shadow: 0 0 0 0 rgba(153, 27, 27, 0.55); }
              70%  { box-shadow: 0 0 0 16px rgba(153, 27, 27, 0); }
              100% { box-shadow: 0 0 0 0 rgba(153, 27, 27, 0); }
            }
            .icsisdg-deadline-glow {
              animation: icsisdgDeadlineGlow 2s ease-out infinite;
            }
            @media (prefers-reduced-motion: reduce) {
              .icsisdg-deadline-glow { animation: none; }
            }
          `}</style>
          <div className="relative">
            <div
              className="absolute left-0 right-0 h-1 bg-yellow-400"
              style={{ top: "8px" }}
            ></div>
            
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 lg:gap-3">
              {[
                ["15 Dec 2026", "Submission Deadline", true],
                ["21 Dec 2026", "Acceptance Notification"],
                ["26 Dec 2026", "Registration Deadline"],
                ["5 Jan 2027", "Camera Submission"],
                ["08 Jan 2027", "Conference Schedule"],
                ["16-17 Jan 2027", "Conference Starts"],
              ].map((d, i) => (
                <div key={i} className="flex flex-col items-center h-full">
                  <div
                    className={`w-4 h-4 rounded-full shadow-md relative z-10 mb-6 ${
                      d[2]
                        ? "bg-white border-2 border-yellow-400"
                        : "bg-yellow-400"
                    }`}
                  ></div>
                  <div
                    className={`relative rounded-2xl shadow-lg px-2 py-6 text-center w-full flex-1 flex flex-col justify-center ${
                      d[2] ? "bg-red-800 icsisdg-deadline-glow" : "bg-white"
                    }`}
                  >
                    {d[2] && (
                      <span className="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-yellow-400 px-3 py-0.5 text-[10px] font-bold tracking-wide text-white">
                        EXTENDED
                      </span>
                    )}
                    <p className={`font-bold text-yellow-500`}>{d[0]}</p>
                    <p
                      className={`mt-3 text-sm lg:text-[13px] xl:text-sm lg:whitespace-nowrap ${d[2] ? "text-white font-semibold" : "text-gray-700"}`}
                    >
                      {d[1]}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-10 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              {/* <h2 className="text-4xl font-bold text-red-800 mb-3 py-3">
                Contact Us
              </h2>
              <div className="space-y-1 text-gray-700 mb-6">
                <p className="font-semibold text-red-700">JG University</p>
              </div> */}
              <p className="text-gray-700 leading-8 mb-4">
                At <b>JG University</b>, experiential and immersive learning is
                at the core. The programmes offered aim to prepare students to
                solve real-world problems using technology, creativity and
                innovation. Our pedagogy is co-designed with industry stalwarts;
                the curriculum is focused on employability, enhancing soft &
                hard skills and exposure to real-life projects across various
                industries. The objective is to ensure students are ready for
                tomorrow's workplace by creating Whole Brain Change Makers -
                technologically sound professionals, creative thinkers, and
                socially conscious citizens who will strive to lead changes in
                the industry and society.
              </p>
              <p className="text-gray-700 leading-8">
                Sponsored by the ASIA Charitable Trust (established in 1965),
                <b> JG University</b> builds on more than six decades of
                educational excellence, preparing globally competent
                professionals committed to sustainable development.
              </p>
            </div>

            <div>
              <div className="flex justify-center">
                <div className="w-full h-[400px] rounded-xl overflow-hidden shadow-lg">
                  <iframe
                    title="JG University Location"
                    src="https://www.google.com/maps?q=JG+University+Ahmedabad&output=embed"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Home;
