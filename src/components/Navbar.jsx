function Navbar() {
  const menuItems = [
    { name: "Home", link: "#home" },
    { name: "Portfolio", link: "#portfolio" },
    { name: "Contact", link: "#contact" },
    { name: "About Us & Our Services", link: "#about" },
  ];

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <h2>DAM STUDIOS</h2>
      </div>

      <ul>
        {menuItems.map((item) => (
          <li key={item.name}>
            <a href={item.link}>{item.name}</a>
          </li>
        ))}
      </ul>

      <button
        type="button"
        onClick={() =>
          document.getElementById("contact")?.scrollIntoView({
            behavior: "smooth",
          })
        }
      >
        Book a Session
      </button>
    </nav>
  );
}

export default Navbar;
