
import { Navigate, Route, Routes } from "react-router-dom";

import Layout from "./components/Layout.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import Login from "./pages/Login.jsx";

import Dashboard from "./pages/Dashboard.jsx";
import SymptomChecker from "./pages/SymptomChecker.jsx";
// import Metrics from "./pages/Metrics.jsx";
import DrugChecker from "./pages/DrugChecker.jsx";
import ImageReview from "./pages/ImageReview.jsx";
// import ActivityLog from "./pages/ActivityLog.jsx";
import Vitals from "./pages/Vitals.jsx";
import ProgressReport from "./pages/ProgressReport.jsx";
import Signup from "./pages/Signup.jsx";

function App() {

  return (
    <Routes>

      {/* Login page is accessible without authentication */}
      <Route path="/signup" element={<Signup />} />
      <Route path="/login" element={<Login />} />
      

      {/* Protect all dashboard pages */}
      <Route element={<ProtectedRoute />}>
        <Route element={<Layout />}>

          <Route path="/" element={<Dashboard />} />
          <Route path="/symptoms" element={<SymptomChecker />} />
          <Route path="/drug-checker" element={<DrugChecker />} />
          <Route path="/image-review" element={<ImageReview />} />
          {/* <Route path="/activity" element={<ActivityLog />} /> */}
          <Route path="/vitals" element={<Vitals />} />
          <Route path="/progress-report" element={<ProgressReport />} />

        </Route>
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />

    </Routes>
  );
}

export default App;
