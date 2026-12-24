import React from "react";
import "./chairmandetail.css";
import chairman from "../../assets/chairman.webp";

const ChairmanDetail = () => {
  const openingMessage =
    "I warmly welcome you all to the Thiravium family. May the Almighty guide you and bless you with a bright and successful future.";

  const visionMessage =
    "Thiravium Group of Institutions was founded with a vision to support the growth and future of the younger generation in this region. For many years, students faced difficulties in accessing quality higher education due to limited opportunities. The institution was established to bridge this gap and provide accessible, career-focused, and quality education that empowers students to build a better future.";

  const futureMessage =
    "I strongly believe that, over the years, this institution will grow into a centre of excellence in knowledge and learning. It will not only serve the educational needs of students but also stand as a pioneer in setting high academic standards across the state.";

  return (
    <section className="chairman-editorial" data-nav="light">
      <div className="chairman-editorial-portrait">
        <img
          src={chairman}
          alt="Dr. T. Pandiaraj, Chairman of Thiravium Group of Institutions"
          className="chairman-editorial-image"
          loading="eager"
        />

        <div className="chairman-editorial-identity">
          <h1>
            Dr. T.
            <br />
            <strong>Pandiaraj</strong>
          </h1>
          <p>MBBS., DMRD.,</p>
        </div>
      </div>

      <div className="chairman-editorial-content">
        <div className="chairman-editorial-kicker">
          <span />
          <p>A MESSAGE FROM OUR CHAIRMAN</p>
        </div>

        <div className="chairman-editorial-quote">
          <span className="chairman-editorial-quote-mark">“</span>
          <h2>
            I warmly welcome you all to the Thiravium family.
            <span>
              {" "}May the Almighty guide you and bless you with a bright and
              successful future.
            </span>
          </h2>
        </div>

        <div className="chairman-editorial-supporting">
          <p>{visionMessage}</p>
          <p>{futureMessage}</p>
        </div>
      </div>
    </section>
  );
};

export default ChairmanDetail;
