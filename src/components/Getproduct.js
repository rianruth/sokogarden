import { useState, useEffect } from "react"; //for state management
import axios from "axios"; //for API access
import { Link, useNavigate } from "react-router-dom"; //used to link other components

const Getproduct = () => {
    // initialize the hooks
    const [products, setProducts] = useState([]); //empty array
    const [loading, setLoading] = useState(""); //loading message to show loading state
    const [error, setError] = useState(""); //error message to show when error occurs

    // create an Object of useNavigate()
    const navigate = useNavigate();

    //specify the location of images
    const img_url = "https://rianruth.alwaysdata.net/static/images/";

    // function to help fetch the data
    const getProducts = async () => {
        //set the state loading
        setLoading ("Please wait, we are retrieving the products..");

        //try - catch to assist managing the process
        try{
            const response = await axios.get("https://rianruth.alwaysdata.net/api/get_products_details");
            setProducts(response.data);
            setLoading("");

        }catch(error) {
            setLoading("");
            setError("There is an error while retrieving the product!");

        }


    }

    //useEffect to help trigger the process of product fetching once the component has fully loaded
    useEffect(() =>  {
        // call the function responsible for fetching the product
        getProducts();
    }, [])

    

    return(
        <div className="container">
            <div className="row ">
                <h3 className="mt-5 text-white"><b>AVAILABLE PRODUCT</b></h3>

                {/* bind the variables */}
                {loading && <p className="text-success">{loading}</p>}
                {error && <p className="text-danger">{error}</p>}

                {/* map the products and display them */}
                {products.map((product) => (
                    //create a ui for each product to be displayed on 
                    <div className="col-md-4 justify-content-center mb-5" 
                    key={product.id}>
                        {/* card to help display the products */}
                        <div className="card shadow card-margin hover-card image-wrapper">
                            {/* product image */}
                            <img 
                                className="card-img-top p-2"
                                src={img_url + product.product_photo}
                                alt={product.product_name}
                                width={"1000px"}
                                height={"300px"}
                                // style={{height: '350px', width: '300px' }}
                                
                            />

                            <div className="card-body text-center card shadow card margin">
                            <h5 className="card-tittle">{product.product_name}</h5>
                            <p className="text-muted text-dark">{product.product_description}</p>
                            <b className="product-price">{product.product_cost} KES</b> <br />

                            {/* button */}
                            <button
                                className="btn text-warning mt-3 w-100 purchase-btn"
                                onClick={() => navigate('/makepayment', {state : {product}})}
                            >
                                {/* function to assist in making the button interactive */}

                                PURCHASE NOW


                            </button>

                        </div>


                            

                        </div>
                        
                </div>
            ))}
            
        </div>
        </div>
    )
}

export default Getproduct;