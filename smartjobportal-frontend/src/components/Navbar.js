import { Link } from "react-router-dom";

function Navbar() {

    const token =
        localStorage.getItem(
            "token"
        );

    const role =
        localStorage.getItem(
            "role"
        );

    const logout = () => {

        localStorage.removeItem(
            "token"
        );

        localStorage.removeItem(
            "role"
        );

        window.location.href =
            "/login";
    };

    return (

        <nav
            className="navbar navbar-expand-lg px-5 shadow-sm"
            style={{
                backgroundColor:
                    "#ffffff"
            }}
        >

            <Link
                className="navbar-brand fw-bold"
                to="/"
                style={{
                    color: "#2563eb",
                    fontSize: "24px"
                }}
            >
                Smart Job Portal
            </Link>

            <div
                className="ms-auto d-flex gap-4"
            >

                <Link
                    to="/jobs"
                    className="text-decoration-none fw-semibold"
                    style={{
                        color:
                            "#334155"
                    }}
                >
                    Jobs
                </Link>

                {
                    token &&
                    role === "USER" && (

                        <Link
                            to="/dashboard"
                            className="text-decoration-none fw-semibold"
                            style={{
                                color:
                                    "#334155"
                            }}
                        >
                            Dashboard
                        </Link>
                    )
                }

                {
                    token &&
                    role ===
                    "RECRUITER" && (

                        <Link
                            to="/recruiter"
                            className="text-decoration-none fw-semibold"
                            style={{
                                color:
                                    "#334155"
                            }}
                        >
                            Recruiter
                        </Link>
                    )
                }

                {
                    token &&
                    role ===
                    "RECRUITER" && (

                        <Link
                            to="/post-job"
                            className="text-decoration-none fw-semibold"
                            style={{
                                color:
                                    "#334155"
                            }}
                        >
                            Post Job
                        </Link>
                    )
                }

                {
                    !token && (

                        <>
                            <Link
                                to="/login"
                                className="text-decoration-none fw-semibold"
                                style={{
                                    color:
                                        "#334155"
                                }}
                            >
                                Login
                            </Link>

                            <Link
                                to="/register"
                                className="text-decoration-none fw-semibold"
                                style={{
                                    color:
                                        "#334155"
                                }}
                            >
                                Register
                            </Link>
                        </>
                    )
                }

                {
                    token && (

                        <button
                            onClick={
                                logout
                            }
                            style={{
                                border:
                                    "none",
                                background:
                                    "none",
                                color:
                                    "#dc2626",
                                fontWeight:
                                    "600",
                                cursor:
                                    "pointer"
                            }}
                        >
                            Logout
                        </button>
                    )
                }

            </div>

        </nav>
    );
}

export default Navbar;