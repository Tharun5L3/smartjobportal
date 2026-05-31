import { useState } from "react";
import axios from "axios";

function Login() {

    const [email,
        setEmail] =
        useState("");

    const [password,
        setPassword] =
        useState("");

    const handleLogin =
        async (e) => {

            e.preventDefault();

            try {

                const response =
                    await axios.post(
                        "http://localhost:8080/api/users/login",
                        {
                            email,
                            password
                        }
                    );
                console.log(
                    response.data
                );

                const token =
                    response.data.token;

                const role =
                    response.data.role;

                const userId =
                    response.data.id;

                localStorage.setItem(
                    "token",
                    token
                );

                localStorage.setItem(
                    "role",
                    role
                );

                localStorage.setItem(
                    "userId",
                    userId
                );

                console.log(
                    "Saved userId:",
                    userId
                );
                setEmail("");

                setPassword("");

                alert(
                    "Login successful"
                );

                if (
                    role ===
                    "RECRUITER"
                ) {

                    window.location.href =
                        "/recruiter";

                } else {

                    window.location.href =
                        "/dashboard";
                }

            } catch (error) {

                alert(
                    "Invalid credentials"
                );
            }
        };

    return (

        <div
            style={{
                minHeight: "100vh",
                display: "flex",
                justifyContent:
                    "center",
                alignItems:
                    "center",
                background:
                    "linear-gradient(to right,#e0ecff,#f8fbff)"
            }}
        >

            <div
                className="card shadow-lg border-0 p-4"
                style={{
                    width: "420px",
                    borderRadius:
                        "20px"
                }}
            >

                <h2
                    className="text-center fw-bold mb-4"
                >
                    Login
                </h2>

                <form
                    onSubmit={
                        handleLogin
                    }
                >

                    <div
                        className="mb-3"
                    >

                        <label
                            className="form-label fw-semibold"
                        >
                            Email
                        </label>

                        <input
                            type="email"
                            className="form-control"
                            value={email}
                            onChange={(e) =>
                                setEmail(
                                    e.target
                                        .value
                                )
                            }
                            required
                        />

                    </div>

                    <div
                        className="mb-4"
                    >

                        <label
                            className="form-label fw-semibold"
                        >
                            Password
                        </label>

                        <input
                            type="password"
                            className="form-control"
                            value={password}
                            onChange={(e) =>
                                setPassword(
                                    e.target
                                        .value
                                )
                            }
                            required
                        />

                    </div>

                    <button
                        type="submit"
                        className="btn btn-primary w-100"
                        style={{
                            borderRadius:
                                "12px",
                            padding:
                                "10px",
                            fontWeight:
                                "600"
                        }}
                    >
                        Login
                    </button>

                </form>

            </div>

        </div>
    );
}

export default Login;