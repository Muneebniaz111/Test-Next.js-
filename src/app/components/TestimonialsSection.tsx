'use client';

import Image from 'next/image';
import { useState } from 'react';

export default function TestimonialsSection() {
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  const testimonials = [
    {
      id: 1,
      text: 'Michael was a great realtor. Such a hard worker, dedicated to helping us find the perfect neighborhood, price point and home. He\'s a workaholic so he was available morning, noon and night. Tireless and dedicated. Would recommend him 100%!',
      author: 'BERNADETTE HOGAN',
      rating: '★★★★★',
    },
    {
      id: 2,
      text: 'Excellent service and attention to detail. Would definitely recommend to anyone looking for property in UAE.',
      author: 'JOHN SMITH',
      rating: '★★★★★',
    },
    {
      id: 3,
      text: 'Amazing experience working with their team. Very professional and knowledgeable about the market.',
      author: 'SARAH JOHNSON',
      rating: '★★★★★',
    },
    {
      id: 4,
      text: 'Best real estate service I\'ve experienced. Highly recommend!',
      author: 'AHMED ALI',
      rating: '★★★★★',
    },
    {
      id: 5,
      text: 'Outstanding support from start to finish. Made the entire process smooth and stress-free.',
      author: 'FATIMA KHAN',
      rating: '★★★★★',
    },
  ];

  return (
    <section className="testimonials-section" id="testimonials">
      <div className="container-fluid px-4">
        <h2 className="testimonials-title">
          Don't Take 
          <span className="testimonials-title-light"> Our Word for It.</span>
        </h2>
        <div className="testimonials-container">
          <div className="testimonials-image">
            <Image
              src="/Gallery.png"
              alt="Testimonial Image"
              width={500}
              height={400}
            />
          </div>
          <div className="testimonials-content">
            <div className="testimonials-top-line"></div>
            <div className="testimonials-dots">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  className={`dot ${index === activeTestimonial ? 'active' : ''}`}
                  onClick={() => setActiveTestimonial(index)}
                >
                  {index + 1}
                </button>
              ))}
            </div>
            <div className="testimonials-header">
              <div className="testimonials-quote-wrapper">
                <div className="testimonials-quote">"</div>
              </div>
            </div>
            <p className="testimonials-text">
              {testimonials[activeTestimonial].text}
            </p>
            <div className="testimonials-footer">
              <p className="testimonials-author">{testimonials[activeTestimonial].author}</p>
              <span className="testimonials-separator">/</span>
              <div className="testimonials-rating">{testimonials[activeTestimonial].rating}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
