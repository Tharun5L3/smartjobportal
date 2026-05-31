import { Link } from "react-router-dom";

function Home() {

    return (

        <div
            style={{
                minHeight: "100vh",
                background:
                    "linear-gradient(to right,#eef2f3,#dfe9f3)"
            }}
        >

            {/* Hero Section */}

            <div className="container py-5">

                <div className="row align-items-center">

                    <div className="col-lg-6">

                        <h1
                            className="fw-bold mb-4"
                            style={{
                                fontSize: "52px",
                                color: "#0f172a"
                            }}
                        >
                            Find Your Dream Career Faster
                        </h1>

                        <p
                            className="mb-4"
                            style={{
                                fontSize: "20px",
                                color: "#475569"
                            }}
                        >
                            Upload your resume, discover jobs
                            matching your skills, and connect
                            directly with recruiters.
                        </p>

                        <Link
                            to="/jobs"
                            className="btn me-3"
                            style={{
                                background:
                                    "linear-gradient(to right,#2563eb,#7c3aed)",
                                color: "white",
                                padding: "12px 28px",
                                borderRadius: "14px",
                                border: "none",
                                fontWeight: "600"
                            }}
                        >
                            Explore Jobs
                        </Link>

                        <Link
                            to="/register"
                            className="btn btn-light"
                            style={{
                                padding: "12px 28px",
                                borderRadius: "14px",
                                fontWeight: "600"
                            }}
                        >
                            Get Started
                        </Link>

                    </div>

                    <div className="col-lg-6 text-center">

                        <img
                            src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d"
                            alt="career"
                            className="img-fluid rounded shadow-lg"
                            style={{
                                maxHeight: "420px",
                                objectFit: "cover"
                            }}
                        />

                    </div>

                </div>

            </div>

            {/* Features */}

            <div className="container pb-5">

                <h2
                    className="text-center fw-bold mb-5"
                    style={{
                        color: "#0f172a"
                    }}
                >
                    Why Choose Smart Job Portal
                </h2>

                <div className="row g-4">

                    <div className="col-md-3">

                        <div
                            className="card border-0 shadow-lg p-4 h-100"
                            style={{
                                borderRadius: "20px"
                            }}
                        >
                            <h5 className="fw-bold">
                                Resume Analysis
                            </h5>

                            <p className="text-muted">
                                Extract skills and compare
                                with job requirements.
                            </p>
                        </div>

                    </div>

                    <div className="col-md-3">

                        <div
                            className="card border-0 shadow-lg p-4 h-100"
                            style={{
                                borderRadius: "20px"
                            }}
                        >
                            <h5 className="fw-bold">
                                Job Search
                            </h5>

                            <p className="text-muted">
                                Browse and search relevant
                                opportunities quickly.
                            </p>
                        </div>

                    </div>

                    <div className="col-md-3">

                        <div
                            className="card border-0 shadow-lg p-4 h-100"
                            style={{
                                borderRadius: "20px"
                            }}
                        >
                            <h5 className="fw-bold">
                                Recruiter Dashboard
                            </h5>

                            <p className="text-muted">
                                Manage candidates and
                                update hiring status.
                            </p>
                        </div>

                    </div>

                    <div className="col-md-3">

                        <div
                            className="card border-0 shadow-lg p-4 h-100"
                            style={{
                                borderRadius: "20px"
                            }}
                        >
                            <h5 className="fw-bold">
                                Email Alerts
                            </h5>

                            <p className="text-muted">
                                Candidates receive instant
                                application updates.
                            </p>
                        </div>

                    </div>

                </div>

            </div>

            {/* Footer */}

            <footer
                className="text-center py-4"
                style={{
                    color: "#64748b"
                }}
            >
                © 2026 Smart Job Portal
            </footer>

        </div>
    );
}

export default Home;