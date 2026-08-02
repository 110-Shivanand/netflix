import { useNavigate, Link } from "react-router-dom";

const Header = () => {
  const navigate = useNavigate();

  const clickHandler = (e) => {
    e.preventDefault();
    navigate('/login');
  }

  return(
    <header className="topNav">
      <nav className="navbar navbar-expand-md navbar-dark">
        <div className="container-fluid">
          <Link className="navbar-brand" to="/">
            <img className="nav__logo" src="https://www.freepnglogos.com/uploads/netflix-logo-0.png" alt="" />
          </Link>
          
          <div className="navbar">
  <form
    className="d-flex align-items-center"
    role="search"
    style={{
      gap: "12px",
    }}
  >
    <select
      style={{
        padding: "8px 14px",
        borderRadius: "4px",
        border: "1px solid rgba(255,255,255,0.4)",
        backgroundColor: "rgba(0,0,0,0.7)",
        color: "#fff",
        fontSize: "14px",
        cursor: "pointer",
        outline: "none",
      }}
    >
      <option>English</option>
      <option>Hindi</option>
    </select>

    <button
      className="btn"
      onClick={clickHandler}
      style={{
        backgroundColor: "#E50914",
        color: "#fff",
        border: "none",
        padding: "8px 18px",
        borderRadius: "4px",
        fontWeight: "600",
        fontSize: "14px",
        cursor: "pointer",
        transition: "0.3s ease",
      }}
      onMouseOver={(e) => (e.target.style.backgroundColor = "#C11119")}
      onMouseOut={(e) => (e.target.style.backgroundColor = "#E50914")}
    >
      Sign In
    </button>
  </form>
</div>
        </div>
      </nav>
    </header>
  )
}

export default Header;