function RecruiterDashboard() {

    return (

        <div
            style={{
                minHeight: "100vh",
                background:
                    "linear-gradient(to right,#eef2f3,#dfe9f3)",
                padding: "40px"
            }}
        >

            <div className="container">

                <div
                    className="mb-5 p-5 shadow-lg"
                    style={{
                        borderRadius: "25px",
                        background:
                            "linear-gradient(to right,#0f172a,#334155)",
                        color: "white"
                    }}
                >

                    <h2 className="fw-bold">
                        Recruiter Workspace
                    </h2>

                    <p className="mt-3">
                        Manage job postings and
                        review applicants efficiently.
                    </p>

                </div>

                <div className="row g-4 mb-5">

                    <div className="col-md-6">

                        <div
                            className="card border-0 shadow-sm p-4 h-100"
                            style={{
                                borderRadius: "20px"
                            }}
                        >

                            <h5 className="fw-bold mb-3">
                                Active Job Posts
                            </h5>

                            <p className="text-muted mb-2">
                                Java Developer
                            </p>

                            <p className="text-muted mb-2">
                                Backend Engineer
                            </p>

                            <a
                                href="/jobs"
                                style={{
                                    textDecoration: "none",
                                    color: "#2563eb",
                                    fontWeight: "600"
                                }}
                            >
                                View all jobs →
                            </a>
                            <a
                                href="/applicants"n
                                style={{
                                    textDecoration: "none",
                                    color: "#2563eb",
                                    fontWeight: "600"
                                }}
                            >
                                Review applicants →
                            </a>

                        </div>

                    </div>

                    <div className="col-md-6">

                        <div
                            className="card border-0 shadow-sm p-4 h-100"
                            style={{
                                borderRadius: "20px"
                            }}
                        >

                            <h5 className="fw-bold mb-3">
                                Quick Actions
                            </h5>

                            <p className="text-muted mb-2">
                                Create new job posting
                            </p>

                            <p className="text-muted mb-2">
                                Review resumes
                            </p>

                            <a
                                href="/post-job"
                                style={{
                                    textDecoration: "none",
                                    color: "#2563eb",
                                    fontWeight: "600"
                                }}
                            >
                                Create new posting →
                            </a>

                        </div>

                    </div>

                </div>

                <div
                    className="card border-0 shadow-lg p-4"
                    style={{
                        borderRadius: "20px"
                    }}
                >

                    <h4 className="fw-bold mb-4">
                        Recent Applicants
                    </h4>

                    <div className="mb-4 d-flex justify-content-between">

                        <div>

                            <h6 className="fw-bold">
                                Tharun
                            </h6>

                            <p className="text-muted mb-0">
                                Applied for Java Developer
                            </p>

                        </div>

                        <div
                            style={{
                                backgroundColor: "#ecfdf5",
                                color: "#047857",
                                padding: "8px 14px",
                                borderRadius: "30px",
                                fontWeight: "600"
                            }}
                        >
                            Resume Uploaded
                        </div>

                    </div>

                    <hr />

                    <div className="d-flex justify-content-between">

                        <div>

                            <h6 className="fw-bold">
                                Candidate 2
                            </h6>

                            <p className="text-muted mb-0">
                                Applied for Backend Engineer
                            </p>

                        </div>

                        <div
                            style={{
                                backgroundColor: "#eff6ff",
                                color: "#1d4ed8",
                                padding: "8px 14px",
                                borderRadius: "30px",
                                fontWeight: "600"
                            }}
                        >
                            Under Review
                        </div>

                    </div>

                </div>

            </div>

        </div>
    );
}

export default RecruiterDashboard;