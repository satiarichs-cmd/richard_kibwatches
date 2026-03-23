import axios from "axios";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "./Navbar";

const Singin = () => {
    let [email, updateEmail] = useState("")
    let [password, updatePassword] = useState("")

    let [error, setError] = useState("")
    let [loading, setLoading] = useState("")
    let [success, setSuccess] = useState("")
    //create variable fo use navigate
    let navigate = useNavigate()


    const handelSubmit = async (e) => {
        e.preventDefault();

        setError("")
        setSuccess("")
        setLoading("please wait")

        //try send data
        try {
            // create form data
            const user_data = new FormData()

            user_data.append("email", email)
            user_data.append("password", password)

            const response = await axios.post("https://ynwsatia.alwaysdata.net/api/signin",
                user_data,

            );
            console.log(response)
            if (response.status === 200) {
                if (response.data.user) {
                    localStorage.setItem("user", JSON.stringify(response.data.user))
                    setSuccess(response.data.message);
                    navigate("/")
                }
            }
        } catch (error) {
            console.log(error)
            setError(error.message)
            setLoading("")
        }

    }
    return (
        <div className="row justify-content-center mt-4">
            <Navbar />
            <div className="col-6 card shadow p-4">
                <h2>Sign In</h2>
                <h5 className="text-warning">{loading}</h5>
                <h5 className="text-danger">{error}</h5>
                <h5 className="text-success">{success}</h5>
                <form onSubmit={handelSubmit}>
                    <input
                        type="email"
                        placeholder="Enter Your email"
                        className="form-control"
                        required
                        onChange={(e) => {
                            updateEmail(e.target.value)
                        }}
                        value={email}
                    />
                    <br /><br />

                    <input type="password"
                        className="form-control"
                        placeholder="Enter your password"
                        required
                        onChange={(e) => {
                            updatePassword(e.target.value)
                        }}
                        value={password}
                    />
                    <br />

                    <button className="btn btn-danger">Sign In</button>
                    <br />
                    <Link to="/signup">Don't have an accont?Signup</Link>
                </form>
            </div>

        </div>
    );
}
export default Singin;