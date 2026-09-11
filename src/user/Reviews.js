
import "./Reviews.css";

function Reviews() {
    const reviews = [
        {
            name: "Rahul Patel",
            rating: 5,
            review:
                "Absolutely love my new watch! The design is elegant and the quality is excellent. Perfect for both office and casual wear."
        },
        {
            name: "Priya Shah",
            rating: 5,
            review:
                "Beautiful collection and amazing quality. My watch looks even better in person. Really happy with my purchase!"
        },
        {
            name: "Aarav Mehta",
            rating: 4,
            review:
                "The watch has a premium look and feels comfortable on the wrist. Delivery was smooth and the packaging was impressive."
        },
        {
            name: "Neha Patel",
            rating: 5,
            review:
                "I was looking for a classy watch and found exactly what I wanted at Tick Tock Time. Highly recommended!"
        }
    ];

    return (
        <section className="reviews-section">
            <div className="reviews-heading">
                <p>WHAT OUR CUSTOMERS SAY</p>
                <h2>Customer Reviews</h2>
                <span>
                    Discover what our customers think about Tick Tock Time.
                </span>
            </div>

            <div className="reviews-container">
                {reviews.map((item, index) => (
                    <div className="review-card" key={index}>

                        <div className="review-stars">
                            {"★".repeat(item.rating)}
                            {"☆".repeat(5 - item.rating)}
                        </div>

                        <p className="review-text">
                            "{item.review}"
                        </p>

                        <div className="customer">
                            <div className="customer-avatar">
                                {item.name.charAt(0)}
                            </div>

                            <div>
                                <h4>{item.name}</h4>
                                <span>Verified Customer</span>
                            </div>
                        </div>

                    </div>
                ))}
            </div>
        </section>
    );
}

export default Reviews;

