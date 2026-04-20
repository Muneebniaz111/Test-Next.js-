import Image from 'next/image';

const BlogPost = ({ image, date, title, description }: { image: string; date: string; title: string; description: string }) => (
  <article className="blog-post">
    <div className="blog-post-image">
      <Image src={`/${image}`} alt={title} width={400} height={250} />
    </div>
    <div className="blog-post-content">
      <p className="blog-post-date">{date}</p>
      <h3 className="blog-post-title">{title}</h3>
      <p className="blog-post-desc">{description}</p>
      <a href="#" className="blog-post-link">Read More <span>→</span></a>
    </div>
  </article>
);

export default function BlogSection() {
  const blogPosts = [
    {
      image: '&R.png',
      date: '2025-02-23',
      title: 'Insights & Resources',
      description: 'One aspect of the full property market with expert insights and viewpoints Our blogs and resources feature ideas about properties Dubai Abu Dhabi and beyond',
    },
    {
      image: 'Market.png',
      date: '2025-01-02',
      title: 'January 2026 UAE Market Update',
      description: 'Investing is booming in the US real estate market See the Government Capital Markets and Business Sectors The months are showing up',
    },
    {
      image: 'D.png',
      date: '2025-01-05',
      title: "The Dubai's Key: Why January is a Smart Time to Buy",
      description: 'Why January I the new time to buy is Dubai Is it The government wants people to invest and they are giving back incentives rebates and',
    },
  ];

  return (
    <section className="blog-section" id="blog">
      <div className="container-fluid px-4">
        <div className="blog-header">
          <div className="blog-header-content">
            <h2 className="blog-title">
              Blog & 
              <span className="blog-title-light"> Resources</span>
            </h2>
            <p className="blog-description">
              See how we've helped clients achieve their real estate dreams, one successful move at a time.
            </p>
          </div>
          <div className="blog-header-button">
            <a href="#" className="btn-blog">Visit Our Blog <span>→</span></a>
          </div>
        </div>

        <div className="blog-posts">
          {blogPosts.map((post, index) => (
            <BlogPost key={index} {...post} />
          ))}
        </div>
      </div>
    </section>
  );
}
