import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import API from "../services/api";
import { toast } from "react-toastify";

function Profile() {
  const [user, setUser] = useState({
    fullName: "",
    email: "",
    role: "",
  });

  useEffect(() => {
    getProfile();
  }, []);

  const getProfile = async () => {
    try {
      const res = await API.get("/auth/profile");

      setUser({
        fullName: res.data.user.fullName,
        email: res.data.user.email,
        role: res.data.user.role,
      });

    } catch (error) {
      toast.error("Unable to load profile");
    }
  };

  const handleChange = (e) => {
    setUser({
      ...user,
      [e.target.name]: e.target.value,
    });
  };

  const updateProfile = async (e) => {
    e.preventDefault();

    try {
      const res = await API.put("/auth/profile", user);

      toast.success(res.data.message || "Profile Updated");

    } catch (error) {
      toast.error(error.response?.data?.message || "Update Failed");
    }
  };

  return (
    <div className="d-flex">

      <Sidebar />

      <div className="flex-grow-1">

        <Header />

        <div className="container mt-4">

          <div className="card shadow p-4">

            <h2>Edit Profile</h2>

            <form onSubmit={updateProfile}>

              <div className="mb-3">

                <label>Full Name</label>

                <input
                  type="text"
                  name="fullName"
                  className="form-control"
                  value={user.fullName}
                  onChange={handleChange}
                />

              </div>

              <div className="mb-3">

                <label>Email</label>

                <input
                  type="email"
                  name="email"
                  className="form-control"
                  value={user.email}
                  onChange={handleChange}
                />

              </div>

              <div className="mb-3">

                <label>Role</label>

                <input
                  type="text"
                  className="form-control"
                  value={user.role}
                  disabled
                />

              </div>

              <button
                className="btn btn-primary"
                type="submit"
              >
                Update Profile
              </button>

            </form>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Profile;