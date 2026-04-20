import Image from 'next/image';

const BeyondCard = ({ image, title }: { image: string; title: string }) => (
  <div className="beyond-card">
    <div className="beyond-card-image">
      <Image src={`/${image}`} alt={title} width={400} height={300} />
    </div>
    <div className="beyond-card-content">
      <h3 className="beyond-card-title">{title}</h3>
      <a href="#" className="beyond-card-link">Learn More <span>→</span></a>
    </div>
  </div>
);

export default function BeyondSection() {
  return (
    <section className="beyond-section" id="beyond">
      <div className="container-fluid px-4">
        <div className="beyond-header">
          <h2 className="beyond-title">Beyond Buying and Selling</h2>
          <p className="beyond-description">
            The UAE property market moves fast and so do we. Our experts offer continued support beyond the transaction, helping you protect and grow your investment in one of the world's most exciting real estate markets.
          </p>
          <button className="btn-discover">Discover More Services <span>→</span></button>
        </div>

        <div className="beyond-cards">
          <BeyondCard image="M&HF.png" title="Mortgage & Home Finance" />
          <BeyondCard image="PM.png" title="Property Management" />
          <BeyondCard image="O&DA.png" title="Off-Plan & Development Advisory" />
        </div>
      </div>
    </section>
  );
}
