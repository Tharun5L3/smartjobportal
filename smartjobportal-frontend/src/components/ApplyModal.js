import { useState } from "react";
import axios from "axios";

import { FaCloudUploadAlt } from "react-icons/fa";

function ApplyModal({ jobId, onClose }) {

    const [file, setFile] =
        useState(null);

    const handleFileChange =
        (e) => {

            setFile(
                e.target.files[0]
            );
        };

    const handleApply =
        async () => {

            const token =
                localStorage.getItem(
                    "token"
                );

            if (!token) {

                alert(
                    "Please login first to apply for jobs."
                );

                window.location.href =
                    "/login";

                return;
            }

            if (!file) {

                alert(
                    "Please select your resume before submitting."
                );

                return;
            }

            try {

                const formData =
                    new FormData();

                formData.append(
                    "userId",
                    1
                );

                formData.append(
                    "jobId",
                    jobId
                );

                formData.append(
                    "file",
                    file
                );

                const response =
                    await axios.post(
                        "http://localhost:8080/api/applications/upload",
                        formData,
                        {
                            headers: {
                                Authorization:
                                    `Bearer ${token}`,
                                "Content-Type":
                                    "multipart/form-data"
                            }
                        }
                    );

                if (
                    response.data ===
                    "You already applied for this job"
                ) {

                    alert(
                        "You have already applied for this job."
                    );

                } else {

                    alert(
                        "Application submitted successfully!"
                    );
                }

                onClose();

            } catch (error) {

                console.error(error);

                alert(
                    error.response?.data
                    || "Application Failed!"
                );
            }
        };

    return (

        <div
            className="position-fixed top-0 start-0 w-100 h-100 d-flex justify-content-center align-items-center"
            style={{
                backgroundColor:
                    "rgba(0,0,0,0.6)",
                zIndex: 999
            }}
        >

            <div
                className="bg-white p-5 shadow-lg"
                style={{
                    width: "450px",
                    borderRadius: "30px"
                }}
            >

                <div className="text-center mb-4">

                    <FaCloudUploadAlt
                        size={70}
                        color="#2563eb"
                    />

                    <h3 className="mt-3 fw-bold">
                        Upload Resume
                    </h3>

                    <p className="text-muted">
                        Submit your resume professionally
                    </p>

                </div>

                <div
                    className="border border-2 border-primary rounded p-4 text-center mb-4"
                    style={{
                        borderStyle: "dashed"
                    }}
                >

                    <input
                        type="file"
                        className="form-control"
                        onChange={
                            handleFileChange
                        }
                    />

                </div>

                <button
                    className="btn w-100 mb-3"
                    onClick={
                        handleApply
                    }
                    style={{
                        background:
                            "linear-gradient(to right, #2563eb, #7c3aed)",
                        color: "white",
                        borderRadius:
                            "12px",
                        padding: "12px",
                        fontWeight:
                            "600",
                        border: "none"
                    }}
                >
                    Submit Application
                </button>

                <button
                    className="btn btn-light w-100"
                    onClick={onClose}
                >
                    Cancel
                </button>

            </div>

        </div>
    );
}

export default ApplyModal;