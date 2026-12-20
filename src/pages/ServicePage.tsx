import { Link, useParams } from 'react-router-dom';
import PageShell from '../components/layout/PageShell';
import NotFoundPage from './NotFoundPage';
import { SERVICES, getServiceBySlug } from '../data/services';
import { SITE } from '../data/site';

export default function ServicePage() {
  const { slug = '' } = useParams();
  const service = getServiceBySlug(slug);
  if (!service) return <NotFoundPage />;

  return (
    <PageShell>
      <main>
        <section className="cap-hero">
          <div className="cap-hero-bg" aria-hidden="true" />
          <div className="cap-hero-content">
            <span className="cap-meta">SERVICES / {service.name.toUpperCase()}</span>
            <h1 className="cap-title svc-title">
              <span className="cap-title-anton">{service.heading[0]}</span>{' '}
              <span className="cap-title-anton">{service.heading[1]}</span>
            </h1>
            <p className="cap-supporting">{service.intro}</p>
          </div>
        </section>

        <section className="cap-models">
          <h2 className="cap-models-heading">{service.name.toUpperCase()}</h2>
          <p className="svc-overview">{service.overview}</p>
          <h2 className="cap-models-heading">WHAT IS INCLUDED</h2>
          <ul className="svc-list">
            {service.includes.map(item => <li key={item}>{item}</li>)}
          </ul>
          <h2 className="cap-models-heading">WHEN IT HELPS</h2>
          <div className="cap-models-grid">
            {service.fit.map(f => (
              <div key={f.title} className="cap-model-card">
                <h3 className="cap-model-title">{f.title.toUpperCase()}</h3>
                <p className="cap-model-desc">{f.body}</p>
              </div>
            ))}
          </div>
          <div className="svc-actions">
            <Link to="/contact" className="cap-cta">
              START A CONVERSATION <span aria-hidden="true">↗</span>
            </Link>
            <a href={SITE.phoneHref} className="svc-call">CALL {SITE.phone}</a>
          </div>
        </section>

        <nav className="cap-models" aria-label="Other services">
          <h2 className="cap-models-heading">MORE SERVICES</h2>
          <ul className="svc-list">
            {SERVICES.filter(s => s.slug !== service.slug).map(s => (
              <li key={s.slug}><Link to={`/services/${s.slug}`}>{s.name}</Link></li>
            ))}
          </ul>
        </nav>
      </main>
    </PageShell>
  );
}
