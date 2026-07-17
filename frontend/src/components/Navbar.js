import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  const token = localStorage.getItem("token");

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary">
      <div className="container">

        <Link className="navbar-brand" to="/">
          Fitness Tracker
        </Link>

        <div className="ms-auto">

          {!token ? (
            <>
              <Link className="btn btn-light me-2" to="/login">
                Login
              </Link>

              <Link className="btn btn-warning" to="/register">
                Register
              </Link>
            </>
          ) : (
            <button className="btn btn-danger" onClick={logout}>
              Logout
            </button>
          )}

        </div>
      </div>
    </nav>
  );
}

export default Navbar;