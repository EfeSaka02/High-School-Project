import React from "react";

const navStyle = {
  backgroundColor: "#2563eb",
  padding: "10px 20px",
  margin: "0",
  boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
  position: "sticky",
  top: 0,
  zIndex: 1000,
  width: "100%",
};

const linkStyle = {
  color: "white",
  textDecoration: "none",
  fontWeight: "500",
  padding: "8px 16px",
  borderRadius: "4px",
  transition: "background-color 0.3s ease",
  margin: "0 15px",
  fontSize: "16px",
};

const Navbar = () => {
  return (
    <>
      <nav style={navStyle}>
        <img src="images/images copy.png" alt="Lo" width="40px" height="40px" />
        <a
          href="/"
          style={linkStyle}
          onMouseEnter={(e) =>
            (e.target.style.backgroundColor = "rgba(255,255,255,0.1)")
          }
          onMouseLeave={(e) => (e.target.style.backgroundColor = "transparent")}
        >
          Home Page
        </a>
        <a
          href="/about"
          style={linkStyle}
          onMouseEnter={(e) =>
            (e.target.style.backgroundColor = "rgba(255,255,255,0.1)")
          }
          onMouseLeave={(e) => (e.target.style.backgroundColor = "transparent")}
        >
          About Us
        </a>
        <a
          href="/news"
          style={linkStyle}
          onMouseEnter={(e) =>
            (e.target.style.backgroundColor = "rgba(255,255,255,0.1")
          }
          onMouseLeave={(e) => (e.target.style.backgroundColor = "transparent")}
        >
          News
        </a>
        <a
          href="/gallery"
          style={linkStyle}
          onMouseEnter={(e) =>
            (e.target.style.backgroundColor = "rgba(255,255,255,0.1")
          }
          onMouseLeave={(e) => (e.target.style.backgroundColor = "transparent")}
        >
          Gallery
        </a>
        <a
          href="/contact"
          style={linkStyle}
          onMouseEnter={(e) =>
            (e.target.style.backgroundColor = "rgba(255,255,255,0.1")
          }
          onMouseLeave={(e) => (e.target.style.backgroundColor = "transparent")}
        >
          Contact
        </a>
      </nav>
    </>
  );
};

export default Navbar;
