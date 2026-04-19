"use client";

export default function FindUsPage() {
  return (
    <main className="min-h-screen bg-[#1e1b6d] text-white pt-32 pb-20 px-6 md:px-16">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-16">
        
        {/* Left Side: Info */}
        <div className="md:w-1/3 space-y-12">
          <div>
            <span className="text-[10px] font-mono tracking-[0.5em] text-white/40 uppercase block mb-4">
              Destination // WARR
            </span>
            <h1 className="text-6xl font-serif italic mb-6">Surabaya</h1>
            <p className="text-gray-400 font-light leading-relaxed">
              Located in the heart of East Java. Visit our hub to experience 
              the full "vires acquirit eundo" journey in person.
            </p>
          </div>

          <div className="space-y-4 border-l border-white/10 pl-6">
            <div className="font-mono text-[10px] text-white/40 uppercase tracking-widest">Arrivals</div>
            <p className="text-sm">Monday — Sunday<br />08:00 AM — 10:00 PM</p>
            
            <div className="font-mono text-[10px] text-white/40 uppercase tracking-widest mt-8">Frequency</div>
            <p className="text-sm">hello@melbcoffee.com<br />@melb.coffee</p>
          </div>
        </div>

        {/* Right Side: Map Embed */}
        <div className="md:w-2/3 h-[60vh] relative border border-white/10 p-2 group">
          {/* Subtle Corner Accents to look like a Radar Screen */}
          <div className="absolute top-0 left-0 w-4 h-4 border-t border-l border-white/40" />
          <div className="absolute bottom-0 right-0 w-4 h-4 border-b border-r border-white/40" />
          
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d126646.20963388057!2d112.64264263625032!3d-7.275443799999999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2dd7fbf8381845dd%3A0x411e740890a0c335!2sSurabaya%2C%20East%20Java!5e0!3m2!1sen!2sid!4v1711234567890!5m2!1sen!2sid"
            width="100%"
            height="100%"
            style={{ border: 0, filter: 'grayscale(1) invert(1) contrast(0.8)' }}
            allowFullScreen={true}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="opacity-60 hover:opacity-90 transition-opacity duration-700"
          ></iframe>
          
          {/* Coordinates Overlay */}
          <div className="absolute bottom-6 left-6 pointer-events-none">
            <span className="bg-black/80 px-3 py-1 font-mono text-[9px] tracking-widest text-white/60">
              LOC: 7.2575° S, 112.7521° E
            </span>
          </div>
        </div>

      </div>
    </main>
  );
}