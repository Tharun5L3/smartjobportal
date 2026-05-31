import { useEffect, useState } from "react";
import axios from "axios";

function Dashboard() {

    const [applications,
        setApplications] =
        useState([]);

    useEffect(() => {

        fetchApplications();

    }, []);

    const fetchApplications =
        async () => {

            try {

                const token =
                    localStorage.getItem(
                        "token"
                    );

                const userId =
                    localStorage.getItem(
                        "userId"
                    );

                const response =
                    await axios.get(
                        `http://localhost:8080/api/applications/user/${userId}`,
                        {
                            headers: {
                                Authorization:
                                    `Bearer ${token}`
                            }
                        }
                    );

                setApplications(
                    response.data
                );

            } catch (error) {

                console.error(
                    error
                );
            }
        };

    const statusColor =
        (status) => {

            switch (status) {

                case "Submitted":
                    return "#2563eb";

                case "Shortlisted":
                    return "#16a34a";

                case "Rejected":
                    return "#dc2626";

                default:
                    return "#7c3aed";
            }
        };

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

                <h2
                    className="fw-bold mb-5"
                    style={{
                        color: "#0f172a"
                    }}
                >
                    My Applications
                </h2>

                {
                    applications.length === 0 ? (

                        <div
                            className="card border-0 shadow-lg p-5 text-center"
                            style={{
                                borderRadius: "22px"
                            }}
                        >

                            <h5 className="text-muted">
                                No applications yet
                            </h5>

                        </div>

                    ) : (

                        <div className="row g-4">

                            {
                                applications.map(
                                    (app) => (

                                        <div
                                            className="col-lg-6"
                                            key={app.id}
                                        >

                                            <div
                                                className="card border-0 shadow-lg p-4 h-100"
                                                style={{
                                                    borderRadius:
                                                        "22px"
                                                }}
                                            >

                                                <h5
                                                    className="fw-bold"
                                                >
                                                    Application #
                                                    {app.id}
                                                </h5>

                                                <p
                                                    className="text-muted"
                                                >
                                                    Job ID:
                                                    {app.jobId}
                                                </p>

                                                <p
                                                    className="text-muted"
                                                >
                                                    Applied:
                                                    {
                                                        app.appliedDate
                                                    }
                                                </p>

                                                <div>

                                                    <span
                                                        className="badge"
                                                        style={{
                                                            backgroundColor:
                                                                statusColor(
                                                                    app.status
                                                                ),
                                                            color:
                                                                "white",
                                                            padding:
                                                                "10px 14px",
                                                            borderRadius:
                                                                "20px"
                                                        }}
                                                    >
                                                        {
                                                            app.status
                                                        }
                                                    </span>

                                                </div>

                                            </div>

                                        </div>
                                    )
                                )
                            }

                        </div>
                    )
                }

            </div>

        </div>
    );
}

export default Dashboard;