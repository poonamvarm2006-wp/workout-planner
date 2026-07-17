import { useEffect, useState } from "react";
import API from "../services/api";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import { toast } from "react-toastify";

function Exercise() {

  const [exercises, setExercises] = useState([]);

  useEffect(() => {
    getExercises();
  }, []);

  const getExercises = async () => {
    try {

      const res = await API.get("/exercise/all");

      setExercises(res.data.exercises);

    } catch (error) {
      toast.error("Unable to load exercises");
    }
  };

  return (
    <div className="d-flex">

      <Sidebar />

      <div className="flex-grow-1">

        <Header />

        <div className="container mt-4">

          <h2>Exercise List</h2>

          <table className="table table-bordered table-striped mt-3">

            <thead className="table-dark">

              <tr>
                <th>#</th>
                <th>Name</th>
                <th>Category</th>
                <th>Sets</th>
                <th>Reps</th>
                <th>Duration</th>
                <th>Calories</th>
              </tr>

            </thead>

            <tbody>

              {exercises.map((exercise, index) => (

                <tr key={exercise._id}>

                  <td>{index + 1}</td>

                  <td>{exercise.name}</td>

                  <td>{exercise.category}</td>

                  <td>{exercise.sets}</td>

                  <td>{exercise.reps}</td>

                  <td>{exercise.duration}</td>

                  <td>{exercise.caloriesBurned}</td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      </div>

    </div>
  );
}

export default Exercise;