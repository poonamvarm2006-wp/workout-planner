import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../services/api";
import { toast } from "react-toastify";
import fitness from "../assets/fitness.png";

function Register() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
    role: "Admin",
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

    if (formData.password !== formData.confirmPassword) {
      toast.warning("Password and Confirm Password do not match");
      return;
    }

    try {
      const data = {
        fullName: formData.fullName,
        email: formData.email,
        password: formData.password,
        role: formData.role,
      };

      const res = await API.post("/auth/register", data);

      toast.success(res.data.message || "Registration Successful");

      navigate("/login");

    } catch (error) {
      toast.error(
        error.response?.data?.message || "Registration Failed"
      );
    }
  };

  return (
  <div className="container-fluid">

    <div className="row vh-100">

      <div
        className="col-md-6 d-none d-md-flex justify-content-center align-items-center"
        style={{
          background: "linear-gradient(135deg,#11998e,#38ef7d)"
        }}
      >
        <img
          src={fitness}
          alt="Fitness"
          className="img-fluid"
          style={{ width: "80%" }}
        />
      </div>

      <div className="col-md-6 d-flex justify-content-center align-items-center">

        <div
          className="card shadow-lg border-0 p-5"
          style={{ width: "450px" }}
        >

          <h2 className="text-center text-success">
            Create Account
          </h2>

          <p className="text-center text-muted mb-4">
            Join Fitness Tracker
          </p>

          <form onSubmit={handleSubmit}>

  <div className="mb-3">
    <label className="form-label">Full Name</label>

    <input
      type="text"
      className="form-control"
      name="fullName"
      value={formData.fullName}
      onChange={handleChange}
      placeholder="Enter your full name"
      required
    />
  </div>

  <div className="mb-3">
    <label className="form-label">Email</label>

    <input
      type="email"
      className="form-control"
      name="email"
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
      className="form-control"
      name="password"
      value={formData.password}
      onChange={handleChange}
      placeholder="Enter password"
      required
    />
  </div>

  <div className="mb-3">
    <label className="form-label">Confirm Password</label>

    <input
      type={showPassword ? "text" : "password"}
      className="form-control"
      name="confirmPassword"
      value={formData.confirmPassword}
      onChange={handleChange}
      placeholder="Confirm password"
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
    className="btn btn-success w-100"
  >
    Register
  </button>

  <p className="text-center mt-3">
    Already have an account?{" "}
    <Link to="/login">
      Login
    </Link>
  </p>

</form>

        </div>

      </div>

    </div>

  </div>
);
}

export default Register;