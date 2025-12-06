import React, { useState } from "react";
import styled from "styled-components";
import { Link } from "react-router-dom";

export default function Navbar() {
    const [open, setOpen] = useState(false);

    return (
        <Wrapper>
            <nav className="navbar">

                <div className="nav-logo">PhotoForge</div>

                <ul className="nav-links">
                    <li><Link to="/"><img src="./img/Home.svg" /><span>Home</span></Link></li>
                    <li><Link to="/explore"><img src="./img/Explore.svg" /><span>Explore</span></Link></li>
                    <li><Link to="/community"><img src="./img/Community.svg" /><span>Community</span></Link></li>
                    <li><Link to="/about"><img src="./img/About.svg" /><span>About</span></Link></li>
                </ul>

                <div className="nav-buttons">
                    <button className="btn-outline">Sign In</button>
                    <button className="btn-outline">Sign Up</button>
                </div>

                <img 
                    src="./img/menu.svg" 
                    className="bars-icon" 
                    onClick={() => setOpen(!open)}
                />

            </nav>

            {open && (
                <div className="mobile-menu">
                    <Link to="/" onClick={() => setOpen(false)}>Home</Link>
                    <Link to="/explore" onClick={() => setOpen(false)}>Explore</Link>
                    <Link to="/community" onClick={() => setOpen(false)}>Community</Link>
                    <Link to="/about" onClick={() => setOpen(false)}>About</Link>
                    <button className="btn-outline mobile-btn">Sign In</button>
                    <button className="btn-outline mobile-btn">Sign Up</button>
                </div>
            )}
        </Wrapper>
    );
}

const Wrapper = styled.div`
*{
  margin: 0;
  padding: 0;
  font-family: General Sans;
}

.navbar {
  width: 100%;
  padding: 18px 40px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: white;
  box-sizing: border-box;
}

.nav-logo {
  font-size: 26px;
  font-weight: 700;
  color: #6200ff;
}

.nav-links {
  display: flex;
  list-style: none;
  gap: 32px;
  align-items: center;
}

.nav-links li a {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 17px;
  cursor: pointer;
  color: #000;
  text-decoration: none;
  font-weight: 500;
}

.nav-links li img {
  width: 20px;
  height: 20px;
}

.nav-buttons {
  display: flex;
  align-items: center;
  gap: 18px;
}

.btn-outline {
  padding: 10px 26px;
  border-radius: 30px;
  border: 2px solid #6200ff;
  background: transparent;
  color: #000;
  font-size: 16px;
  cursor: pointer;
}

.btn-outline:hover {
  background: #6200ff;
  color: white;
}

.bars-icon {
  width: 32px;
  height: 32px;
  display: none;
  cursor: pointer;
}

@media (max-width: 900px) {
  .nav-links {
    display: none;
  }

  .nav-buttons {
    display: none;
  }

  .bars-icon {
    display: block;
  }
}

.mobile-menu {
  width: 100%;
  display: flex;
  flex-direction: column;
  background: #fff;
  padding: 20px;
  gap: 20px;
}

.mobile-menu a {
  color: #000;
  text-decoration: none;
  font-size: 20px;
  font-weight: 500;
  text-align: center;
}

.mobile-btn {
  width: 60%;
  align-self: center;
  padding: 8px 18px;
  font-size: 15px;
  border-radius: 30px;
}

`;
