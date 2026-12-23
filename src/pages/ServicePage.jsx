import { useEffect, useRef } from 'react';
import { useParams } from 'react-router-dom';
import NotFound from './404';
import PageLayout from '../components/PageLayout';
import ProjectCards from '../components/ProjectCards';
import BookCallBand from '../components/BookCallBand';
import TestimonialCard from '../components/TestimonialCard';
import services from '../data/services.js';
import user_info from '../data/user_info.js';
import { FiExternalLink } from 'react-icons/fi';
import { trackBookCall, trackOutbound } from '../lib/analytics';
import { useScrollDepth } from '../hooks/useScrollDepth';
import { usePageEngagement } from '../hooks/usePageEngagement';
import { useInteractionQuality } from '../hooks/useInteractionQuality';

const sectionHeading = 'font-serif text-[28px] sm:text-[32px] font-normal text-ink';

function ServiceHero({ service }) {
  return (
    <section className="bg-[#2a241f] text-[#fff1e6]">
      <div className="wrap grid grid-cols-1 lg:grid-cols-[1.1fr_1fr] gap-10 lg:gap-14 items-center py-12 md:py-16">
        <div>
          <h1 className="font-serif text-[36px] sm:text-[46px] font-normal leading-[1.1]">{service.title}</h1>
          <p className="mt-6 text-[17px] sm:text-[18px] leading-[1.6] text-[#cdbdac]">{service.intro}</p>
          <a
            href={user_info.contact.calendly}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackBookCall(`service_${service.slug}_hero`)}
            className="mt-8 inline-block rounded-full bg-[#ddbea9] px-7 py-3.5 text-[15px] font-bold text-[#2a241f] hover:bg-[#e8cdb9] transition-colors duration-300"
          >
            Book a 30 min intro call
          </a>
        </div>
        <img
          src={`/${service.image}`}
          alt={service.imageAlt}
          width={service.imageSize.width}
          height={service.imageSize.height}
          loading="eager"
          fetchPriority="high"
          decoding="async"
          className="w-full h-auto rounded-2xl"
        />
      </div>
    </section>
  );
}

function ServiceScope({ service }) {
  return (
    <section className="py-14">
      <h2 className={sectionHeading}>{service.scopeHeading}</h2>
      <dl className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-x-14 gap-y-8">
        {service.scope.map((item) => (
          <div key={item.title} className="border-t border-hairline pt-5">
            <dt className="font-serif text-[21px] text-ink">{item.title}</dt>
            <dd className="mt-2 text-[16px] leading-[1.65] text-muted">{item.text}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

function ServiceDemos({ service }) {
  return (
    <section className="border-t border-hairline py-14">
      <h2 className={sectionHeading}>{service.demosHeading}</h2>
      <p className="mt-3 text-[16px] leading-[1.65] text-muted">{service.demosIntro}</p>
      <ul className="mt-6 flex flex-wrap gap-3">
        {service.demos.map((demo) => (
          <li key={demo.url}>
            <a
              href={demo.url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackOutbound(demo.url, demo.label, `service_${service.slug}`)}
              className="inline-flex items-center gap-2 rounded-full border border-hairline px-5 py-3 text-[15px] font-semibold text-ink hover:border-clay hover:text-clay transition-colors duration-200"
            >
              {demo.label}
              <FiExternalLink aria-hidden="true" />
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

function ServiceReviews({ reviews }) {
  return (
    <section className="border-t border-hairline py-14">
      <h2 className={sectionHeading}>Client reviews</h2>
      <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
        {reviews.map((review) => (
          <TestimonialCard key={review.author} {...review} />
        ))}
      </div>
    </section>
  );
}

function ServiceFaq({ faqs }) {
  return (
    <section className="border-t border-hairline py-14">
      <h2 className={sectionHeading}>Common questions</h2>
      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-x-14 gap-y-8">
        {faqs.map((faq) => (
          <div key={faq.question}>
            <h3 className="text-[17px] font-bold text-ink">{faq.question}</h3>
            <p className="mt-2 text-[16px] leading-[1.65] text-muted">{faq.answer}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function ServicePage() {
  const { slug } = useParams();
  const service = services.find((s) => s.slug === slug);

  // Hooks must run before the not-found early return below.
  const maxScrollRef = useScrollDepth(slug);
  const currentSectionRef = useRef(`service:${slug}`);
  currentSectionRef.current = `service:${slug}`;
  usePageEngagement({ maxScrollRef, currentSectionRef, resetKey: slug });
  useInteractionQuality(currentSectionRef);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [slug]);

  if (!service) return <NotFound />;

  const reviews = service.reviews.map((index) => user_info.testimonials[index]);

  return (
    <PageLayout>
      <ServiceHero service={service} />
      <div className="wrap">
        <ServiceScope service={service} />
        {service.demos && <ServiceDemos service={service} />}
        <ProjectCards slugs={service.projects} heading={service.projectsHeading} />
        {reviews.length > 0 && <ServiceReviews reviews={reviews} />}
        <ServiceFaq faqs={service.faqs} />
        <BookCallBand heading={service.ctaHeading} text={service.ctaText} location={`service_${service.slug}`} />
      </div>
    </PageLayout>
  );
}

export default ServicePage;
