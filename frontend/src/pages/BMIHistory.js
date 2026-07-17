import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import API from "../services/api";
import { toast } from "react-toastify";

function BMIHistory() {
  const [history, setHistory] = useState([]);

  useEffect(() => {
    getHistory();
  }, []);

  const getHistory = async () => {
    try {
      const res = await API.get("/bmi/history");

      // Agar backend res.data.history bhejta hai
      setHistory(res.data.history || []);

    } catch (error) {
      toast.error("Unable to fetch BMI History");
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
              BMI History
            </h2>

            <table className="table table-bordered table-hover">

              <thead className="table-dark">

                <tr>
                  <th>#</th>
                  <th>Height (cm)</th>
                  <th>Weight (kg)</th>
                  <th>BMI</th>
                  <th>Status</th>
                  <th>Date</th>
                </tr>

              </thead>

              <tbody>

                {history.length > 0 ? (
                  history.map((item, index) => (
                    <tr key={item._id}>
                      <td>{index + 1}</td>
                      <td>{item.height}</td>
                      <td>{item.weight}</td>
                      <td>{item.bmi}</td>
                      <td>{item.status}</td>
                      <td>
                        {new Date(item.createdAt).toLocaleDateString()}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="6" className="text-center">
                      No BMI History Found
                    </td>
                  </tr>
                )}

              </tbody>

            </table>

          </div>

        </div>

      </div>
    </div>
  );
}

export default BMIHistory;