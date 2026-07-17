import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <div
      className="bg-dark text-white p-3"
      style={{
        width: "250px",
        minHeight: "100vh",
      }}
    >
      <h3 className="text-center mb-4">Admin Panel</h3>

      <ul className="nav flex-column">

        <li className="nav-item mb-2">
          <Link className="nav-link text-white" to="/dashboard">
            📊 Dashboard
          </Link>
        </li>

        <li className="nav-item mb-2">
          <Link className="nav-link text-white" to="/users">
            👥 Users
          </Link>
        </li>

        <li className="nav-item mb-2">
          <Link className="nav-link text-white" to="/profile">
            👤 Profile
          </Link>
        </li>

        <li className="nav-item mb-2">
          <Link className="nav-link text-white" to="/exercise">
            🏋️ Exercise
          </Link>
        </li>

        <li className="nav-item mb-2">
          <Link className="nav-link text-white" to="/bmi">
            ⚖️ BMI Calculator
          </Link>
        </li>

        <li className="nav-item mb-2">
          <Link className="nav-link text-white" to="/bmi-history">
            📊 BMI History
          </Link>
        </li>

        <li className="nav-item mb-2">
          <Link className="nav-link text-white" to="/add-exercise">
            ➕ Add Exercise
         </Link>
        </li>

        <li className="nav-item mb-2">
          <Link className="nav-link text-white" to="/exercise">
             🏋️ Exercise List
         </Link>
        </li>

       <li className="nav-item mb-2">
         <Link className="nav-link text-white" to="/workout-planner">
           📅 Workout Planner
         </Link>
      </li>

      <li className="nav-item mb-2">
  <Link className="nav-link text-white" to="/diet-planner">
    🍎 Diet Planner
  </Link>
</li>

<li className="nav-item mb-2">
  <Link className="nav-link text-white" to="/water-tracker">
    💧 Water Tracker
  </Link>
</li>

<li className="nav-item mb-2">
  <Link className="nav-link text-white" to="/sleep-tracker">
    😴 Sleep Tracker
  </Link>
</li>

      </ul>
    </div>
  );
}

export default Sidebar;