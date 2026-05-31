import { useState } from "react";
import axios from "axios";

function PostJob() {

    const [job, setJob] = useState({
        title: "",
        companyName: "",
        description: "",
        skillsRequired: ""
    });

    const handleChange = (e) => {

        setJob({
            ...job,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            await axios.post(
                "http://localhost:8080/api/jobs",
                job
            );

            alert("Job Posted Successfully!");

            window.location.href = "/jobs";

        } catch (error) {

            console.error(error);

            alert("Failed to post job");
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
                    className="card border-0 shadow-lg p-5"
                    style={{
                        borderRadius: "25px"
                    }}
                >

                    <h2
                        className="fw-bold mb-4"
                    >
                        Create New Job
                    </h2>

                    <form
                        onSubmit={handleSubmit}
                    >

                        <input
                            className="form-control mb-3"
                            placeholder="Job Title"
                            name="title"
                            value={job.title}
                            onChange={handleChange}
                        />

                        <input
                            className="form-control mb-3"
                            placeholder="Company Name"
                            name="companyName"
                            value={job.companyName}
                            onChange={handleChange}
                        />

                        <textarea
                            className="form-control mb-3"
                            rows="4"
                            placeholder="Job Description"
                            name="description"
                            value={job.description}
                            onChange={handleChange}
                        />

                        <input
                            className="form-control mb-4"
                            placeholder="Skills Required"
                            name="skillsRequired"
                            value={job.skillsRequired}
                            onChange={handleChange}
                        />

                        <button
                            type="submit"
                            style={{
                                width: "100%",
                                padding: "12px",
                                borderRadius: "14px",
                                border: "none",
                                background:
                                    "linear-gradient(to right,#2563eb,#7c3aed)",
                                color: "white",
                                fontWeight: "600"
                            }}
                        >
                            Publish Job
                        </button>

                    </form>

                </div>

            </div>

        </div>
    );
}

export default PostJob;