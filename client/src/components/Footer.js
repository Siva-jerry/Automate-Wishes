import React from "react";

function Footer() {
  return (
    <footer className="footer">
      <span>
        &copy; {new Date().getFullYear()} Automate Wishes &mdash; Designed with{" "}
        <span style={{ color: "#45d6ff" }}>♥</span>
      </span>
    </footer>
  );
}

export default Footer;

/* ---- Add to style.css or a new Footer.css ---- */
.footer {
  text-align: center;
  padding: 1.5rem;
  background: linear-gradient(90deg, #232526, #3e71b8 60%, #4fd1c5 98%);
  color: #fff;
  font-size: 1.1rem;
  letter-spacing: 1px;
  border-radius: 0 0 14px 14px;
  margin: 2rem 1rem 0 1rem;
  box-shadow: 0 1px 16px #1114;
}