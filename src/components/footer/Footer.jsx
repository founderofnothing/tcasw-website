import React from "react";
import {
  MapPin,
  EnvelopeSimple,
  Copyright,
  ArrowRight,
} from "@phosphor-icons/react";

import "./footer.css";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer_container">
      <div className="footer_inner">
        <section className="footer_contact_banner">
          <div className="footer_contact_hint">
            <span>HAVE QUESTIONS?</span>
            <span className="footer_hint_arrow">
              <ArrowRight size={18} weight="regular" />
            </span>
          </div>

          <div className="footer_contact_heading">
            <span>Let's connect.</span>
            <span className="footer_heading_underline" />
          </div>

          <a
            href="mailto:thiraviumgroupofinstitutions@gmail.com"
            className="footer_contact_button"
            aria-label="Send us an email"
          >
            <ArrowRight size={25} weight="regular" />
          </a>
        </section>

        <div className="footer_main">
          <div className="footer_brand_column">
            <p className="footer_brand_kicker">
              THIRAVIYAM COLLEGE OF ARTS AND SCIENCE
            </p>

            <h2 className="footer_brand_title">
              Education.
              <br />
              Empowerment.
              <br />
              <span>Excellence.</span>
            </h2>

            <p className="footer_brand_description">
              Inspiring young women through knowledge, discipline,
              leadership, and holistic development.
            </p>
          </div>

          <div className="footer_column">
            <h3 className="footer_column_title">ABOUT THE INSTITUTION</h3>
            <p className="footer_contact_item">
              Thiraviyam College of Arts and Science for Women is committed
              to providing quality education and empowering students
              through academic excellence, values, and personal growth.
            </p>
          </div>

          <div className="footer_column">
            <h3 className="footer_column_title">GET IN TOUCH</h3>

            <p className="footer_contact_item">
              <MapPin
                size={17}
                weight="regular"
                className="footer_detail_icon"
              />
              <span>
                Kailasapatti, Periyakulam,
                <br />
                Theni District - 625 605,
                <br />
                Tamil Nadu, India.
              </span>
            </p>

            <a
              href="mailto:thiraviumgroupofinstitutions@gmail.com"
              className="footer_contact_item footer_email_link"
            >
              <EnvelopeSimple
                size={17}
                weight="regular"
                className="footer_detail_icon"
              />
              <span>thiraviumgroupofinstitutions@gmail.com</span>
            </a>
          </div>
        </div>

        <div className="footer_bottom_bar">
          <div className="footer_copyright">
            <Copyright size={15} weight="regular" />
            <p>
              {currentYear} Thiraviyam College of Arts and Science for
              Women. All Rights Reserved.
            </p>
          </div>

          <p className="footer_bottom_note">
            BUILT ON KNOWLEDGE. DRIVEN BY PURPOSE.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
