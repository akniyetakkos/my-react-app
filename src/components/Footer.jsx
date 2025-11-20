import React from "react";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        {/* Левая часть */}
        <div className="footer-left">
          <h2 className="footer-title">ColorMatch AI</h2>
          <p>Customer Service: hello@colormatchai.com</p>
          <p>Wholesale Inquiry: sales@colormatchai.com</p>
          <p className="footer-desc">
            Whatever touches the skin must be pure. Let us deliver you the
            untouched nature and its purity to your skin, to help you discover
            your best skin.
          </p>
        </div>

        {/* Правая часть */}
        <div className="footer-right">
          <div className="subscribe">
            <p>Subscribe to our emails</p>
            <div className="subscribe-box">
              <input type="email" placeholder="Email" />
              <button>Subscribe</button>
            </div>
          </div>

          <div className="company-info">
            <p>Craver Corporation</p>
            <p>CEO: Juhyck Cheun</p>
            <p>
              Company Location: 11th–12th Floor, Gangnam N Tower, 129 Teheran-ro,
              Gangnam-gu, Seoul, Republic of Korea
            </p>
            <p>Company Registration Number: 261-81-14845</p>
            <p className="store">
              FLAGSHIP STORE<br />
              29, Myeongdong 6-gil, Jung-gu, Seoul, Republic of Korea
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
