import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../services/api";
import { toast } from "react-toastify";
import fitness from "../assets/fitness.png";

function Login() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await API.post("/auth/login", formData);

      localStorage.setItem("token", res.data.token);

      toast.success("Login Successful");

      navigate("/dashboard");

    } catch (error) {
      toast.error(
        error.response?.data?.message || "Login Failed"
      );
    }
  };

  return (
  <div className="container-fluid">
    <div className="row vh-100">

      {/* Left Side */}

      <div
        className="col-md-6 d-none d-md-flex justify-content-center align-items-center"
        style={{
          background: "linear-gradient(135deg,#36D1DC,#5B86E5)"
        }}
      >
        <img
          src={fitness}
          alt="Fitness"
          className="img-fluid"
          style={{ width: "80%" }}
        />
      </div>

      {/* Right Side */}

      <div className="col-md-6 d-flex justify-content-center align-items-center">

        <div className="card shadow-lg border-0 p-5" style={{ width: "450px" }}>

          <h2 className="text-center text-primary mb-3">
            Fitness Tracker
          </h2>

          <p className="text-center text-muted mb-4">
            Login to continue
          </p>

          <form onSubmit={handleSubmit}>

  <div className="mb-3">
    <label className="form-label">Email</label>

    <input
      type="email"
      name="email"
      className="form-control"
      value={formData.email}
      onChange={handleChange}
      placeholder="Enter your email"
      required
    />
  </div>

  <div className="mb-3">
    <label className="form-label">Password</label>

    <input
      type={showPassword ? "text" : "password"}
      name="password"
      className="form-control"
      value={formData.password}
      onChange={handleChange}
      placeholder="Enter your password"
      required
    />
  </div>

  <div className="form-check mb-3">
    <input
      type="checkbox"
      className="form-check-input"
      id="showPassword"
      checked={showPassword}
      onChange={() => setShowPassword(!showPassword)}
    />

    <label
      className="form-check-label"
      htmlFor="showPassword"
    >
      Show Password
    </label>
  </div>

  <button
    type="submit"
    className="btn btn-primary w-100"
  >
    Login
  </button>

  <p className="text-center mt-3">
    Don't have an account?{" "}

    <Link to="/register">
      Register
    </Link>

  </p>

</form>

        </div>

      </div>

    </div>
  </div>
);
}

export default Login;