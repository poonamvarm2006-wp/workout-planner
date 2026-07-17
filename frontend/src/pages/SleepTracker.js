import { useState } from "react";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import { toast } from "react-toastify";

function SleepTracker() {

  const [sleep, setSleep] = useState({
    sleepTime: "",
    wakeTime: "",
  });

  const [hours, setHours] = useState(0);

  const handleChange = (e) => {
    setSleep({
      ...sleep,
      [e.target.name]: e.target.value,
    });
  };

  const calculateSleep = (e) => {
    e.preventDefault();

    const start = new Date(`2000-01-01T${sleep.sleepTime}`);
    const end = new Date(`2000-01-01T${sleep.wakeTime}`);

    let diff = (end - start) / (1000 * 60 * 60);

    if (diff < 0) {
      diff += 24;
    }

    setHours(diff.toFixed(1));

    toast.success("Sleep Calculated Successfully");
  };

  const getQuality = () => {
    if (hours >= 8) return "Excellent 😴";
    if (hours >= 6) return "Good 😊";
    if (hours >= 4) return "Average 😐";
    return "Poor 😟";
  };

  return (
    <div className="d-flex">

      <Sidebar />

      <div className="flex-grow-1">

        <Header />

        <div className="container mt-4">

          <div className="card shadow p-4">

            <h2 className="text-primary mb-4">
              😴 Sleep Tracker
            </h2>

            <form onSubmit={calculateSleep}>

              <div className="row">

                <div className="col-md-6 mb-3">
                  <label>Sleep Time</label>

                  <input
                    type="time"
                    className="form-control"
                    name="sleepTime"
                    value={sleep.sleepTime}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="col-md-6 mb-3">
                  <label>Wake Up Time</label>

                  <input
                    type="time"
                    className="form-control"
                    name="wakeTime"
                    value={sleep.wakeTime}
                    onChange={handleChange}
                    required
                  />
                </div>

              </div>

              <button className="btn btn-primary">
                Calculate Sleep
              </button>

            </form>

            {hours > 0 && (

              <div className="alert alert-success mt-4">

                <h4>Total Sleep : {hours} Hours</h4>

                <h5>Quality : {getQuality()}</h5>

              </div>

            )}

          </div>

        </div>

      </div>

    </div>
  );
}

export default SleepTracker;