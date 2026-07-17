import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import API from "../services/api";

function Dashboard() {
  const [profile, setProfile] = useState({});
  const [bmiHistory, setBmiHistory] = useState([]);
  const [exerciseList, setExerciseList] = useState([]);

  useEffect(() => {
    fetchProfile();
    fetchBMI();
    fetchExercise();
  }, []);

  const fetchProfile = async () => {
    try {
      const res = await API.get("/auth/profile");
      setProfile(res.data.user);
    } catch (err) {
      console.log(err);
    }
  };

  const fetchBMI = async () => {
    try {
      const res = await API.get("/bmi/history");
      setBmiHistory(res.data.history || []);
    } catch (err) {
      console.log(err);
    }
  };

  const fetchExercise = async () => {
    try {
      const res = await API.get("/exercise/all");
      setExerciseList(res.data.exercises || []);
    } catch (err) {
      console.log(err);
    }
  };

  const latestBMI =
    bmiHistory.length > 0
      ? bmiHistory[bmiHistory.length - 1]
      : null;

  return (
    <div className="d-flex">

      <Sidebar />

      <div className="flex-grow-1">

        <Header />

        <div className="container-fluid p-4">

          <h2 className="mb-4">
            Welcome, {profile.fullName}
          </h2>

          <div className="row">

            <div className="col-lg-3 col-md-6 mb-4">
              <div className="card shadow border-0 text-center">
                <div className="card-body">
                  <h1>🏋️</h1>
                  <h3>{exerciseList.length}</h3>
                  <p>Total Exercises</p>
                </div>
              </div>
            </div>

            <div className="col-lg-3 col-md-6 mb-4">
              <div className="card shadow border-0 text-center">
                <div className="card-body">
                  <h1>⚖️</h1>
                  <h3>{bmiHistory.length}</h3>
                  <p>BMI Records</p>
                </div>
              </div>
            </div>

            <div className="col-lg-3 col-md-6 mb-4">
              <div className="card shadow border-0 text-center">
                <div className="card-body">
                  <h1>👤</h1>
                  <h3>{profile.role}</h3>
                  <p>User Role</p>
                </div>
              </div>
            </div>

            <div className="col-lg-3 col-md-6 mb-4">
              <div className="card shadow border-0 text-center">
                <div className="card-body">
                  <h1>🔥</h1>
                  <h3>
                    {exerciseList.reduce(
                      (sum, item) =>
                        sum + Number(item.caloriesBurned || 0),
                      0
                    )}
                  </h3>
                  <p>Total Calories</p>
                </div>
              </div>
            </div>

          </div>

          <div className="row">

            <div className="col-lg-6">

              <div className="card shadow">

                <div className="card-header bg-primary text-white">
                  Latest BMI
                </div>

                <div className="card-body">

                  {latestBMI ? (
                    <>
                      <h4>BMI : {latestBMI.bmi}</h4>
                      <h5>Status : {latestBMI.status}</h5>
                      <h6>Height : {latestBMI.height} cm</h6>
                      <h6>Weight : {latestBMI.weight} kg</h6>
                    </>
                  ) : (
                    <h5>No BMI Found</h5>
                  )}

                </div>

              </div>

            </div>

            <div className="col-lg-6">

              <div className="card shadow">

                <div className="card-header bg-success text-white">
                  Recent Exercises
                </div>

                <div className="card-body">

                  {exerciseList.slice(0, 5).map((exercise) => (
                    <div
                      key={exercise._id}
                      className="border-bottom py-2"
                    >
                      <strong>{exercise.name}</strong>

                      <br />

                      {exercise.category}

                    </div>
                  ))}

                </div>

              </div>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Dashboard;