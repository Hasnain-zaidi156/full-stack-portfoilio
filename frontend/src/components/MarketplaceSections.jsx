import {
  FREELANCER_PROFILE,
  FIVERR_PROFILE,
  freelancerServices,
  fiverrGigs,
} from '../data/marketplaceData';

const ArrowIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

const PlatformMark = ({ platform }) => (
  <span className={`market-platform-mark ${platform}`} aria-hidden="true">
    {platform === 'freelancer' ? 'F' : 'fi'}
  </span>
);

function FreelancerSection() {
  return (
    <section id="freelancer" className="section marketplace-section freelancer-section">
      <div className="wrap">
        <div className="section-head marketplace-head">
          <div>
            <span className="eyebrow">Freelancer.com catalog</span>
            <h2>Freelancer <em>services</em></h2>
            <p className="section-sub">
              Eight active development services with custom covers and hourly rates matched to the work.
            </p>
          </div>
          <a className="btn-outline marketplace-profile-link" href={FREELANCER_PROFILE} target="_blank" rel="noreferrer">
            <PlatformMark platform="freelancer" />
            View Freelancer profile
            <ArrowIcon />
          </a>
        </div>

        <div className="market-grid market-grid-four">
          {freelancerServices.map((service, index) => (
            <a className="market-card" href={service.url} target="_blank" rel="noreferrer" key={service.title}>
              <div className="market-media market-media-freelancer">
                <img
                  src={service.image}
                  alt={service.title}
                  loading={index === 0 ? 'eager' : 'lazy'}
                  decoding="async"
                  width="1200"
                  height="900"
                />
              </div>
              <div className="market-body">
                <h3>{service.title}</h3>
                <p>{service.summary}</p>
                <div className="market-tags">
                  {service.tags.map((tag) => <span key={tag}>{tag}</span>)}
                </div>
                <div className="market-foot">
                  <span className="market-price">{service.price}</span>
                  <span className="market-cta">View service <ArrowIcon /></span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

function FiverrSection() {
  return (
    <section id="fiverr" className="section marketplace-section fiverr-section">
      <div className="wrap">
        <div className="section-head marketplace-head">
          <div>
            <span className="eyebrow">Fiverr gigs</span>
            <h2>Fiverr <em>marketplace</em></h2>
            <p className="section-sub">
              Four active gigs with the same thumbnails used on Fiverr. Open a card to view the live gig.
            </p>
          </div>
          <a className="btn-outline marketplace-profile-link" href={FIVERR_PROFILE} target="_blank" rel="noreferrer">
            <PlatformMark platform="fiverr" />
            View Fiverr profile
            <ArrowIcon />
          </a>
        </div>

        <div className="market-grid market-grid-four">
          {fiverrGigs.map((gig, index) => (
            <a className="market-card" href={gig.url} target="_blank" rel="noreferrer" key={gig.title}>
              <div className="market-media market-media-fiverr">
                <img
                  src={gig.image}
                  alt={gig.title}
                  loading={index === 0 ? 'eager' : 'lazy'}
                  decoding="async"
                  width="1280"
                  height="769"
                />
              </div>
              <div className="market-body">
                <h3>{gig.title}</h3>
                <p>{gig.summary}</p>
                <div className="market-tags">
                  <span>{gig.tag}</span>
                  <span>Active gig</span>
                </div>
                <div className="market-foot">
                  <span className="market-price market-price-muted">Live Fiverr gig</span>
                  <span className="market-cta">View gig <ArrowIcon /></span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function MarketplaceSections() {
  return (
    <>
      <FreelancerSection />
      <FiverrSection />
    </>
  );
}
