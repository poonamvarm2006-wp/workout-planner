import { useState } from "react";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import API from "../services/api";
import { toast } from "react-toastify";

function AddExercise() {
  const [exercise, setExercise] = useState({
    name: "",
    category: "",
    description: "",
    sets: "",
    reps: "",
    duration: "",
    difficulty: "",
    caloriesBurned: "",
  });

  const handleChange = (e) => {
    setExercise({
      ...exercise,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await API.post("/exercise/add", exercise);

      toast.success(res.data.message || "Exercise Added Successfully");

      setExercise({
        name: "",
        category: "",
        description: "",
        sets: "",
        reps: "",
        duration: "",
        difficulty: "",
        caloriesBurned: "",
      });

    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to Add Exercise");
    }
  };

  return (
    <div className="d-flex">
      <Sidebar />

      <div className="flex-grow-1">
        <Header />

        <div className="container mt-4">

          <div className="card shadow p-4">

            <h2 className="mb-4 text-primary">
              Add Exercise
            </h2>

            <form onSubmit={handleSubmit}>

              <div className="row">

                <div className="col-md-6 mb-3">
                  <label>Exercise Name</label>
                  <input
                    type="text"
                    name="name"
                    className="form-control"
                    value={exercise.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="col-md-6 mb-3">
                  <label>Category</label>
                  <input
                    type="text"
                    name="category"
                    className="form-control"
                    value={exercise.category}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="col-md-12 mb-3">
                  <label>Description</label>
                  <textarea
                    name="description"
                    className="form-control"
                    rows="3"
                    value={exercise.description}
                    onChange={handleChange}
                  />
                </div>

                <div className="col-md-3 mb-3">
                  <label>Sets</label>
                  <input
                    type="number"
                    name="sets"
                    className="form-control"
                    value={exercise.sets}
                    onChange={handleChange}
                  />
                </div>

                <div className="col-md-3 mb-3">
                  <label>Reps</label>
                  <input
                    type="number"
                    name="reps"
                    className="form-control"
                    value={exercise.reps}
                    onChange={handleChange}
                  />
                </div>

                <div className="col-md-3 mb-3">
                  <label>Duration</label>
                  <input
                    type="text"
                    name="duration"
                    className="form-control"
                    value={exercise.duration}
                    onChange={handleChange}
                  />
                </div>

                <div className="col-md-3 mb-3">
                  <label>Difficulty</label>
                  <select
                    name="difficulty"
                    className="form-select"
                    value={exercise.difficulty}
                    onChange={handleChange}
                  >
                    <option value="">Select</option>
                    <option>Beginner</option>
                    <option>Intermediate</option>
                    <option>Advanced</option>
                  </select>
                </div>

                <div className="col-md-6 mb-3">
                  <label>Calories Burned</label>
                  <input
                    type="number"
                    name="caloriesBurned"
                    className="form-control"
                    value={exercise.caloriesBurned}
                    onChange={handleChange}
                  />
                </div>

              </div>

              <button className="btn btn-success">
                Add Exercise
              </button>

            </form>

          </div>

        </div>

      </div>
    </div>
  );
}

export default AddExercise;