import React from "react";
import rajasthan from "../../images/Rajasthani Musicians Showpiece Set.jpg";
import logo from "../../images/ShilpoKotha-removebg-preview.png";
import { Link } from "react-router-dom";
import ContactUs from "../ContactUs";
import Home from "../Home";
const ProductPage = () => {
  return (
    <>
      <style>{`
        body {
            font-family: Arial, sans-serif;
            margin: 0;
            padding: 0;
            background-color: #fff;
        }
        .logo-section {
            text-align: center;
            padding: 2rem 1rem;
            background: #ffffff;
        }
        .logo-section img {
            max-width: 200px;
            height: auto;
        }
        .header {
            background-color: #6d4c41;
            color: white;
            padding: 2rem;
            text-align: center;
        }
        .header h1 {
            font-size: 2.5rem;
            margin-bottom: 0.5rem;
        }
        .header p {
            font-size: 1.1rem;
            opacity: 0.9;
        }
        .nav-bar {
            background-color: #6d4c41;
            color: white;
            padding: 1rem;
            text-align: center;
        }
        .nav-bar a {
            color: white;
            margin: 0 15px;
            text-decoration: none;
            font-size: 16px;
        }
        .nav-bar .support {
            float: right;
            font-size: 14px;
        }
        .container {
            display: flex;
            max-width: 1200px;
            margin: 20px auto;
            background-color: #fff;
            padding: 20px;
        }
        .product-image {
            width: 50%;
            text-align: left;
        }
        .product-image img {
            width: 100%;
            max-width: 600px; 
            height: auto;
            display: block;
            margin: 0 auto;
        }
        .product-details {
            padding-left: 20px;
        }
        .product-details h1 {
            font-size: 24px;
            color: #5c4033;
        }
        .product-details .price {
            font-size: 20px;
            color: #5c4033;
        }
        .product-details .original-price {
            text-decoration: line-through;
            color: #888;
        }
        .product-details .description {
            margin: 10px 0;
            color: #5c4033;
        }
        .product-details .color-options div {
            display: inline-block;
            width: 20px;
            height: 20px;
            margin: 5px;
            border: 1px solid #5c4033;
        }
        .product-details .size-options select {
            padding: 5px;
            border-color: #5c4033;
        }
        .product-details .quantity {
            margin: 10px 0;
            color: #5c4033;
        }
        .product-details button {
            padding: 10px 20px;
            margin: 5px 0;
            cursor: pointer;
            border: none;
            color: white;
        }
        .product-details .add-to-cart {
            background-color: #ee9b17;
        }
        .product-details .buy-now {
            background-color: #4caf50;
        }
        .reviews {
            margin-top: 20px;
        }
        .reviews .rating {
            color: #8d6e63;
        }
        .reviews .comment {
            margin: 10px 0;
            color: #5c4033;
        }
      `}</style>

      <div className="logo-section">
        <img src={logo} alt="Shilpokotha Logo" />
      </div>

      <div className="nav-bar">
       <Link to="/">Home</Link>
       <Link to="/About us">About</Link>
       <Link to="/ContactUs">Contact</Link>
         <a href="#">Blog</a>
        <div className="support">Support: +1-800-555-1234</div>
      </div>

      <div className="container">
        <div className="product-image">
          <img
            src={rajasthan}
            alt="Showpiece"
          />
        </div>

        <div className="product-details">
          <h1>
            Rajasthani Musicians Showpiece Set – Handcrafted Decorative
            Figurines
          </h1>
          <div className="price">
            <span className="original-price">Rs.450</span> Rs.300
          </div>
          <div className="description">
            Bring a touch of traditional charm to your home décor with this
            handcrafted Rajasthani musician showpiece set. It is made from
            premium-quality materials, this set features three beautifully
            designed figurines of folk musicians, each playing a different
            traditional instrument.
          </div>

          <div className="color-options">
            <div style={{ backgroundColor: "#f7e307" }}></div>
            <div style={{ backgroundColor: "red" }}></div>
            <div style={{ backgroundColor: "green" }}></div>
          </div>

          <div className="size-options">
            <select>
              <option value="s">S</option>
              <option value="m">M</option>
              <option value="l">L</option>
            </select>
          </div>

          <div className="quantity">
            Quantity: <button>-</button> 1 <button>+</button>
          </div>

          <a href="/add-to-cart" style={{ textDecoration: "none" }}>
            <button className="add-to-cart">Add to Cart</button>
          </a>
           <Link to="/ContactUs" style={{ textDecoration: "none" }}>
  <button className="buy-now" style={{ marginLeft: "10px" }}>Contact To Buy</button>
</Link>

          <div>SKU: GHT9E4MAA</div>
          <div>Category: Shpw-piece</div>
          <div>Share: [Facebook] [Twitter] [Pinterest] [Email]</div>
        </div>
      </div>

      <div className="reviews">
        <div className="rating">4.8 ★★★★★ (5 reviews)</div>
        <div className="comment">
          <strong>Rohigt Dey</strong> - 5 stars - 1 month ago
          <br />
          Absolutely love these vibrant figurines! The colors are so rich, and
          the craftsmanship is top-notch. They add a beautiful cultural touch to
          my living room, and the attention to detail is impressive. Highly
          recommend for anyone looking to spice up their decor!
        </div>
        <div className="comment">
          <strong>Mukul Saha</strong> - 4 stars - 2 months ago
          <br />
          These statues are a delightful addition to my home! The hand-painted
          designs are unique, and they bring a cheerful vibe to my shelf. One of
          them wobbled a bit at first, but a little adjustment fixed it. Great
          value for the artistry!
        </div>
      </div>
    </>
  );
};

export default ProductPage;