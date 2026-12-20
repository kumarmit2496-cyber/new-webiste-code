import { MapPin, MessageCircle, Phone, User } from 'lucide-react';
import { useState } from 'react';
import { site, whatsappLink } from '../config';

const signs = ['♈', '♉', '♊', '♋', '♌', '♍', '♎', '♏', '♐', '♑', '♒', '♓'];

function ZodiacWheel() {
  const [hasPhoto, setHasPhoto] = useState(true);
  return (
    <div className="relative mx-auto aspect-square w-full max-w-md">
      <svg viewBox="-200 -200 400 400" className="wheel h-full w-full" aria-hidden="true">
        {[195, 145, 135].map(r => <circle key={r} r={r} fill="none" stroke="#e3b04b" strokeOpacity=".6" />)}
        {signs.map((s, i) => (
          <g key={s} transform={`rotate(${i * 30})`}>
            <line y1="-145" y2="-195" stroke="#e3b04b" strokeOpacity=".4" transform="rotate(15)" />
            <text y="-162" textAnchor="middle" fontSize="24" fill="#e3b04b">{s + '\uFE0E'}</text>
          </g>
        ))}
      </svg>
      <div className="absolute inset-[18%] grid place-items-center overflow-hidden rounded-full bg-plum">
        {hasPhoto
          ? <img src="/papu-baba.jpg" alt={site.name} className="h-full w-full object-cover" onError={() => setHasPhoto(false)} />
          : <User className="h-24 w-24 text-gold" aria-label="Photo of Papu Baba to be added" />}
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <section id="home" className="bg-gradient-to-b from-night to-plum text-pearl">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 md:grid-cols-2">
        <div>
          <h1 className="font-display text-4xl leading-tight md:text-6xl">Discover Your Future with Papu Baba</h1>
          <p className="mt-5 text-lg text-pearl/80">Get personalized astrology guidance and find clarity in your life.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a className="btn-gold" href={whatsappLink()}>Book a Consultation</a>
            <a className="btn-line" href={`https://wa.me/91${site.phone}`}><MessageCircle size={18} />Chat on WhatsApp</a>
            <a className="btn-line" href={`tel:+91${site.phone}`}><Phone size={18} />Call Now</a>
          </div>
          <p className="mt-8 font-semibold text-gold">Astrologer {site.name}, +91 {site.phone}</p>
          <p className="mt-1 flex gap-2 text-pearl/80"><MapPin size={20} className="shrink-0" />{site.address}</p>
        </div>
        <ZodiacWheel />
      </div>
    </section>
  );
}
