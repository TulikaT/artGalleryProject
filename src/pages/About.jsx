import React from "react";
import "./About.css";

const About = () => {
  return (
    <section className="about-section">
      <div className="about-container">
        <div className="about-text">
          <h1>About Our Gallery</h1>
          <p>
            Welcome to <strong>Art Gallery</strong>, where creativity breathes life. Our gallery curates exclusive Indian artwork that speaks to the soul—each piece telling a story of tradition, modernity, and imagination.
          </p>
          <p>
            We believe in making art accessible to everyone. Whether you're a collector, enthusiast, or just exploring, you'll find something that resonates with you.
          </p>
        </div>

        <div className="about-image">
          <img src='https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fwww.credrightfinance.com%2Fimages%2Faboutus.png&f=1&nofb=1&ipt=4949547e826bdb722ff9e5cfe4e88e6bc214e8acbb97d928a073adfe39a5d2fd' alt="Art Display" />
        </div>
      </div>
    </section>
  );
};

export default About;

