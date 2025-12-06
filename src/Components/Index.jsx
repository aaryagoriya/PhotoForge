import React from "react";
import styled from "styled-components";
import { Routes, Route } from "react-router-dom";


const Navbar = () => {
  return (
    <Wrapper>
      <div className="main-sec">

      
      <section className="main-section">
        <div className="content">
          <h1>Protect Your Photos. Keep Them Beautiful.</h1>
          <p>
            Photoforge gives photographers automatic copyright protection
            without using visible watermarks.
          </p>

          <div className="button-sec">
            <button className="btn learn">Learn More</button>
            <button className="btn start">Get Started</button>
          </div>
        </div>
      </section>

      
      <section className="second">

      
      <h2 className="card-title">Why Photoforge?</h2>

      
      <div className="main-cards">

        <div className="card">
          <h3>Legal Protection Made Simple</h3>
          <p>
            Photoforge makes protecting your photography effortless and watermark-free.
            The moment you upload an image, the platform automatically secures your
            copyright, ensuring your work is legally protected while staying visually
            clean and professional. Designed for photographers and enthusiasts,
            Photoforge empowers you to share, showcase, and publish your photos with
            confidence, without worrying about unauthorized use or misuse.
          </p>
        </div>

        <div className="card">
          <h3>True-to-Original Photos</h3>
          <p>
            Photoforge makes protecting your photography effortless and watermark-free.
            The moment you upload an image, the platform automatically secures your
            copyright, ensuring your work is legally protected while staying visually
            clean and professional. Designed for photographers and enthusiasts,
            Photoforge empowers you to share, showcase, and publish your photos with
            confidence, without worrying about unauthorized use or misuse.
          </p>
        </div>

        <div className="card">
          <h3>Cross-Platform Ready</h3>
          <p>
            Photoforge makes protecting your photography effortless and watermark-free.
            The moment you upload an image, the platform automatically secures your
            copyright, ensuring your work is legally protected while staying visually
            clean and professional. Designed for photographers and enthusiasts,
            Photoforge empowers you to share, showcase, and publish your photos with
            confidence, without worrying about unauthorized use or misuse.
          </p>
        </div>

      </div>
    </section>
    </div>
    </Wrapper>
  );
};

const Wrapper = styled.div`
*{
  margin: 0;
  padding: 0;
  font-family: General Sans;
}

.main-section {
  background: url("./img/bg.jpg");
  background-size: cover;
  background-position: center;
  height: 90vh;
  display: flex;
  justify-content: center;
  align-items: center;
  text-align: center;
  padding: 0 20px;
  color: white;
}

.content {
  max-width: 800px;
}

.content h1 {
  font-size: 42px;
  font-weight: 700;
  margin-bottom: 15px;
}

.content p {
  font-size: 18px;
  opacity: 0.9;
  margin-bottom: 30px;
}


.button-sec {
  display: flex;
  justify-content: center;
  gap: 20px;
}

.btn {
  padding: 12px 30px;
  font-size: 16px;
  border-radius: 25px;
  border: none;
  cursor: pointer;
  transition: 0.3s ease;
}

.learn {
  background: #fff;
  color: #4c00ff;
}

.start {
  background: #6a00ff;
  color: white;
}

.btn:hover {
  opacity: 0.85;
}


.second {
  padding: 70px 30px;
  text-align: center;
  background-color: #F8F8FF;
}


.card-title {
  font-size: 32px;
  font-weight: 700;
  margin-bottom: 10px;
}

.main-cards {
  display: flex;
  justify-content: center;
  gap: 30px;
  flex-wrap: wrap;
}

.card {
  width: 330px;
  background: #5b08d5;
  padding: 30px 25px;
  border-radius: 18px;
  color: white;
  text-align: left;
  line-height: 1.5;
}

.card h3 {
  font-size: 20px;
  margin-bottom: 15px;
  font-weight: 600;
  text-align: center;
}

.card p {
  font-size: 15px;
  opacity: 0.95;
  text-align: center;
}

/* RESPONSIVE */
@media (max-width: 900px) {
  .card {
    width: 90%;
  }
}


@media (max-width: 768px) {
  .hero-content h1 {
    font-size: 32px;
  }

  .card {
    width: 90%;
  }
}

`;

export default Navbar;