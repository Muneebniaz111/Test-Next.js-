export default function ServicesSection() {
  return (
    <section className="services-section" id="services">
      <div className="container-fluid px-4">
        <div className="services-container">
          <div className="services-left">
            <p className="services-label">Services</p>
            
            <div className="services-item">
              <div className="services-item-header">
                <span className="services-number-inline">1</span>
                <h3 className="services-item-title">Buy</h3>
              </div>
              <div className="services-item-divider"></div>
              <p className="services-item-desc">
                In tandem with expert backed by UAE market expertise legal guidance and mortgage specialists joined to advise the best buy options in the Emirates
              </p>
            </div>

            <div className="services-item">
              <div className="services-item-header">
                <span className="services-number-inline">2</span>
                <h3 className="services-item-title">Sell</h3>
              </div>
              <div className="services-item-divider"></div>
              <p className="services-item-desc">
                Set foot off at the right price Your listing gets prominence on our portal and agents who don't snap until the right buyer signs
              </p>
            </div>

            <div className="services-item">
              <div className="services-item-header">
                <span className="services-number-inline">3</span>
                <h3 className="services-item-title">Rent</h3>
              </div>
              <div className="services-item-divider"></div>
              <p className="services-item-desc">
                Access exclusive rental listings carefully curated from short-term holiday homes to long-term leases across Dubai Abu Dhabi and Sharjah Our agents know the markets, the laws
              </p>
            </div>
          </div>

          <div className="services-right">
            <p className="services-main-title">
              How <span className="services-main-title-bold">Agareo</span>
            </p>
            <p className="services-main-title">Can Help You</p>
            
            <div className="services-benefits">
              Buy<br />
              Sell<br />
              Rent
            </div>

            <div className="services-bottom-section">
              <p className="services-bottom-text">
                <span className="services-bottom-text-bold">Our certified agents guide you through every </span>
                <span className="services-bottom-text-grey">stage of UAE property with expert knowledge and reliable local support</span>
              </p>
              <button className="btn-services">Get Started with Agareo <span>→</span></button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
