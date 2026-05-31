import { useEffect, useState } from "react";
import axios from "axios";
import ApplyModal from "../components/ApplyModal";

function JobList() {

    const [search,
        setSearch] =
        useState("");

    const [jobs,
        setJobs] =
        useState([]);

    const [selectedJobId,
        setSelectedJobId] =
        useState(null);

    useEffect(() => {

        fetchJobs();

    }, []);

    const fetchJobs = async () => {

        try {

            const response =
                await axios.get(
                    "http://localhost:8080/api/jobs"
                );

            setJobs(
                response.data
            );

        } catch (error) {

            console.error(
                error
            );
        }
    };

    const filteredJobs =
        jobs.filter((job) =>
            job.title
                ?.toLowerCase()
                .includes(
                    search.toLowerCase()
                ) ||

            job.companyName
                ?.toLowerCase()
                .includes(
                    search.toLowerCase()
                )
        );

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

                {/* Heading */}

                <div className="text-center mb-5">

                    <h1
                        className="fw-bold"
                        style={{
                            color: "#0f172a"
                        }}
                    >
                        Explore Opportunities
                    </h1>

                    <p className="text-muted">
                        Discover jobs matching your skills
                    </p>

                </div>

                {/* Search */}

                <div className="mb-5">

                    <input
                        type="text"
                        className="form-control shadow-sm"
                        placeholder="Search by title or company..."
                        value={search}
                        onChange={(e) =>
                            setSearch(
                                e.target.value
                            )
                        }
                        style={{
                            borderRadius: "14px",
                            padding: "14px"
                        }}
                    />

                </div>

                {/* Jobs */}

                <div className="row g-4">

                    {
                        filteredJobs.length === 0 ? (

                            <p className="text-center text-muted">
                                No matching jobs found
                            </p>

                        ) : (

                            filteredJobs.map(
                                (job) => (

                                    <div
                                        className="col-lg-4 col-md-6"
                                        key={job.id}
                                    >

                                        <div
                                            className="card border-0 shadow-lg h-100"
                                            style={{
                                                borderRadius:
                                                    "22px"
                                            }}
                                        >

                                            <div
                                                className="card-body p-4"
                                            >

                                                <span
                                                    className="badge bg-primary mb-3"
                                                >
                                                    Hiring
                                                </span>

                                                <h4
                                                    className="fw-bold"
                                                >
                                                    {job.title}
                                                </h4>

                                                <p
                                                    className="text-muted"
                                                >
                                                    {job.companyName}
                                                </p>

                                                <p
                                                    style={{
                                                        minHeight:
                                                            "90px"
                                                    }}
                                                >
                                                    {
                                                        job.description
                                                    }
                                                </p>

                                                <div
                                                    className="mb-4"
                                                >

                                                    {
                                                        job.skillsRequired
                                                            ?.split(",")
                                                            .map(
                                                                (
                                                                    skill,
                                                                    index
                                                                ) => (

                                                                    <span
                                                                        key={
                                                                            index
                                                                        }
                                                                        className="badge bg-light text-dark me-2 mb-2 p-2"
                                                                        style={{
                                                                            borderRadius:
                                                                                "10px"
                                                                        }}
                                                                    >
                                                                        {
                                                                            skill
                                                                        }
                                                                    </span>
                                                                )
                                                            )
                                                    }

                                                </div>

                                                <button
                                                    className="btn w-100"
                                                    onClick={() =>
                                                        setSelectedJobId(
                                                            job.id
                                                        )
                                                    }
                                                    style={{
                                                        background:
                                                            "linear-gradient(to right,#2563eb,#7c3aed)",
                                                        color:
                                                            "white",
                                                        borderRadius:
                                                            "12px",
                                                        border:
                                                            "none",
                                                        padding:
                                                            "10px"
                                                    }}
                                                >
                                                    Apply Now
                                                </button>

                                            </div>

                                        </div>

                                    </div>
                                )
                            )
                        )
                    }

                </div>

            </div>

            {
                selectedJobId && (

                    <ApplyModal
                        jobId={selectedJobId}
                        onClose={() =>
                            setSelectedJobId(
                                null
                            )
                        }
                    />
                )
            }

        </div>
    );
}

export default JobList;