import React from "react";
import "../assets/css/Portfolio.css";

import rainaImg from "../assets/images/raina.jpg";
import RainaHeader from "./RainaHeader";
import RainaFooter from "./RainaFooter";

const Portfolio = () => {
return (
  <>
    <RainaHeader />

    <div className="portfolio-card">
      <img src={rainaImg} alt="Suresh Raina" />
      <h2>Suresh Raina</h2>
      <p>India Team Match Winner</p>
      <p>Chennai Super kings</p>
    </div>
  </>
);

};

export default Portfolio;
