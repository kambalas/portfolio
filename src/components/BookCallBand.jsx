import { trackBookCall, trackNavClick } from '../lib/analytics';
import user_info from '../data/user_info.js';

/** Closing call to action on project and service pages. */
function BookCallBand({ heading, text, location }) {
  return (
    <section className="border-t border-hairline py-16 text-center">
      <h2 className="font-serif text-[32px] sm:text-[40px] font-normal leading-tight text-ink">{heading}</h2>
      <p className="mt-4 mx-auto max-w-[520px] text-[17px] leading-[1.6] text-muted">{text}</p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-5">
        <a
          href={user_info.contact.calendly}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackBookCall(location)}
          className="rounded-full bg-clay px-7 py-3.5 text-[15px] font-semibold text-clayink hover:bg-clay-hover transition-colors duration-300"
        >
          Book a 30 min intro call
        </a>
        <a
          href="/#contact"
          onClick={() => trackNavClick('Send a message', '/#contact', false)}
          className="text-[15px] font-semibold text-ink border-b-2 border-clay pb-0.5 hover:text-clay transition-colors duration-300"
        >
          Send a message
        </a>
      </div>
    </section>
  );
}

export default BookCallBand;
