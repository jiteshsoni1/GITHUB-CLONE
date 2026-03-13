import React from "react";
import { Link } from "react-router-dom";
import "./navbar.css";

const Navbar = () => {
  return (

<div class="continer">
  <nav class="navbar navbar-expand-lg navbar-light github-navbar">
    <Link to="/">
    <img
      src="https://www.github.com/images/modules/logos_page/GitHub-Mark.png"
      alt="GitHub Logo"/>
    </Link>
     <a class="navbar-brand" href="#">GitHUb</a>
    <input type="text" name="Search" placeholder="Search Github" id="one"/>
    <input type="text" placeholder="  + -"id="two"/>
    <Link to="/profile">
    <img
      src="https://www.github.com/images/modules/logos_page/GitHub-Mark.png"
      alt="GitHub Logo"/>
    </Link>
    <div class="line"></div>
  </nav>
</div>



    // <nav className="container">
    //   <Link to="/">
    //     <div >
    //       <img
    //         src="https://www.github.com/images/modules/logos_page/GitHub-Mark.png"
    //         alt="GitHub Logo"
    //       />
    //       <h3>GitHub</h3>
    //     </div>
    //   </Link>
    //   <div>
    //     <Link to="/create">
    //       <p>Create a Repository</p>
    //     </Link>
    //     <Link to="/profile">
    //       <p>Profile</p>
    //     </Link>
    //   </div>
    // </nav>
  );
};

export default Navbar;