import { useState } from "react";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import { toast } from "react-toastify";

function WaterTracker() {
  const goal = 8;

  const [glasses, setGlasses] = useState(0);

  const addWater = () => {
    if (glasses < goal) {
      setGlasses(glasses + 1);
      toast.success("1 Glass Added");
    } else {
      toast.success("Daily Goal Completed 🎉");
    }
  };

  const removeWater = () => {
    if (glasses > 0) {
      setGlasses(glasses - 1);
    }
  };

  const progress = (glasses / goal) * 100;

  return (
    <div className="d-flex">
      <Sidebar />

      <div className="flex-grow-1">

        <Header />

        <div className="container mt-4">

          <div className="card shadow p-4">

            <h2 className="text-primary mb-4">
              💧 Water Intake Tracker
            </h2>

            <h4>
              {glasses} / {goal} Glasses
            </h4>

            <div className="progress my-4" style={{ height: "30px" }}>

              <div
                className="progress-bar bg-info"
                style={{ width: `${progress}%` }}
              >
                {Math.round(progress)}%
              </div>

            </div>

            <button
              className="btn btn-success me-3"
              onClick={addWater}
            >
              + Add Glass
            </button>

            <button
              className="btn btn-danger"
              onClick={removeWater}
            >
              - Remove Glass
            </button>

          </div>

        </div>

      </div>

    </div>
  );
}

export default WaterTracker;