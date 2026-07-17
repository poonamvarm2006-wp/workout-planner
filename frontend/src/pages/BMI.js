import { useState } from "react";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import API from "../services/api";
import { toast } from "react-toastify";

function BMI() {
  const [formData, setFormData] = useState({
    height: "",
    weight: "",
  });

  const [result, setResult] = useState(null);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const calculateBMI = async (e) => {
    e.preventDefault();

    try {
      const res = await API.post("/bmi/calculate", {
        height: Number(formData.height),
        weight: Number(formData.weight),
      });

      setResult(res.data);
      toast.success("BMI Calculated Successfully");
    } catch (error) {
      toast.error(error.response?.data?.message || "BMI Calculation Failed");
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
              BMI Calculator
            </h2>

            <form onSubmit={calculateBMI}>

              <div className="mb-3">
                <label>Height (cm)</label>
                <input
                  type="number"
                  className="form-control"
                  name="height"
                  value={formData.height}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="mb-3">
                <label>Weight (kg)</label>
                <input
                  type="number"
                  className="form-control"
                  name="weight"
                  value={formData.weight}
                  onChange={handleChange}
                  required
                />
              </div>

              <button className="btn btn-primary">
                Calculate BMI
              </button>

            </form>

            {result && (
              <div className="alert alert-success mt-4">

                <h4>BMI Result</h4>

                <p>
                  <strong>BMI:</strong> {result.bmi}
                </p>

                <p>
                  <strong>Status:</strong> {result.status}
                </p>

              </div>
            )}

          </div>

        </div>

      </div>
    </div>
  );
}

export default BMI;