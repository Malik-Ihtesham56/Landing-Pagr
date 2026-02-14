import React from "react";
import shoeImage from "../assets/shoe_image.svg";
import filpCart from "../assets/flipkart-icon.svg";
import amazon from "../assets/amazon-icon.svg";
import "./content.css";

function content() {
  return (
    <>
      <div className="container">
        <div className="content">
          <h1>YOUR FEET DESERVE THE BEST</h1>
          <p>
            YOUR FEET DESERVE THE BEST AND WE’RE HERE TO HELP YOU WITH OUR
            SHOES.YOUR FEET DESERVE THE BEST AND WE’RE HERE TO HELP YOU WITH OUR
            SHOES.
          </p>
          <a href="https://www.flipkart.com/nike-revolution-6-running-shoes-men/p/itmb0e3e4cba01d9"><button className="btn1">Shop Now</button></a> 
          <a href="https://www.amazon.com/nike-revolution-6/s?k=nike+revolution+6"><button className="btn2">Category</button></a> 
        </div>
        <div className="image">
          <img src={shoeImage} alt="ShoeImage" />
        </div>
      </div>
      <div className="info">
        <p>Also Available On</p>
        <a href="https://www.flipkart.com/nike-revolution-6-running-shoes-men/p/itmb0e3e4cba01d9">
          <img src={filpCart} alt="Flipkart" />
        </a>
        <a href="https://www.amazon.com/nike-revolution-6/s?k=nike+revolution+6">
          <img src={amazon} alt="Amazon" />
        </a>
      </div>
    </>
  );
}

export default content;
