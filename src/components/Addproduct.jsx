import axios from "axios";
import { useState } from "react";
import { Await } from "react-router-dom";
import Navbar from "./Navbar";

const Addproduct = () => {
    let [product_name, setproductName] = useState("")
    let [product_description, setproductDescription] = useState("")
    let [product_category, setproductCategory] = useState("")
    let [product_cost, setproductCost] = useState("")
    let [product_image, setproductImage] = useState("")

    let [loading, setLoading] = useState("")
    let [error, setError] = useState("")
    let [success, setSuccess] = useState("")


    const handleSubmit = async (e) => {
        e.preventDefault()
        setError("")
        setSuccess("")
        setLoading("Please wait....")

        try {
            const product_data = new FormData()
            product_data.append("product_name", product_name);
            product_data.append("product_description", product_description);
            product_data.append("product_cost", product_cost);
            product_data.append("product_category", product_category);
            product_data.append("product_image", product_image);

            const response = await axios.post("https://ynwsatia.alwaysdata.net/api/add_product", product_data,);
            console.log(response);

            if (response.status === 200) {
                setLoading("")
                setSuccess(response.data.message);

                setproductName("")
                setproductCategory("")
                setproductCost("")
                setproductImage("")
                setproductDescription("")
            }
        } catch (error) {
            setError(error.message);
            setLoading("");
        }
    }
    return (
        <div className="row justify-content-center mt-4">
            <Navbar />
            <div className="col-md-6 card shadow p-4">
                <h2>Add Product</h2>

                <h5 className="text-danger">{error}</h5>
                <h5 className="text-warning">{loading}</h5>
                <h5 className="text-success">{success}</h5>

                <form onSubmit={handleSubmit}>
                    <input type="text"
                        className="form-control"
                        placeholder="Enter Product Name"
                        required
                        onChange={(e) => {
                            setproductName(e.target.value);

                        }}
                        value={product_name}
                    />
                    <br /><br />
                    <textarea className="form-control"
                        rows="7"
                        placeholder="Enter product Description"
                        required
                        onChange={(e) => {
                            setproductDescription(e.target.value);

                        }}
                        value={product_description}
                    >
                    </textarea>
                    <br /><br />

                    <input type="number"
                        className="form-control"
                        placeholder="Enter Cost"
                        required
                        onChange={(e) => {
                            setproductCost(e.target.value);

                        }}
                        value={product_cost}
                    /> <br /><br />
                    <lable className="form-lable">Product Category</lable>
                    <select className="form-control"
                        required
                        onChange={(e) => {
                            setproductCategory(e.target.value);

                        }}

                    >
                        <option value="">Select Category</option>
                        <option value="television">TVs</option>
                        <option value="laptop">Laptop</option>
                        <option value="phones">Phones</option>
                        <option value="accessories">Accessories</option>
                    </select>
                    <lable className="form-lable">Product Image</lable>
                    <input type="file"
                        className="form-control"
                        required
                        accept="image/*"
                        onChange={(e) => {
                            setproductImage(e.target.files[0]);

                        }}
                    />
                    <button className="btn btn-danger">Add product</button>
                </form>
            </div>
        </div>
    );
}
export default Addproduct;