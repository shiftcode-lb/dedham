import { Link } from 'react-router-dom';
import PageMeta from '../components/PageMeta';
import SchemaMarkup from '../components/SchemaMarkup';
import { blogPath, blogPosts } from '../data/blog';
import { blogPostSchema, breadcrumbSchema } from '../data/schema';
import { BTN_TEAL } from '../styles/buttons';
import { SITE_CONTAINER } from '../styles/container';

// One component for the /blog/ index and each /blog/<slug>/ post.
export default function Blog({ post }) {
  if (!post) {
    return (
      <>
        <PageMeta
          title="Blog | Airport Travel Tips from Dedham Airport Taxi"
          description="Practical tips for getting to and from Boston Logan Airport from Dedham and the South Shore and Route 128 towns."
          path="/blog"
        />
        <SchemaMarkup schema={breadcrumbSchema([['Blog', '/blog']])} />
        <section className="py-16 max-[600px]:py-12 bg-off-white">
          <div className={`${SITE_CONTAINER} max-w-[820px]`}>
            <h1 className="font-semibold text-[38px] max-[600px]:text-[28px] text-turquoise leading-[1.2] mb-8">
              Airport Travel Tips
            </h1>
            <ul className="grid gap-4">
              {blogPosts.map((p) => (
                <li key={p.slug}>
                  <Link to={`${blogPath(p.slug)}/`} className="block border border-line rounded-xl bg-white p-5 hover:border-turquoise transition-colors">
                    <span className="block text-[20px] font-semibold text-turquoise-dark mb-1">{p.title}</span>
                    <span className="text-[14px] text-muted">{p.description}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </>
    );
  }

  return (
    <>
      <PageMeta title={`${post.title} | Dedham Airport Taxi`} description={post.description} path={blogPath(post.slug)} />
      <SchemaMarkup
        schema={[
          breadcrumbSchema([['Blog', '/blog'], [post.title, blogPath(post.slug)]]),
          blogPostSchema(post),
        ]}
      />
      <article className="py-16 max-[600px]:py-12 bg-off-white">
        <div className={`${SITE_CONTAINER} max-w-[760px]`}>
          <nav aria-label="Breadcrumb" className="text-[13px] text-muted mb-6">
            <Link to="/" className="hover:text-turquoise">Home</Link>
            {' / '}
            <Link to="/blog/" className="hover:text-turquoise">Blog</Link>
          </nav>
          <h1 className="font-semibold text-[34px] max-[600px]:text-[26px] text-turquoise leading-[1.2] mb-3">{post.title}</h1>
          <p className="text-[13px] text-muted mb-8">
            <time dateTime={post.date}>Published {post.date}</time>
          </p>
          {post.body.map(([tag, text], i) =>
            tag === 'h2' ? (
              <h2 key={i} className="font-semibold text-[22px] text-turquoise mt-8 mb-3">{text}</h2>
            ) : (
              <p key={i} className="text-[16px] text-charcoal leading-[1.65] mb-4">{text}</p>
            ),
          )}
          <div className="mt-10 flex flex-wrap gap-4">
            <Link to="/contact/" className={BTN_TEAL}>Request a Ride</Link>
            <Link to="/logan-airport-car-service/" className="inline-flex items-center text-turquoise-dark underline px-2">
              Logan Airport car service
            </Link>
          </div>
        </div>
      </article>
    </>
  );
}
