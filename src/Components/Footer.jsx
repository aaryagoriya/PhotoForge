import React from "react";
import styled from "styled-components";
import { Routes, Route } from "react-router-dom";

const Footer = () => {
  return (
    <Wrapper>
      <footer className="footer-container">

      <div className="footer-content">

       
        <div className="footer-left">
          <h2 className="footer-logo">PhotoForge</h2>
          <div className="footer-divider"></div>
        </div>

       
        <div className="footer-columns">

          <div className="footer-col">
            <h3>Quick Navigation</h3>
            <p>Home</p>
            <p>Explore</p>
            <p>Community</p>
            <p>Leaderboard</p>
            <p>Upload</p>
          </div>

          <div className="footer-col">
            <h3>About Photoforge</h3>
            <p>About Photoforge</p>
            <p>How It Works</p>
            <p>Mission & Vision</p>
            <p>For Photographers</p>
            <p>For Brands / Collaborators</p>
          </div>

          <div className="footer-col">
            <h3>Legal & Copyright</h3>
            <p>Copyright Policy</p>
            <p>Terms & Conditions</p>
            <p>Privacy Policy</p>
            <p>Licensing & Usage Rights</p>
            <p>Security & Data Protection</p>
          </div>

          <div className="footer-col">
            <h3>Socials</h3>

            <div className="footer-social">
              <img src='./img/instagram.svg' alt="Instagram" />
              <span>Instagram</span>
            </div>

            <div className="footer-social">
              <img src='./img/mail.svg' alt="Mail" />
              <span>Mail</span>
            </div>
          </div>
        </div>
      </div>

      
      <p className="footer-bottom">
        © 2025 <strong>PhotoForge.</strong> All rights reserved.
      </p>

    </footer>
    </Wrapper>
  );
};

const Wrapper = styled.footer`
*{
  margin: 0;
  padding: 0;
  font-family: General Sans;
}
.footer-container {
  padding: 50px 40px;
  background: white;
  display: flex;
  flex-direction: column;
  align-items: center;
}


.footer-content {
  width: 100%;
  max-width: 1400px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 60px;
}


.footer-left {
  display: flex;
  align-items: center;
  gap: 25px;
}

.footer-logo {
  font-size: 40px;
  font-weight: 700;
  color: #6a00ff;
}


.footer-divider {
  width: 2px;
  height: 220px;   
  background: #bdbdbd;
}


.footer-columns {
  display: flex;
  justify-content: center;
  gap: 70px;
  flex-wrap: wrap;
}

.footer-col {
  text-align: left;
}

.footer-col h3 {
  font-size: 20px;
  font-weight: 700;
  color: #6a00ff;
  margin-bottom: 12px;
}

.footer-col p {
  margin: 7px 0;
  font-size: 16px;
  color: #000;
  text-align: center;
}


.footer-social {
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 8px 0;
}

.footer-social img {
  width: 22px;
  height: 22px;
}


.footer-bottom {
  margin-top: 25px;
  font-size: 15px;
  text-align: center;
  opacity: 0.8;
}

/* ALL */
@media (max-width: 1100px) {
  .footer-divider {
    display: none;
  }

  .footer-content {
    flex-direction: column;
  }
}

`;

export default Footer;