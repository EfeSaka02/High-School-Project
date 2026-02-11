const Footer = () => {
  const currentYear = new Date().getFullYear();
  return (
    <footer
      className="py-4 text-center text-white"
      style={{
        background: "#1a1a1a",
        borderTop: "1px solid rgba(255, 255, 255, 0.1)",
      }}
    >
      <p className="mb-0" style={{ fontSize: "0.9rem", color: "#aaa" }}>
        © Copyright 2023 - {currentYear} | Designed & Managed by GLP Software
        House
        <br />
      </p>
    </footer>
  );
};

export default Footer;
