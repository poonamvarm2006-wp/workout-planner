import { useState } from "react";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import { toast } from "react-toastify";

function WorkoutPlanner() {
  const [workout, setWorkout] = useState({
    workoutName: "",
    workoutDate: "",
    workoutTime: "",
    duration: "",
    notes: "",
  });

  const handleChange = (e) => {
    setWorkout({
      ...workout,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log(workout);

    toast.success("Workout Plan Saved Successfully");

    setWorkout({
      workoutName: "",
      workoutDate: "",
      workoutTime: "",
      duration: "",
      notes: "",
    });
  };

  return (
    <div className="d-flex">
      <Sidebar />

      <div className="flex-grow-1">
        <Header />

        <div className="container mt-4">

          <div className="card shadow p-4">

            <h2 className="text-primary mb-4">
              Workout Planner
            </h2>

            <form onSubmit={handleSubmit}>

              <div className="row">

                <div className="col-md-6 mb-3">
                  <label>Workout Name</label>
                  <input
                    type="text"
                    className="form-control"
                    name="workoutName"
                    value={workout.workoutName}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="col-md-6 mb-3">
                  <label>Date</label>
                  <input
                    type="date"
                    className="form-control"
                    name="workoutDate"
                    value={workout.workoutDate}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="col-md-6 mb-3">
                  <label>Time</label>
                  <input
                    type="time"
                    className="form-control"
                    name="workoutTime"
                    value={workout.workoutTime}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="col-md-6 mb-3">
                  <label>Duration</label>
                  <input
                    type="text"
                    className="form-control"
                    name="duration"
                    value={workout.duration}
                    onChange={handleChange}
                    placeholder="45 Minutes"
                  />
                </div>

                <div className="col-md-12 mb-3">
                  <label>Notes</label>
                  <textarea
                    className="form-control"
                    rows="4"
                    name="notes"
                    value={workout.notes}
                    onChange={handleChange}
                  ></textarea>
                </div>

              </div>

              <button className="btn btn-success">
                Save Workout
              </button>

            </form>

          </div>

        </div>

      </div>
    </div>
  );
}

export default WorkoutPlanner;