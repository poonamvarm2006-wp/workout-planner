import { useState } from "react";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import { toast } from "react-toastify";

function DietPlanner() {
  const [diet, setDiet] = useState({
    breakfast: "",
    lunch: "",
    dinner: "",
    snacks: "",
    water: "",
  });

  const handleChange = (e) => {
    setDiet({
      ...diet,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log(diet);

    toast.success("Diet Plan Saved Successfully");

    setDiet({
      breakfast: "",
      lunch: "",
      dinner: "",
      snacks: "",
      water: "",
    });
  };

  return (
    <div className="d-flex">

      <Sidebar />

      <div className="flex-grow-1">

        <Header />

        <div className="container mt-4">

          <div className="card shadow p-4">

            <h2 className="text-success mb-4">
              Diet Planner
            </h2>

            <form onSubmit={handleSubmit}>

              <div className="row">

                <div className="col-md-6 mb-3">
                  <label>Breakfast</label>
                  <input
                    type="text"
                    className="form-control"
                    name="breakfast"
                    value={diet.breakfast}
                    onChange={handleChange}
                  />
                </div>

                <div className="col-md-6 mb-3">
                  <label>Lunch</label>
                  <input
                    type="text"
                    className="form-control"
                    name="lunch"
                    value={diet.lunch}
                    onChange={handleChange}
                  />
                </div>

                <div className="col-md-6 mb-3">
                  <label>Dinner</label>
                  <input
                    type="text"
                    className="form-control"
                    name="dinner"
                    value={diet.dinner}
                    onChange={handleChange}
                  />
                </div>

                <div className="col-md-6 mb-3">
                  <label>Snacks</label>
                  <input
                    type="text"
                    className="form-control"
                    name="snacks"
                    value={diet.snacks}
                    onChange={handleChange}
                  />
                </div>

                <div className="col-md-12 mb-3">
                  <label>Water Intake (Liters)</label>
                  <input
                    type="number"
                    className="form-control"
                    name="water"
                    value={diet.water}
                    onChange={handleChange}
                  />
                </div>

              </div>

              <button className="btn btn-success">
                Save Diet Plan
              </button>

            </form>

          </div>

        </div>

      </div>

    </div>
  );
}

export default DietPlanner;