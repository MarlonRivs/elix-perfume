import { MessageCircle, Mail, Phone, Music2, Camera, Share2 } from "lucide-react";
import Image from "next/image";

export default function NosostrosPage() {
  return (
    <div className="bg-elix-green min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[65vh] flex items-center justify-center overflow-hidden border-b border-elix-gold/20 bg-[#0a0a0a]">
        <div className="absolute inset-0">
          <Image 
            src="/assets/images/nosotros.webp" 
            alt="Fondo Nosotros"
            fill
            priority
            className="object-contain object-center opacity-70 scale-95 blur-[2px] md:blur-0"
          />
          {/* Edge blurring/vignette effect */}
          <div className="absolute inset-0 shadow-[inset_0_0_100px_rgba(10,10,10,1)] md:shadow-[inset_0_0_200px_rgba(10,10,10,1)]" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a]/95 via-[#0a0a0a]/20 to-elix-green"></div>
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <h1 className="font-display text-6xl md:text-8xl text-elix-gold mb-6 drop-shadow-2xl tracking-tight">
            Nuestra Esencia
          </h1>
          <div className="w-24 h-px bg-elix-gold/40 mx-auto mb-8" />
          <p className="text-elix-bone text-xl md:text-2xl max-w-2xl mx-auto font-light tracking-wide leading-relaxed drop-shadow-md">
            Redefiniendo el lujo olfativo a través de la maestría en contratipos de alta gama.
          </p>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto space-y-24">
          
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="font-display text-3xl text-elix-gold">Nuestra Historia</h2>
              <p className="text-elix-bone/80 leading-relaxed">
                Elix Perfume nació de una pasión inquebrantable por el arte de la perfumería. Creemos que las fragancias más sofisticadas del mundo no deberían ser un privilegio de pocos, sino una experiencia accesible para todos aquellos que aprecian la elegancia y la calidad.
              </p>
              <p className="text-elix-bone/80 leading-relaxed">
                Nuestros expertos viajan por el mundo seleccionando las mejores materias primas para recrear con exactitud matemática las pirámides olfativas de las casas más icónicas.
              </p>
            </div>
            <div className="relative p-8 rounded-2xl border border-elix-gold/20 bg-elix-card/20 backdrop-blur-sm flex flex-col justify-center space-y-4">
               <div className="text-elix-gold/40 text-6xl font-display absolute top-4 right-6 select-none">"</div>
               <p className="text-elix-gold font-display text-2xl leading-tight">
                 La excelencia no es un acto, sino un hábito que cultivamos en cada gota.
               </p>
               <div className="space-y-2 pt-4 border-t border-elix-gold/10">
                 <p className="text-elix-bone/60 text-sm uppercase tracking-widest">Laboratorio de Diseño</p>
                 <div className="flex gap-1">
                   {[1, 2, 3, 4, 5].map((i) => (
                     <div key={i} className="w-1.5 h-1.5 rounded-full bg-elix-gold/40"></div>
                   ))}
                 </div>
               </div>
            </div>
          </div>

          <div className="bg-elix-card/30 p-12 rounded-3xl border border-elix-gold/10 text-center space-y-8">
            <h2 className="font-display text-3xl text-elix-gold">El Compromiso Elix</h2>
            <div className="grid sm:grid-cols-3 gap-8">
              <div className="space-y-3">
                <div className="text-elix-gold text-2xl">✧</div>
                <h3 className="font-display text-xl text-elix-bone">Calidad Superior</h3>
                <p className="text-sm text-elix-bone/60">Concentraciones de extracto de perfume para una duración excepcional.</p>
              </div>
              <div className="space-y-3">
                <div className="text-elix-gold text-2xl">✧</div>
                <h3 className="font-display text-xl text-elix-bone">Sostenibilidad</h3>
                <p className="text-sm text-elix-bone/60">Procesos éticos y envases diseñados para minimizar el impacto ambiental.</p>
              </div>
              <div className="space-y-3">
                <div className="text-elix-gold text-2xl">✧</div>
                <h3 className="font-display text-xl text-elix-bone">Accesibilidad</h3>
                <p className="text-sm text-elix-bone/60">Lujo democrático sin comprometer la integridad de la fragancia.</p>
              </div>
            </div>
          </div>

          <div className="text-center space-y-6">
            <h2 className="font-display text-3xl text-elix-gold">Nuestra Misión</h2>
            <p className="text-xl text-elix-bone/90 italic font-light max-w-2xl mx-auto">
              "No solo vendemos perfumes; entregamos recuerdos, confianza y una identidad olfativa única para cada uno de nuestros clientes."
            </p>
          </div>

        </div>
      </section>

      {/* Contact & Social Section */}
      <section id="contacto" className="py-24 bg-elix-card/20 border-t border-elix-gold/10">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="font-display text-4xl text-elix-gold mb-12">Contacto</h2>
          
          <div className="grid md:grid-cols-2 gap-16 items-start">
            {/* Direct Contact */}
            <div className="space-y-8 text-left">
              <h3 className="text-elix-gold font-display text-2xl border-b border-elix-gold/20 pb-2">Hablemos</h3>
              <div className="space-y-6">
                <div className="group">
                  <p className="text-[10px] uppercase tracking-[0.2em] text-elix-gold/60 mb-2">WhatsApp / Teléfono</p>
                  <a href="tel:+50377337519" className="flex items-center gap-3 text-elix-bone text-lg hover:text-elix-gold transition-colors">
                    <Phone className="w-5 h-5 text-elix-gold/70" />
                    <span>+503 7733-7519</span>
                  </a>
                </div>
                <div className="group">
                  <p className="text-[10px] uppercase tracking-[0.2em] text-elix-gold/60 mb-2">Email</p>
                  <a href="mailto:contacto@elixperfume.com" className="flex items-center gap-3 text-elix-bone text-lg hover:text-elix-gold transition-colors">
                    <Mail className="w-5 h-5 text-elix-gold/70" />
                    <span>elix.perfume@gmail.com</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Social Media */}
            <div className="space-y-8 text-left">
              <h3 className="text-elix-gold font-display text-2xl border-b border-elix-gold/20 pb-2">Síguenos</h3>
              <div className="grid grid-cols-1 gap-4">
                <a href="#" className="flex items-center gap-4 text-elix-bone/80 hover:text-elix-gold transition-all group">
                  <span className="w-10 h-10 rounded-full border border-elix-gold/20 flex items-center justify-center group-hover:border-elix-gold/50 group-hover:bg-elix-gold/5 transition-all">
                    <Camera className="w-5 h-5" />
                  </span>
                  <span className="text-sm tracking-widest uppercase">Instagram</span>
                </a>
                <a href="#" className="flex items-center gap-4 text-elix-bone/80 hover:text-elix-gold transition-all group">
                  <span className="w-10 h-10 rounded-full border border-elix-gold/20 flex items-center justify-center group-hover:border-elix-gold/50 group-hover:bg-elix-gold/5 transition-all">
                    <Music2 className="w-5 h-5" />
                  </span>
                  <span className="text-sm tracking-widest uppercase">TikTok</span>
                </a>
                <a href="#" className="flex items-center gap-4 text-elix-bone/80 hover:text-elix-gold transition-all group">
                  <span className="w-10 h-10 rounded-full border border-elix-gold/20 flex items-center justify-center group-hover:border-elix-gold/50 group-hover:bg-elix-gold/5 transition-all">
                    <Share2 className="w-5 h-5" />
                  </span>
                  <span className="text-sm tracking-widest uppercase">Facebook</span>
                </a>
                <a href="https://wa.me/50377337519" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 text-elix-bone/80 hover:text-elix-gold transition-all group">
                  <span className="w-10 h-10 rounded-full border border-elix-gold/20 flex items-center justify-center group-hover:border-elix-gold/50 group-hover:bg-elix-gold/5 transition-all">
                    <MessageCircle className="w-5 h-5" />
                  </span>
                  <span className="text-sm tracking-widest uppercase">WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer Branding */}
      <section className="py-20 border-t border-elix-gold/10 text-center">
        <span className="font-display text-4xl text-elix-gold/40 tracking-[0.5em] uppercase">
          Elix Perfume
        </span>
      </section>
    </div>
  );
}
