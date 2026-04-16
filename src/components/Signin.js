import { Link, useNavigate} from "react-router-dom";
import { useState } from "react"; //for state managament
import axios from "axios"; //allows for API access

const Signin = () => {

    // initialize the hooks to be used to update different states
    const [email, setEmail] = useState("");
    const [password, setPasswd] = useState("");
    const [loading, setLoading] = useState("");
    const [error, setError] = useState("");
    const navigate = useNavigate();

    // function help submit the data to api

    const submit = async (e) => {
        e.preventDefault();

        //set the state to be loading
        setLoading("Please wait as we log you in");

        // add the data to the fotm object
        try{

            const data = FormData ();
            data.append('email', email);
            data.append('passwd', password);

            //post the data to the API
            const response = await axios.post("http://rianruth.alwaysdata.net/api/signin", data);

            setLoading(""); //after successful posting, clear the loading message
            //check if the response has user item

            if(response.data.user) {
                //if the user is found, store user details in localstorage,
                //redirect to getproducts
                navigate("/")

            } else{
                //user not found, show error message
                setError("Login Failed! Please Try Again")

            }
            

        }catch(error) {
            setLoading("");
            setError("There was a server Error")

        }
    }

    return(
        <div className="row justify-content-center mt-5">
            <div className="col-md-6 card shadow p-4">
                <h2 className="text-primary">Sign In</h2>

                <form onSubmit={submit}>
                    {/* bind states */}

                    {loading}
                    {error}

                    <input 
                    type="email"
                    className="form-control mb-3"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="email"
                    required
                    />
                    <input 
                    type="passwd"
                    className="form-control mb-3"
                    value={password}
                    onChange={(e) => setPasswd(e.target.value)}
                    placeholder="passwd"
                    required
                    />
                    <button type="submit" className="btn btn-primary w-100">Log in</button>

                </form>

                Do you have an account? <Link to='/signup'>Create account</Link>

            </div>

        </div>
    )
}

export default Signin;