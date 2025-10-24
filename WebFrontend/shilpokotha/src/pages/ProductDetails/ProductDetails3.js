import React from "react";
import saari from "../../images/saari4.jpg";
import logo from "../../images/ShilpoKotha-removebg-preview.png";
import { Link } from "react-router-dom";
import ContactUs from "../ContactUs";
import Home from "../Home";

const ProductPage = () => {
  return (
    <div>
      {/* CSS inside JSX */}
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
        .nav-bar {
          background-color: #6d4c41;
          color: white;
          padding: 1rem;
          text-align: center;
          position: relative;
        }
        .nav-bar a {
          color: white;
          margin: 0 15px;
          text-decoration: none;
          font-size: 16px;
        }
        .nav-bar .support {
          position: absolute;
          right: 20px;
          top: 50%;
          transform: translateY(-50%);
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
          margin-right: 8px;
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
          max-width: 1200px;
          margin: 20px auto;
          padding: 20px;
        }
        .reviews .rating {
          color: #8d6e63;
          font-weight: bold;
        }
        .reviews .comment {
          margin: 10px 0;
          color: #5c4033;
        }
      `}</style>

      <div className="logo-section">
        <img src={logo}  />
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
          <img src={saari} alt="Product 3" />
        </div>

        <div className="product-details">
          <h1>Handcrafted Mithila Kantha Saree</h1>
          <div className="price">
            <span className="original-price">Rs.2500</span> Rs.2000
          </div>

          <div className="description">
            This exquisite saree showcases the traditional Mithila art form from
            Bihar, India, hand-embroidered with intricate Kantha stitching.
            Crafted from fine white cotton, it features a central design of a
            woman in a boat, surrounded by vibrant floral and geometric patterns
            in shades of orange, pink, green, and yellow. The borders are adorned
            with detailed motifs of trees, birds, and abstract shapes, reflecting
            rural life and nature. The lightweight fabric and eco-friendly dyes
            make it perfect for both casual and festive wear, with slight
            variations in design adding to its unique, artisanal appeal.
          </div>

          <div className="color-options">
            <div style={{ backgroundColor: "whitesmoke" }}></div>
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
          <div>Category: Show-piece</div>
          <div>Share: [Facebook] [Twitter] [Pinterest] [Email]</div>
        </div>
      </div>

      <div className="reviews">
        <div className="rating">4.8 ★★★★★ (5 reviews)</div>

        <div className="comment">
          <strong>Rukmini Sen</strong> - 5 stars - 1 month ago
          <br />
          Absolutely love the craftsmanship of this saree! The floral patterns
          and the central boat design are unique, though the fabric felt a bit
          delicate at first. Perfect for special occasions with a traditional
          touch!
        </div>

        <div className="comment">
          <strong>Arunima Saha</strong> - 4 stars - 2 months ago
          <br />
          This Mithila Kantha saree is a masterpiece! The embroidery is so
          detailed and the colors are stunning. It feels light and comfortable
          to wear, and I got so many compliments at the event. Definitely worth
          every penny!
        </div>
      </div>
    </div>
  );
};

export default ProductPage;