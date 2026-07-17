import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Users from "./pages/Users";
import Profile from "./pages/Profile";
import Exercise from "./pages/Exercise";
import BMI from "./pages/BMI";
import BMIHistory from "./pages/BMIHistory";
import ProtectedRoute from "./routes/ProtectedRoute";
import AddExercise from "./pages/AddExercise";
import WorkoutPlanner from "./pages/WorkoutPlanner";
import DietPlanner from "./pages/DietPlanner";
import WaterTracker from "./pages/WaterTracker";
import SleepTracker from "./pages/SleepTracker";

function App() {
  return (
    <BrowserRouter>

      <Navbar />

      <Routes>

        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
        
        <Route
          path="/users"
          element={
            <ProtectedRoute>
              <Users />
            </ProtectedRoute>
          }
        />
         <Route
           path="/profile"
           element={
             <ProtectedRoute>
               <Profile />
             </ProtectedRoute>
          }
        />
          <Route
            path="/exercise"
            element={
              <ProtectedRoute>
                <Exercise />
              </ProtectedRoute>
          }
        />
           <Route
             path="/bmi"
             element={
               <ProtectedRoute>
                 <BMI />
                </ProtectedRoute>
          }
        />
           <Route
             path="/bmi-history"
             element={
              <ProtectedRoute>
                <BMIHistory />
               </ProtectedRoute>
          }
        />
            <Route
              path="/add-exercise"
              element={
               <ProtectedRoute>
                 <AddExercise />
               </ProtectedRoute>
          }
        />
        <Route
  path="/workout-planner"
  element={
    <ProtectedRoute>
      <WorkoutPlanner />
    </ProtectedRoute>
  }
/>
<Route
  path="/diet-planner"
  element={
    <ProtectedRoute>
      <DietPlanner />
    </ProtectedRoute>
  }
/>
<Route
  path="/water-tracker"
  element={
    <ProtectedRoute>
      <WaterTracker />
    </ProtectedRoute>
  }
/>

<Route
  path="/sleep-tracker"
  element={
    <ProtectedRoute>
      <SleepTracker />
    </ProtectedRoute>
  }
/>
      </Routes>
    </BrowserRouter>
  );
}

export default App;