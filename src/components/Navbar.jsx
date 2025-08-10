import "./../style/Navbar.css";

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="logo">
        {/* <img src="" alt="" /> */}
        <h1 className="logoText">Basit Sawati</h1>
      </div>
      <div className="nav-left">
        <ul className="nav-links">
          <li>Home</li>
          <li>Services</li>
          <li>Gallery</li>
          <li>About Us</li>
          <li>Contact</li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
