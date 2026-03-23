import axios from "axios";
import { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "./Navbar";
const Signup = () => {
    let [username, updateUsername] = useState("")
    let [email, updateEmail] = useState("")
    let [phone, updatePhone] = useState("")
    let [password, updatePassword] = useState("")
    let [loading, setLoading] = useState("")
    let [error, setError] = useState("")
    let [success, setSuccess] = useState("")
    const handelSubmit = async (e) => {
        // prevent default behaviour
        e.preventDefault();
        // notify user to wait

        setLoading("submitting data! please wait...")
        setSuccess("")
        setError("")
        // conferm user input
        console.log(username, email, phone, password)

        //try send data to server
        try {
            //create form data
            const user_data = new FormData()
            user_data.append("username", username)
            user_data.append("email", email)
            user_data.append("phone", phone)
            user_data.append("password", password)

            //use axios to send data to server
            const response = await axios.post("https://ynwsatia.alwaysdata.net/api/signup", user_data)
            console.log(response);
            if (response.status === 200) {
                setSuccess(response.data.message);
                setLoading("")
                updateUsername("")
                updateEmail("")
                updatePhone("")
                updatePassword("")
            }
        } catch (error) {
            console.log(error);

            setError(error.message);
            setLoading("")
        }
    };
    return (
        <div className="row justify-content-center mt-4">
            <Navbar />
            <div className="col-md-6 card shadow p-4">
                <h2>Sign Up</h2>
                <h5 className="text-warning">{loading}</h5>
                <h5 className="text-danger">{error}</h5>
                <h5 className="text-success">{success}</h5>

                <form onSubmit={handelSubmit} >
                    <fieldset>
                        <input
                            type="text"
                            className="form-control"
                            placeholder="Enter your username"
                            required
                            onChange={(e) => {
                                updateUsername(e.target.value);

                            }}
                            value={username}

                        />


                        <br /><br />

                        <input
                            type="email"
                            className="form-control"
                            placeholder="Enter your email"
                            required
                            onChange={(e) => {
                                updateEmail(e.target.value);

                            }}
                            value={email}
                        />

                        <br />  <br />

                        <input
                            type="tel"
                            className="form-control"
                            placeholder="Enter your Phone Numbe"
                            required
                            onChange={(e) => {
                                updatePhone(e.target.value);

                            }}
                            value={phone}
                        />
                        <br /><br />

                        <input
                            type="password"
                            className="password form-control"
                            placeholder="Enter your Password"
                            required
                            onChange={(e) => {
                                updatePassword(e.target.value);

                            }}
                            value={password}
                        />
                        <br /><br />

                        <button className="btn btn-danger">Sing Up</button><br />
                        <Link to="/signin">Already have an account?Sign In</Link>
                    </fieldset>
                </form>
            </div>
        </div>
    );
}
export default Signup;