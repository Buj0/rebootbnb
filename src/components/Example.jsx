import { motion, useTransform, useScroll } from "framer-motion";
import { useRef } from "react";

import logo from "../images/logo.png";

import "../App.css";
const Example = () => {
  return (
    <div className="example">
      <HorizontalScrollCarousel />
    </div>
  );
};

const HorizontalScrollCarousel = () => {
  const targetRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: targetRef });

  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-100%"]);

  return (
    <section ref={targetRef} className="carousel-section">
      <div className="carousel-container">
        <motion.div style={{ x }} className="carousel-track">
          <div className="text logo-card" key="logo">
            <img width={110} src={logo} alt="Logo" className="carousel-logo" />
          </div>
          {textCards.map((text, index) => (
            <div className="text" key={index}>
              {text}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Example;

const textCards = [
  "$REBOOT: Reviving communities,",
  "protecting holders",
  "and giving abandoned crypto projects a second chance.",
];
