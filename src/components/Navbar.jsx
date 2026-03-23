import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

const Navbar = () => {
    const navigate = useNavigate();
    const [user, setUser] = useState(null);

    useEffect(() => {
        const storedUser = JSON.parse(localStorage.getItem("user") || "null");
        setUser(storedUser);
    }, []);

    const handleLogout = () => {
        localStorage.removeItem("user");
        setUser(null);
        navigate("/signin");
    };

    return (
        <nav className="navbar navbar-expand-lg navbar-light bg-light">
            <div className="container-fluid">
                <Link className="navbar-brand" to="/">Sokogarden</Link>

                <button 
                    className="navbar-toggler"
                    data-bs-toggle="collapse"
                    data-bs-target="#navbarCollapse"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>
                
                <div className="collapse navbar-collapse" id="navbarCollapse">
                    
                    <div className="navbar-nav">
                        <Link className="nav-link" to="/">Home</Link>

                        {/* ✅ Only admin sees this */}
                        {user?.role === "admin" && (
                            <Link className="nav-link" to="/addproduct">
                                Add Product
                            </Link>
                        )}
                    </div>
                        
                    <div className="navbar-nav ms-auto">
                        {user ? (
                            <>
                                <span className="nav-link fw-bold">
                                    {user.username}
                                </span>
                                <button 
                                    className="btn btn-outline-danger ms-2"
                                    onClick={handleLogout}
                                >
                                    Log Out
                                </button>
                            </>
                        ) : (
                            <>
                                <Link className="nav-link" to="/signin">Sign In</Link>
                                <Link className="nav-link" to="/signup">Sign Up</Link>
                            </>
                        )}
                    </div>

                </div>
            </div>
        </nav>
    );
};

export default Navbar;