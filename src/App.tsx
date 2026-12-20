import { Clock, MessageCircle } from 'lucide-react';
import Header from './components/Header';
import Hero from './components/Hero';
import { pricing, services, site, whatsappLink } from './config';

const h2 = 'font-display text-3xl md:text-4xl';
const wrap = 'mx-auto max-w-6xl px-5 py-16';

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <section id="about" className={wrap}>
          <h2 className={h2}>About Papu Baba</h2>
          <p className="mt-4 max-w-2xl text-lg">Papu Baba offers astrology consultation, kundli analysis, marriage matching and career and business guidance from Ara, Bihar.</p>
        </section>
        <section id="services" className={wrap}>
          <h2 className={h2}>Astrology services</h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map(s => (
              <article key={s.title} className="flex flex-col rounded-t-[3rem] rounded-b-xl border border-gold/50 bg-white p-6 pt-9">
                <h3 className="font-display text-xl text-plum">{s.title}</h3>
                <p className="mt-2 flex-1">{s.text}</p>
                <p className="mt-4 flex items-center gap-2"><Clock size={16} />{pricing[0].duration}, ₹{pricing[0].fee}</p>
                <a className="btn-gold mt-4" href={whatsappLink(s.title)}>Book now</a>
              </article>
            ))}
          </div>
        </section>
        <section id="pricing" className="bg-plum text-pearl">
          <div className={wrap}>
            <h2 className={h2}>Consultation pricing</h2>
            <div className="mt-8 grid gap-5 md:grid-cols-2">
              {pricing.map(p => (
                <article key={p.name} className="rounded-2xl border border-gold p-8">
                  <h3 className="text-xl">{p.name}</h3>
                  <p className="my-3 font-display text-5xl text-gold">₹{p.fee.toLocaleString('en-IN')}</p>
                  <p>{p.duration}</p>
                  <a className="btn-gold mt-5" href={whatsappLink(p.name)}>Book now</a>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section id="contact" className={wrap}>
          <h2 className={h2}>Contact us</h2>
          <p className="mt-4 text-lg">{site.address}<br />Mobile and WhatsApp: <a className="underline" href={`tel:+91${site.phone}`}>+91 {site.phone}</a></p>
          <iframe title="Map" loading="lazy" className="mt-6 h-72 w-full rounded-2xl border-0"
            src={`https://www.google.com/maps?q=${encodeURIComponent(site.address)}&output=embed`} />
        </section>
      </main>
      <footer className="bg-night py-8 text-center text-pearl/70">© {new Date().getFullYear()} {site.name}</footer>
      <a href={whatsappLink()} aria-label="Chat on WhatsApp" className="fixed bottom-5 right-5 z-30 rounded-full bg-[#25d366] p-4 text-night shadow-lg">
        <MessageCircle />
      </a>
    </>
  );
}
