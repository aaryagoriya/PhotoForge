import React from "react";
import styled from "styled-components";

const Navbar = () => {
    return (
        <Wrapper>
            <div>
                <div className="about-page">

                    <h1 className="about-title">About</h1>

                    <h2 className="about-subtitle">PhotoForge</h2>

                    <div className="about-text">
                        <p>
                            Photoforge is a modern web application designed for photographers and
                            visual creators who want to protect their work without using visible
                            watermarks. Built with a mobile-first approach, it will soon be
                            available on tablets and smartphones, giving creators an easy and
                            secure way to upload, manage, and showcase their photos.
                        </p>

                        <p>
                            Sharing images online can be risky, especially when it comes to
                            unauthorized use. Photoforge solves this problem by using an invisible
                            copyright-registration system. As soon as you upload a photo, the
                            platform automatically grants verified copyright ownership — keeping
                            your images legally protected while staying clean and visually
                            untouched.
                        </p>

                        <p>
                            Photoforge offers a dedicated space where your creativity stays pure
                            and your rights stay secure. Whether you’re a professional or a
                            passionate hobbyist, it empowers you to confidently share your work
                            without the fear of misuse. It’s simple, modern, and built for today’s
                            photography world.
                        </p>
                    </div>
                </div>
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

.about-page {
  text-align: center;
  padding: 60px 20px;
}

.about-title {
  font-size: 46px;
  font-weight: 800;
}

.about-subtitle {
  font-size: 38px;
  color: #6a00ff;
  margin-top: 10px;
  margin-bottom: 40px;
}

.about-text {
  max-width: 850px;
  margin: auto;
  font-size: 18px;
  line-height: 1.7;
  color: #000;
}

.about-text p {
  margin-bottom: 22px;
}
`;

export default Navbar;