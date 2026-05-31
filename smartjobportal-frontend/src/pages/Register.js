import axios from "axios";
import { useState } from "react";

function Register() {

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        role: "USER"
    });

    const handleChange = (e) => {

        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            const response = await axios.post(
                "http://localhost:8080/api/users/register",
                formData
            );

            alert("Registration Successful!");

            console.log(response.data);

        } catch (error) {

            console.error(error);

            alert("Registration Failed!");
        }
    };

    return (

        <div
            className="d-flex justify-content-center align-items-center"
            style={{
                minHeight: "100vh",
                background:
                    "linear-gradient(135deg, #0f172a, #1e293b)"
            }}
        >

            <div
                className="card shadow-lg border-0 p-5"
                style={{
                    width: "420px",
                    borderRadius: "25px",
                    backgroundColor: "#ffffff"
                }}
            >

                <div className="text-center mb-4">

                    <h2
                        style={{
                            fontWeight: "700",
                            color: "#0f172a"
                        }}
                    >
                        Create Account
                    </h2>

                    <p className="text-muted">
                        Smart Job Portal & Skill Gap Analyzer
                    </p>

                </div>

                <form onSubmit={handleSubmit}>

                    <div className="mb-3">

                        <label className="form-label fw-semibold">
                            Full Name
                        </label>

                        <input
                            type="text"
                            className="form-control p-2"
                            placeholder="Enter your full name"
                            name="name"
                            onChange={handleChange}
                            required
                        />

                    </div>

                    <div className="mb-3">

                        <label className="form-label fw-semibold">
                            Email Address
                        </label>

                        <input
                            type="email"
                            className="form-control p-2"
                            placeholder="Enter your email"
                            name="email"
                            onChange={handleChange}
                            required
                        />

                    </div>

                    <div className="mb-3">

                        <label className="form-label fw-semibold">
                            Password
                        </label>

                        <input
                            type="password"
                            className="form-control p-2"
                            placeholder="Enter password"
                            name="password"
                            onChange={handleChange}
                            required
                        />

                    </div>

                    <div className="mb-4">

                        <label className="form-label fw-semibold">
                            Select Role
                        </label>

                        <select
                            className="form-select p-2"
                            name="role"
                            onChange={handleChange}
                        >

                            <option value="USER">
                                User
                            </option>

                            <option value="RECRUITER">
                                Recruiter
                            </option>

                        </select>

                    </div>

                    <button
                        type="submit"
                        className="btn btn-primary w-100 p-2"
                        style={{
                            borderRadius: "12px",
                            fontWeight: "600"
                        }}
                    >
                        Register
                    </button>

                </form>

                <div className="text-center mt-4">

                    <span className="text-muted">
                        Already have an account?
                    </span>

                    <a
                        href="/login"
                        className="ms-2 text-decoration-none fw-semibold"
                    >
                        Login
                    </a>

                </div>

            </div>

        </div>
    );
}

export default Register;