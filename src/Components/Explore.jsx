import React from "react";
import styled from "styled-components";

const Navbar = () => {
    return (
        <Wrapper>
            <div class="explore-page">
                <h1 class="explore-title">Explore</h1>
                <div class="explore-search"></div>
                <div class="explore-grid">

                    <div class="explore-card">
                        <img src="./img/img1.png" class="explore-img" />
                        <div class="explore-info">
                            <p class="explore-user">@LensVoyager</p>

                            <div class="explore-location">
                                <img src="./img/map.png" alt="" />
                                <span>Auckland</span>
                            </div>

                            <div class="explore-actions">
                                <img src="./img/like.png" />
                                <img src="./img/interest.png" />
                            </div>
                        </div>
                    </div>

                  
                    <div class="explore-card">
                        <img src="./img/img2.png" class="explore-img" />
                        <div class="explore-info">
                            <p class="explore-user">@LensVoyager</p>

                            <div class="explore-location">
                                <img src="./img/map.png" alt="" />
                                <span>Auckland</span>
                            </div>

                            <div class="explore-actions">
                                <img src="./img/like.png" />
                                <img src="./img/interest.png" />
                            </div>
                        </div>
                    </div>


                    <div class="explore-card">
                        <img src="./img/img3.png" class="explore-img" />
                        <div class="explore-info">
                            <p class="explore-user">@LensVoyager</p>

                            <div class="explore-location">
                                <img src="./img/map.png" alt="" />
                                <span>Auckland</span>
                            </div>

                            <div class="explore-actions">
                                <img src="./img/like.png" />
                                <img src="./img/interest.png" />
                            </div>
                        </div>
                    </div>


                    <div class="explore-card">
                        <img src="./img/img4.png" class="explore-img" />
                        <div class="explore-info">
                            <p class="explore-user">@LensVoyager</p>

                            <div class="explore-location">
                                <img src="./img/map.png" alt="" />
                                <span>Auckland</span>
                            </div>

                            <div class="explore-actions">
                                <img src="./img/like.png" />
                                <img src="./img/interest.png" />
                            </div>
                        </div>
                    </div>


                    <div class="explore-card">
                        <img src="./img/img5.png" class="explore-img" />
                        <div class="explore-info">
                            <p class="explore-user">@LensVoyager</p>

                            <div class="explore-location">
                                <img src="./img/map.png" alt="" />
                                <span>Auckland</span>
                            </div>

                            <div class="explore-actions">
                                <img src="./img/like.png" />
                                <img src="./img/interest.png" />
                            </div>
                        </div>
                    </div>

                    <div class="explore-card">
                        <img src="./img/img6.png" class="explore-img" />
                        <div class="explore-info">
                            <p class="explore-user">@LensVoyager</p>

                            <div class="explore-location">
                                <img src="./img/map.png" alt="" />
                                <span>Auckland</span>
                            </div>

                            <div class="explore-actions">
                                <img src="./img/like.png" />
                                <img src="./img/interest.png" />
                            </div>
                        </div>
                    </div>

                    <div class="explore-card">
                        <img src="./img/img7.png" class="explore-img" />
                        <div class="explore-info">
                            <p class="explore-user">@LensVoyager</p>

                            <div class="explore-location">
                                <img src="./img/map.png" alt="" />
                                <span>Auckland</span>
                            </div>

                            <div class="explore-actions">
                                <img src="./img/like.png" />
                                <img src="./img/interest.png" />
                            </div>
                        </div>
                    </div>

                    <div class="explore-card">
                        <img src="./img/img8.png" class="explore-img" />
                        <div class="explore-info">
                            <p class="explore-user">@LensVoyager</p>

                            <div class="explore-location">
                                <img src="./img/map.png" alt="" />
                                <span>Auckland</span>
                            </div>

                            <div class="explore-actions">
                                <img src="./img/like.png" />
                                <img src="./img/interest.png" />
                            </div>
                        </div>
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


.explore-page {
  width: 100%;
  background: #f6f4ff; 
  padding-bottom: 60px;
}


.explore-title {
  text-align: center;
  margin-top: 40px;
  font-size: 38px;
  font-weight: 700;
  color: #000;
}


.explore-search {
  width: 80%;
  max-width: 900px;
  height: 45px;
  background: white;
  border-radius: 30px;
  margin: 25px auto 40px auto;
}


.explore-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  width: 90%;
  max-width: 1300px;
  margin: 0 auto;
  gap: 35px;
}


.explore-card {
  background: white;
  overflow: hidden;
  box-shadow: 0px 1px 4px rgba(0,0,0,0.1);
}


.explore-img {
  width: 100%;
  height: 170px;
  object-fit: cover;
}


.explore-info {
  padding: 10px 12px;
}

.explore-user {
  font-weight: 600;
  margin-bottom: 8px;
  font-size: 14px;
}

.explore-location {
  display: flex;
  align-items: center;
  gap: 6px;
  opacity: 0.8;
  font-size: 14px;
  margin-bottom: 10px;
}

.explore-location img {
  width: 16px;
}


.explore-actions {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
}

.action img {
  width: 20px;
  cursor: pointer;
}


/* Tablet */
@media (max-width: 900px) {
  .explore-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

/* Mobile */
@media (max-width: 550px) {
  .explore-grid {
    grid-template-columns: repeat(1, 1fr);
  }
}
`;

export default Navbar;