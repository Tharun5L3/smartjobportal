import { useEffect, useState } from "react";
import axios from "axios";

function Applicants() {

    const [applications, setApplications]
        = useState([]);

    useEffect(() => {

        fetchApplications();

    }, []);

    const fetchApplications = async () => {

        try {

            const response =
                await axios.get(
                    "http://localhost:8080/api/applications"
                );
            setApplications(response.data);

        } catch (error) {

            console.error(error);
        }
    };

    const updateStatus = async (
        id,
        status
    ) => {

        try {

            await axios.put(
                `http://localhost:8080/api/applications/${id}/status?status=${status}`
            );

            fetchApplications();

        } catch (error) {

            console.error(error);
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

                <div
                    className="card border-0 shadow-lg p-4"
                    style={{
                        borderRadius: "20px"
                    }}
                >

                    <h3 className="fw-bold mb-4">
                        Applicant Management
                    </h3>

                    {
                        applications.length === 0 ? (

                            <p className="text-muted">
                                No applicants yet
                            </p>

                        ) : (

                            applications.map(
                                (app) => (

                                    <div
                                        key={app.id}
                                        className="mb-4 d-flex justify-content-between align-items-center"
                                    >

                                        <div>

                                            <h6 className="fw-bold">
                                                Candidate {app.userId}
                                            </h6>

                                            <p
                                                className="text-muted mb-0"
                                            >
                                                Applied for Job {app.jobId}
                                            </p>

                                        </div>

                                        <div
                                            style={{
                                                display: "flex",
                                                gap: "15px",
                                                alignItems: "center"
                                            }}
                                        >

                                            <a
                                                href={
                                                    `http://localhost:8080/uploads/${
                                                        app.resumePath
                                                            ?.substring(
                                                                app.resumePath.lastIndexOf("\\") + 1
                                                            )
                                                    }`
                                                }
                                                target="_blank"
                                                rel="noreferrer"
                                                style={{
                                                    textDecoration: "none",
                                                    color: "#2563eb",
                                                    fontWeight: "600"
                                                }}
                                            >
                                                View Resume →
                                            </a>
                                            <select
                                                value={app.status}
                                                onChange={(e) =>
                                                    updateStatus(
                                                        app.id,
                                                        e.target.value
                                                    )
                                                }
                                                style={{
                                                    borderRadius:
                                                        "12px",
                                                    padding:
                                                        "8px",
                                                    border:
                                                        "1px solid #cbd5e1"
                                                }}
                                            >

                                                <option>
                                                    Submitted
                                                </option>

                                                <option>
                                                    In Review
                                                </option>

                                                <option>
                                                    Shortlisted
                                                </option>

                                                <option>
                                                    Rejected
                                                </option>

                                                <option>
                                                    Offer Sent
                                                </option>

                                            </select>

                                        </div>

                                    </div>
                                )
                            )
                        )
                    }

                </div>

            </div>

        </div>
    );
}

export default Applicants;