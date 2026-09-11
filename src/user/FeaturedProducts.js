import { Link } from "react-router-dom";
import "./FeaturedProducts.css";

function FeaturedProducts() {
    const products = [
        {
            id: 1,
            name: "Classic Black",
            category: "Men's Watch",
            price: "₹2,999",
            image: "https://i.pinimg.com/736x/d1/7e/01/d17e0183c01f3da7b0b7b500c41bb0e3.jpg"
        },
        {
            id: 2,
            name: "Royal Silver",
            category: "Men's Watch",
            price: "₹3,499",
            image: "https://th.bing.com/th/id/OIP.f_9tPpjGe9bUr8yy-2yu4QHaIl?w=152&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"
        },
        {
            id: 3,
            name: "Elegant Rose",
            category: "Women's Watch",
            price: "₹3,999",
            image: "https://tse1.mm.bing.net/th/id/OIP.8Ozk33nOdQcdHggKjAgtAQHaHa?r=0&w=1000&h=1000&rs=1&pid=ImgDetMain&o=7&rm=3"
        }
    ];

    return (
        <section className="featured-section">

            <div className="featured-heading">
                <p>OUR COLLECTION</p>
                <h2>Featured Watches</h2>
                <span>
                    Discover our most stylish and popular timepieces.
                </span>
            </div>

            <div className="featured-container">

                {products.map((product) => (
                    <div className="featured-card" key={product.id}>

                        <div className="featured-image">
                            <img
                                src={product.image}
                                alt={product.name}
                            />
                        </div>

                        <div className="featured-info">
                            <span>{product.category}</span>

                            <h3>{product.name}</h3>

                            <p>{product.price}</p>

                            <Link
                                to="/collection"
                                className="view-product"
                            >
                                View Product →
                            </Link>
                        </div>

                    </div>
                ))}

            </div>

            <div className="explore-container">
                <Link
                    to="/collection"
                    className="explore-btn"
                >
                    Explore Collection
                    <span>→</span>
                </Link>
            </div>

        </section>
    );
}

export default FeaturedProducts;
