import React from "react";
import ornament from "../../images/ornaments1.jpg"
import logo from "../../images/ShilpoKotha-removebg-preview.png";
import { Link } from "react-router-dom";
import ContactUs from "../ContactUs";
import Home from "../Home";

const ProductPage = () => {
  return (
    <div>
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
            width: 100%;
            text-align: left;
        }
        .product-image img {
            width: 100%;
            max-width: 400px;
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
        <a href="#">Shop</a>
        <Link to="/About us">About</Link>
        <Link to="/ContactUs">Contact</Link>
        <a href="#">Blog</a>
        <div className="support">Support: +1-800-555-1234</div>
      </div>

      <div className="container">
        <div className="product-image">
          <img
            src={ornament}
            alt="Bohemian saling Bag"
          />
        </div>

        <div className="product-details">
          <h1>Handcrafted Cowrie Shell Necklace and Earring Set</h1>
          <div className="price">
            <span className="original-price">Rs.300</span> Rs.250
          </div>
          <div className="description">
            This striking jewelry set features a handcrafted necklace and
            matching earrings, blending traditional craftsmanship with vibrant
            design. The necklace is crafted with a red and white braided thread
            base, adorned with clusters of white cowrie shells arranged in a
            floral pattern at the centerpiece. Accented with silver-toned beads,
            charms, and dangling bells, it exudes a bohemian charm. The matching
            earrings mirror the design with smaller cowrie shell clusters and
            red pom-pom detailing, perfect for adding a bold yet elegant touch
            to ethnic or festive attire.
          </div>

          <div className="color-options">
            <div style={{ backgroundColor: "red" }}></div>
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
          <strong>Rina shaw</strong> - 5 stars - 1 month ago
          <br />
          This cowrie shell set is stunning! The red and white combination is so
          vibrant, and the shells give it a unique texture. The bells add a fun
          jingle, though they can be a bit loud in quiet settings. Perfect for
          special occasions
        </div>
        <div className="comment">
          <strong>Rupali Debnath</strong> - 4 stars - 2 months ago
          <br />
          Absolutely love this necklace and earring set! The craftsmanship is
          incredible, and the cowrie shells feel authentic. It’s lightweight
          despite the details, and the red pom-poms make it pop. A must-have for
          any jewelry collection!
        </div>
      </div>
    </div>
  );
};

export default ProductPage;