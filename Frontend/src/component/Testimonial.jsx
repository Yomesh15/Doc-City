import React from "react";
import "../css/testimonials.css";

const reviews = [
  {
    name: "Rahul Sharma",
    city: "Jaipur",
    rating: 5,
    text: "Very easy to book doctors. Found a cardiologist within minutes!",
    image: "https://randomuser.me/api/portraits/men/32.jpg"
  },
  {
    name: "Neha Verma",
    city: "Delhi",
    rating: 4,
    text: "Clean UI and smooth booking experience. Highly recommend.",
    image: "https://randomuser.me/api/portraits/women/44.jpg"
  },
  {
    name: "Amit Singh",
    city: "Mumbai",
    rating: 5,
    text: "Saved my time. No more waiting in long queues.",
    image: "https://randomuser.me/api/portraits/men/76.jpg"
  }
];

export const Testimonial = () => {
  return (
    <section className="testimonials">
      <h2 className="section-title">What Our Users Say</h2>

      <div className="testimonial-container">
        {reviews.map((review, index) => (
          <div className="testimonial-card" key={index}>
            
            {/* Top */}
            <div className="user-info">
              <img src={review.image} alt="user" />
              <div>
                <h4>{review.name}</h4>
                <p>{review.city}</p>
              </div>
            </div>

            {/* Stars */}
            <div className="stars">
              {"⭐".repeat(review.rating)}
            </div>

            {/* Review */}
            <p className="review-text">"{review.text}"</p>

          </div>
        ))}
      </div>
    </section>
  );
};