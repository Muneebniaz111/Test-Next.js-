export default function SimplifiedSection() {
  return (
    <section className="simplified-section" id="simplified">
      <div className="container-fluid px-4">
        <div className="simplified-container">
          <div className="simplified-left">
            <h2 className="simplified-title">
              <span className="simplified-title-bold">UAE Real Estate,</span>
            </h2>
            <p className="simplified-subtitle">Simplified</p>
            <button className="btn-search">Start Your Search <span>→</span></button>
          </div>
          <div className="simplified-right">
            <p className="steps-label">Steps:</p>
            <ul className="steps-list">
              <li className="steps-item">
                <div className="steps-item-wrapper">
                  <span className="steps-item-title">Talk to a Real Expert</span>
                  <span className="steps-item-desc">We connect you with a UAE-certified agent who truly listens</span>
                </div>
              </li>
              <li className="steps-item">
                <div className="steps-item-wrapper">
                  <span className="steps-item-title">Get Clarity</span>
                  <span className="steps-item-desc">We define what you actually need, not just what's available in the market.</span>
                </div>
              </li>
              <li className="steps-item">
                <div className="steps-item-wrapper">
                  <span className="steps-item-title">Move Forward</span>
                  <span className="steps-item-desc">We find the property that fits and make the deal happen.</span>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
