import Image from 'next/image';

export default function AboutSection() {
  return (
    <section className="about-section" id="about">
      <div className="container-fluid px-4">
        <div style={{ maxWidth: '56rem', margin: '0 auto' }}>
          <div className="about-header">
            <h2 className="about-title">
              <span className="about-title-bold">This isn't just</span>
              <span className="about-title-light"> about property.</span>
            </h2>
          </div>
          <div className="about-image-container">
            <Image
              src="/ss.png"
              alt="About AGAREO"
              className="about-image"
              width={600}
              height={400}
              priority
            />
          </div>
          <div className="about-content">
            <p className="about-description-bold">
              It's about ambition. Lifestyle. Building something that lasts. You're looking for the right fit.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
