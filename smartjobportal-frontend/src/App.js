import {
    BrowserRouter,
    Routes,
    Route
} from "react-router-dom";

import Applicants from "./pages/Applicants";
import PostJob from "./pages/PostJob";
import RecruiterDashboard from "./pages/RecruiterDashboard";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Home from "./pages/Home";
import JobList from "./pages/JobList";

import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";

function App() {

    return (

        <BrowserRouter>

            <Navbar />

            <Routes>

                <Route
                    path="/"
                    element={<Home />}
                />

                <Route
                    path="/login"
                    element={<Login />}
                />

                <Route
                    path="/register"
                    element={<Register />}
                />

                <Route
                    path="/jobs"
                    element={<JobList />}
                />
                <Route
                    path="/dashboard"
                    element={<Dashboard />}
                />
                <Route
                    path="/recruiter"
                    element={<RecruiterDashboard />}
                />
                <Route
                    path="/post-job"
                    element={<PostJob />}
                />
                <Route
                    path="/applicants"
                    element={<Applicants />}
                />

            </Routes>

        </BrowserRouter>
    );
}

export default App;