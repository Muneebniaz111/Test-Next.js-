import Image from 'next/image';

export default function OwnSection() {
  return (
    <section className="own-section" id="own">
      <div className="container-fluid px-4">
        <div className="own-wrapper">
          {/* Left Section: For Agents */}
          <div className="own-left-section">
            <h3 className="for-agents-title">For Agents</h3>
            <div className="for-agents-image">
              <Image
                src="/service-property-management.png"
                alt="For Agents"
                width={300}
                height={280}
              />
            </div>
          </div>

          {/* Right Section: Own UAE Real Estate */}
          <div className="own-right-section">
            <h2 className="own-title-centered">
              Own <span className="own-title-light">UAE Real Estate</span>
            </h2>
            <div className="own-main-image">
              <Image
                src="/Buildng.png"
                alt="Building"
                width={400}
                height={320}
              />
            </div>
            <div className="own-text-content">
              <p className="own-text-bold">At Agareo, our agents don't just represent the brand</p>
              <p className="own-text-grey">
                they grow with it. We equip top performers with the tools, leads, and support to build a thriving career across Dubai, Abu Dhabi, Sharjah, and beyond. You're not just closing deals, you're building a legacy in one of the world's most dynamic property markets.
              </p>
            </div>
            <div className="own-button-divider"></div>
            <button className="btn-join-agareo">Join Agareo <span>→</span></button>
          </div>
        </div>
      </div>
    </section>
  );
}
