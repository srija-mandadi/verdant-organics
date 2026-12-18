import { Link } from 'react-router-dom'
import { faqs } from '../data.js'
import vegetables from '../assets/images/Categories/Vegtables-Verdant.webp'
import './About.css'

const Draft = ({ children }) => <p><span className="draft">Draft</span> {children}</p>

export function About() {
  return (
    <article className="about-page">
      <section className="about-hero">
        <div className="about-wrap">
          <span className="about-eyebrow">Our Story</span>
          <h1>Rooted in honesty,<br />built for Indian kitchens.</h1>
          <p>
            Verdant Organics began with a quiet frustration: buying everyday groceries had become too
            cluttered, too opaque, and too disconnected from where food actually comes from. We're
            building a calmer, clearer way to stock your kitchen—one honest detail at a time.
          </p>
        </div>
      </section>

      <section className="about-wrap about-philosophy">
        <div className="about-photo">
          <img src={vegetables} alt="Freshly harvested produce arranged neatly" />
        </div>
        <div className="about-copy">
          <span className="about-eyebrow">Why we exist</span>
          <h2>Less noise on the label. More care inside the crate.</h2>
          <p>
            Modern grocery aisles are full of vague buzzwords and inflated promises. We prefer to do
            the opposite—strip away the unnecessary jargon and focus on what genuinely matters:
            practical sourcing, clear storage advice, and food that fits the rhythm of real home cooking.
          </p>
          <p>
            Whether it's a staple you reach for every morning or a seasonal ingredient you're trying
            for the first time, we believe you should always know what you're bringing into your home
            and how to keep it at its best.
          </p>
          <blockquote>
            "Good grocery stewardship isn't about perfection—it's about being transparent about every
            choice along the way."
          </blockquote>
        </div>
      </section>

      <section className="about-commitments">
        <div className="about-wrap about-commitments-grid">
          <div className="about-commitments-intro">
            <span className="about-eyebrow">What we stand for</span>
            <h2>A slower, clearer standard for everyday food.</h2>
            <p>
              Instead of chasing trends or inflating claims, we hold ourselves to a few practical
              commitments across everything we build.
            </p>
          </div>
          <div className="about-commitment-list">
            <div>
              <h3>No inflated claims</h3>
              <p>
                If a farm detail, certification, or sourcing note hasn't been properly verified, we
                don't publish it. Honesty beats marketing copy.
              </p>
            </div>
            <div>
              <h3>Calm over clutter</h3>
              <p>
                We deliberately keep our range focused on ingredients people actually cook with—making
                decisions lighter and less overwhelming.
              </p>
            </div>
            <div>
              <h3>Built to grow responsibly</h3>
              <p>
                Every supplier partnership, packaging change, and storage guide is refined gradually
                so quality keeps pace as we expand.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="about-wrap about-principles">
        <div className="about-principles-heading">
          <div>
            <span className="about-eyebrow">Our principles</span>
            <h2>Small decisions that add up.</h2>
          </div>
          <p>
            We treat sustainability as an ongoing practice—reducing waste where we can without
            compromising food safety.
          </p>
        </div>
        <div className="about-principle-cards">
          <div>
            <h3>Right-sized packing</h3>
            <p>
              Oversized boxes and unnecessary fillers create avoidable waste. We match each order to
              practical protection, favouring reusable and recyclable materials wherever possible.
            </p>
          </div>
          <div>
            <h3>Kitchen longevity</h3>
            <p>
              Food waste often happens after delivery. By sharing straightforward storage tips and
              realistic pack sizes, we help you use what you buy before it spoils.
            </p>
          </div>
        </div>
      </section>

      <section className="about-wrap about-partners">
        <div>
          <span className="about-eyebrow">Our people &amp; partners</span>
          <h2>A story we're writing in the open.</h2>
          <p>
            Verdant is built by people who care deeply about thoughtful food and honest commerce. As
            our grower partnerships, launch milestones, and operating regions are finalized, we'll
            publish the verified details right here—no invented farm names, no exaggerated claims.
          </p>
        </div>
        <div className="about-partners-action">
          <Link className="about-button" to="/contact">Get in Touch</Link>
        </div>
      </section>
    </article>
  )
}

export function Standard() {
  return (
    <div className="wrap section narrow">
      <h1 className="h1-dark">Our standard</h1>
      <Draft>Sourcing, handling and quality standards will be published here once they are approved.</Draft>
    </div>
  )
}

export function Faq() {
  return (
    <div className="wrap section narrow">
      <h1 className="h1-dark">A little clarity, before you shop.</h1>
      {faqs.map(([q, a]) => <details key={q} className="faq"><summary>{q}</summary><p>{a}</p></details>)}
      <h2>Delivery & freshness</h2>
      <Draft>Delivery areas, pincode coverage, time slots and freshness guarantees are not yet confirmed. Final pack contents and seasonal substitutions will be shown before checkout.</Draft>
      <h2>Returns, payments & subscriptions</h2>
      <Draft>Damaged-item reporting windows, refund timing, payment methods, COD eligibility and subscription pause/skip rules must be confirmed.</Draft>
    </div>
  )
}

export function Contact() {
  return (
    <div className="wrap section narrow">
      <h1 className="h1-dark">We’re here to help.</h1>
      <h2>Contact details</h2>
      <p>Email: [ADD REAL EMAIL] • Phone: [ADD PHONE] • Address: [ADD ADDRESS]</p>
      <h2>Support hours</h2>
      <Draft>Add working days, response-time commitments and a verified WhatsApp number before enabling contact links.</Draft>
      {/* TODO: send this to your form backend (Formspree, Netlify Forms, your own API…) */}
      <form className="contact" onSubmit={(e) => { e.preventDefault(); alert('Connect this form to your support inbox before launch.') }}>
        <input required placeholder="Your name" aria-label="Your name" />
        <input required type="email" placeholder="Email address" aria-label="Email address" />
        <textarea required rows="5" placeholder="Your message" aria-label="Your message" />
        <button className="btn" type="submit">Send message</button>
      </form>
    </div>
  )
}

export function Policy({ title, notFound }) {
  return (
    <div className="wrap section narrow">
      <h1 className="h1-dark">{title}</h1>
      {notFound
        ? <p>That page doesn’t exist. <Link className="text-link" to="/">Go to the homepage</Link></p>
        : <Draft>This policy is awaiting business approval and will be published here.</Draft>}
    </div>
  )
}
