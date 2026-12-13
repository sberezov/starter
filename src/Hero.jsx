import React from "react";
import heroImg from "./assets/hero.svg";

function Hero() {
  return (
    <section className="hero">
      <div className="hero-center">
        <div className="hero-title">
          <h1>Contentful CMS</h1>
          <p>
            Lorem ipsum dolor sit, amet consectetur adipisicing elit.
            Voluptatum, reprehenderit aliquam corrupti quisquam veniam eius
            consectetur rerum ipsa consequuntur! Ex, rem recusandae! Recusandae
            earum unde nobis esse molestiae modi sequi!
          </p>
        </div>

        <div className="img-container">
          <img className="img" src={heroImg} />
        </div>
      </div>
    </section>
  );
}

export default Hero;
