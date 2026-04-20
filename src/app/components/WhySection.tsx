export default function WhySection() {
  return (
    <section className="why-section" id="why">
      <div className="container-fluid">
        <div className="why-container">
          <div>
            <p className="why-label">Why Find</p>
          </div>
          <div className="why-content">
            <h2 className="why-title">
              <span className="why-title-bold">Your goals are evolving. Don't just find property—find your future.</span>
            </h2>
            <p className="why-description">We guide you through the UAE real estate market with clarity and confidence.</p>
          </div>
        </div>
        <div className="why-video-container">
          <div className="why-video">
            <video autoPlay playsInline muted loop>
              <source src="/aqareo realstate.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>
        </div>
      </div>
    </section>
  );
}
