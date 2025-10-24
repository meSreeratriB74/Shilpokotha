import bet from "../../images/Bet1.jpg";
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
              <img src={bet} alt="Product 6" />
                    </div>
        <div className="product-details">
          <h1>Handwoven Bamboo and Rattan Storage Basket Collection</h1>
          <div className="price">
            <span className="original-price">Rs.200</span> Rs.150
          </div>
          <div className="description">
            This charming collection features a variety of handwoven baskets
            crafted from natural bamboo and rattan, perfect for stylish storage
            or decor. The set includes baskets in assorted shapes and sizes,
            ranging from cylindrical to rounded designs, with some featuring
            black and white geometric patterns and others showcasing a natural
            tan finish. Each basket is designed with sturdy handles or open
            weaves, ideal for organizing items in living rooms, bedrooms, or
            patios. The eco-friendly materials and artisanal craftsmanship add a
            rustic, bohemian touch to any space.
          </div>
          <div className="color-options">
            <div style={{ backgroundColor: "beige" }}></div>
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
          <strong>Rick Banerjee</strong> - 5 stars - 1 month ago
          <br />
          These bamboo baskets are a game-changer for my home! The different
          sizes are so versatile, and the black-and-white patterns look amazing.
          They’re sturdy and add a cozy vibe to my decor. Highly recommend!
        </div>
        <div className="comment">
          <strong>Kakuli Dutta</strong> - 4 stars - 2 months ago
          <br />
          Love the natural look of this basket collection! The weaving is
          beautifully done, and they hold a lot more than I expected. The tan
          ones blend perfectly with my room, though the handles could be a bit
          stronger. Great value!
        </div>
      </div>
    </div>
  );
};

export default ProductPage;