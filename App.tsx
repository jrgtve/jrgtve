/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React, { useState, useEffect } from 'react';
import { BookHeroScene, AbstractStructureScene } from './components/QuantumScene';
import { CompetencyModelDiagram, ReactionComparisonDiagram } from './components/Diagrams';
import { ArrowDown, Menu, X, CheckCircle, Star, Book, Users, Brain, Target } from 'lucide-react';

const FeatureCard = ({ icon: Icon, title, desc, delay }: { icon: any, title: string, desc: string, delay: string }) => {
  return (
    <div className="flex flex-col group animate-fade-in-up p-8 bg-white rounded-xl border border-stone-200 shadow-sm hover:shadow-lg transition-all duration-300 w-full hover:border-nobel-gold/50" style={{ animationDelay: delay }}>
      <div className="w-12 h-12 bg-stone-50 rounded-full flex items-center justify-center text-nobel-gold mb-6 group-hover:bg-nobel-gold group-hover:text-white transition-colors">
        <Icon size={24} />
      </div>
      <h3 className="font-serif text-xl text-stone-900 mb-3">{title}</h3>
      <p className="text-stone-600 leading-relaxed text-sm">{desc}</p>
    </div>
  );
};

const App: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    setMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const headerOffset = 100;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <div className="min-h-screen bg-[#F9F8F4] text-stone-800 selection:bg-nobel-gold selection:text-white">
      
      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-[#F9F8F4]/95 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'}`}>
        <div className="container mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-4 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <div className="w-10 h-10 bg-stone-900 rounded-sm flex items-center justify-center text-nobel-gold font-serif font-bold text-xl shadow-sm">JG</div>
            <span className={`font-serif font-bold text-lg tracking-wide hidden sm:block ${scrolled ? 'opacity-100' : 'opacity-90'}`}>
              ARQUITECTURA <span className="text-nobel-gold">EMOCIONAL</span>
            </span>
          </div>
          
          <div className="hidden md:flex items-center gap-8 text-sm font-medium tracking-wide text-stone-600">
            <a href="#problem" onClick={scrollToSection('problem')} className="hover:text-nobel-gold transition-colors cursor-pointer uppercase">El Problema</a>
            <a href="#method" onClick={scrollToSection('method')} className="hover:text-nobel-gold transition-colors cursor-pointer uppercase">El Método</a>
            <a href="#author" onClick={scrollToSection('author')} className="hover:text-nobel-gold transition-colors cursor-pointer uppercase">Autor</a>
            <a 
              href="#buy" 
              onClick={scrollToSection('buy')}
              className="px-6 py-2 bg-nobel-gold text-white rounded-sm hover:bg-stone-800 transition-colors shadow-sm cursor-pointer font-serif italic"
            >
              Comprar Ahora
            </a>
          </div>

          <button className="md:hidden text-stone-900 p-2" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="fixed inset-0 z-40 bg-[#F9F8F4] flex flex-col items-center justify-center gap-8 text-xl font-serif animate-fade-in">
            <a href="#problem" onClick={scrollToSection('problem')} className="hover:text-nobel-gold transition-colors cursor-pointer uppercase">El Problema</a>
            <a href="#method" onClick={scrollToSection('method')} className="hover:text-nobel-gold transition-colors cursor-pointer uppercase">El Método</a>
            <a href="#author" onClick={scrollToSection('author')} className="hover:text-nobel-gold transition-colors cursor-pointer uppercase">Sobre el Autor</a>
            <a 
              href="#buy" 
              onClick={scrollToSection('buy')} 
              className="px-8 py-3 bg-nobel-gold text-white rounded-sm shadow-lg cursor-pointer"
            >
              Obtener Libro
            </a>
        </div>
      )}

      {/* Hero Section */}
      <header className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        <BookHeroScene />
        
        {/* Gradient Overlay */}
        <div className="absolute inset-0 z-0 pointer-events-none bg-[radial-gradient(circle_at_center,rgba(249,248,244,0.85)_0%,rgba(249,248,244,0.4)_50%,rgba(249,248,244,0.1)_100%)]" />

        <div className="relative z-10 container mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="text-left md:pr-10">
            <div className="inline-block mb-4 px-3 py-1 border border-stone-300 text-stone-500 text-xs tracking-[0.2em] uppercase font-bold rounded-sm backdrop-blur-sm bg-white/30">
              Manual para Líderes Técnicos
            </div>
            <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-medium leading-tight mb-6 text-stone-900 drop-shadow-sm">
              La Arquitectura Emocional del <br/>
              <span className="text-nobel-gold italic">Éxito Profesional</span>
            </h1>
            <p className="text-lg md:text-xl text-stone-600 font-light leading-relaxed mb-8 max-w-lg">
              Deja de ser solo un experto técnico. Construye los cimientos emocionales para liderar equipos, gestionar la presión y alcanzar la maestría profesional.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
               <a href="#buy" onClick={scrollToSection('buy')} className="px-8 py-4 bg-stone-900 text-white text-center font-medium rounded-sm hover:bg-stone-800 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1">
                  Obtener Copia Digital
               </a>
               <a href="#problem" onClick={scrollToSection('problem')} className="px-8 py-4 bg-transparent border border-stone-300 text-stone-600 text-center font-medium rounded-sm hover:border-stone-900 hover:text-stone-900 transition-all">
                  Leer Más
               </a>
            </div>
          </div>
          
          {/* Right side is handled by the 3D Canvas in background, visual spacer here */}
          <div className="hidden md:block h-96"></div>
        </div>
        
        <div className="absolute bottom-10 left-0 right-0 flex justify-center animate-bounce">
            <ArrowDown className="text-stone-400" />
        </div>
      </header>

      <main>
        {/* The Problem / Hook */}
        <section id="problem" className="py-24 bg-white relative">
          <div className="container mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
            <div className="md:col-span-5">
               <div className="aspect-[4/5] relative rounded-lg overflow-hidden shadow-2xl">
                 {/* Abstract visual replacing photo */}
                 <div className="absolute inset-0 bg-stone-900 flex items-center justify-center p-8 text-center">
                    <p className="font-serif text-3xl text-white italic">"La estructura más crítica de cualquier proyecto no está hecha de acero, sino de personas."</p>
                 </div>
               </div>
            </div>
            <div className="md:col-span-7">
              <div className="inline-block mb-3 text-xs font-bold tracking-widest text-nobel-gold uppercase">El Imperativo Silencioso</div>
              <h2 className="font-serif text-4xl mb-6 leading-tight text-stone-900">¿Por qué los mejores ingenieros fallan como líderes?</h2>
              <div className="w-16 h-1 bg-nobel-gold mb-8"></div>
              
              <div className="text-lg text-stone-600 leading-relaxed space-y-6">
                <p>
                  Durante años, nos han enseñado a confiar en los cálculos, en la resistencia de materiales y en la lógica predecible. Pero cuando llegas a la gerencia, descubres que <strong>la máquina más compleja es el ser humano</strong>.
                </p>
                <p>
                  Muchos profesionales con credenciales impecables encuentran un "techo de cristal". No por falta de conocimiento técnico, sino por carencias en la arquitectura emocional necesaria para navegar la política de la oficina, motivar a equipos desanimados y gestionar su propio estrés.
                </p>
                <p className="font-medium text-stone-800">
                  Este libro no es un texto de "autoayuda" abstracta. Es un manual de ingeniería humana diseñado para construir líderes sólidos desde los cimientos.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* The Method / Goleman Model */}
        <section id="method" className="py-24 bg-[#F5F4F0] border-t border-stone-200">
            <div className="container mx-auto px-6">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <div className="inline-flex items-center gap-2 px-3 py-1 bg-white text-stone-600 text-xs font-bold tracking-widest uppercase rounded-full mb-6 border border-stone-200">
                        <Brain size={14}/> MODELO DE COMPETENCIAS
                    </div>
                    <h2 className="font-serif text-4xl md:text-5xl mb-6 text-stone-900">Los 5 Pilares del Éxito</h2>
                    <p className="text-lg text-stone-600 leading-relaxed">
                        Basado en el modelo de Daniel Goleman pero adaptado a la realidad operativa y gerencial. Descubre cómo estas competencias se integran para formar un perfil profesional imbatible.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <div className="order-2 lg:order-1">
                        <CompetencyModelDiagram />
                    </div>
                    <div className="order-1 lg:order-2 space-y-8">
                        <div className="flex gap-4">
                            <div className="w-10 h-10 rounded-full bg-stone-900 text-white flex items-center justify-center shrink-0 font-serif font-bold">1</div>
                            <div>
                                <h3 className="font-serif text-xl font-bold mb-2">Autoconciencia</h3>
                                <p className="text-stone-600">El diagnóstico inicial. Detecta las "vibraciones" internas antes de que causen una falla catastrófica en tu liderazgo.</p>
                            </div>
                        </div>
                        <div className="flex gap-4">
                            <div className="w-10 h-10 rounded-full bg-stone-900 text-white flex items-center justify-center shrink-0 font-serif font-bold">2</div>
                            <div>
                                <h3 className="font-serif text-xl font-bold mb-2">Autorregulación</h3>
                                <p className="text-stone-600">El sistema de control. Gestiona la presión y temperatura emocional para no "sobrecalentarte" en momentos de crisis.</p>
                            </div>
                        </div>
                        <div className="flex gap-4">
                            <div className="w-10 h-10 rounded-full bg-stone-900 text-white flex items-center justify-center shrink-0 font-serif font-bold">3</div>
                            <div>
                                <h3 className="font-serif text-xl font-bold mb-2">Motivación</h3>
                                <p className="text-stone-600">El motor interno. La energía intrínseca que impulsa el logro más allá de los incentivos externos.</p>
                            </div>
                        </div>
                        <div className="flex gap-4">
                            <div className="w-10 h-10 rounded-full bg-stone-900 text-white flex items-center justify-center shrink-0 font-serif font-bold">4</div>
                            <div>
                                <h3 className="font-serif text-xl font-bold mb-2">Empatía y Habilidades Sociales</h3>
                                <p className="text-stone-600">La interfaz y el lubricante. Conecta piezas distintas y reduce la fricción para lograr una sinergia máxima.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        {/* Benefits Grid */}
        <section className="py-24 bg-stone-900 text-stone-100 relative overflow-hidden">
            <div className="absolute inset-0 opacity-20">
                <AbstractStructureScene />
            </div>
            
            <div className="container mx-auto px-6 relative z-10">
                <h2 className="font-serif text-4xl text-center mb-16 text-white">¿Qué lograrás con este libro?</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <FeatureCard 
                        icon={Target} 
                        title="Decisiones Estratégicas" 
                        desc="Aprende a separar la emoción del dato. Toma decisiones frías bajo presión caliente."
                        delay="0s"
                    />
                    <FeatureCard 
                        icon={Users} 
                        title="Gestión de Conflictos" 
                        desc="Transforma las disputas en el equipo en oportunidades de crecimiento y cohesión."
                        delay="0.1s"
                    />
                    <FeatureCard 
                        icon={Brain} 
                        title="Mentalidad de Crecimiento" 
                        desc="Adopta el 'Growth Mindset' para ver el fracaso como un dato más en tu proceso de iteración."
                        delay="0.2s"
                    />
                    <FeatureCard 
                        icon={CheckCircle} 
                        title="Credibilidad y Confianza" 
                        desc="Construye una integridad que inspire lealtad genuina, no solo obediencia jerárquica."
                        delay="0.3s"
                    />
                    <FeatureCard 
                        icon={Star} 
                        title="Marca Personal" 
                        desc="Diferénciate en un mercado saturado de técnicos. Sé el líder que todos quieren en su proyecto."
                        delay="0.4s"
                    />
                    <FeatureCard 
                        icon={Book} 
                        title="Herramientas Prácticas" 
                        desc="Ejercicios de Diario Emocional, Feedback 360 y técnicas de reevaluación cognitiva."
                        delay="0.5s"
                    />
                </div>
            </div>
        </section>

        {/* Comparison: Reactive vs Regulated */}
        <section className="py-24 bg-white">
            <div className="container mx-auto px-6">
                 <div className="text-center mb-12">
                    <h2 className="font-serif text-3xl md:text-4xl mb-4 text-stone-900">De la Reacción a la Respuesta</h2>
                    <p className="text-stone-500 max-w-2xl mx-auto">Un ejemplo visual de cómo la autorregulación transforma escenarios laborales cotidianos.</p>
                 </div>
                 <div className="max-w-4xl mx-auto">
                    <ReactionComparisonDiagram />
                 </div>
            </div>
        </section>

        {/* Author Section */}
        <section id="author" className="py-24 bg-[#F5F4F0]">
           <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
                <div className="md:col-span-4 flex justify-center">
                    <div className="w-64 h-64 bg-stone-300 rounded-full overflow-hidden border-4 border-white shadow-xl relative">
                        {/* Placeholder for Author Image - Styled as silhouette/professional */}
                        <div className="absolute inset-0 bg-stone-800 flex items-center justify-center">
                            <span className="font-serif text-6xl text-nobel-gold font-bold">JG</span>
                        </div>
                    </div>
                </div>
                <div className="md:col-span-8">
                    <div className="inline-block mb-3 text-xs font-bold tracking-widest text-stone-500 uppercase">SOBRE EL AUTOR</div>
                    <h2 className="font-serif text-4xl mb-6 text-stone-900">Ing. Jesús Rafael González Torres</h2>
                    <p className="text-lg text-stone-600 mb-6 leading-relaxed">
                        Ingeniero Mecánico y MBA con más de 20 años liderando operaciones en gigantes industriales como Ternium y CVG Venalum. Ha gestionado equipos masivos de más de 80 personas, aprendiendo "en la trinchera" que el éxito de una planta no reside solo en sus fierros.
                    </p>
                    <p className="text-lg text-stone-600 mb-6 leading-relaxed">
                         Especialista con un Máster Internacional en Inteligencia Emocional avalado por la UNESCO. Su misión es cerrar la brecha entre la inteligencia técnica y la madurez emocional.
                    </p>
                    <div className="flex gap-4 mt-8">
                         <div className="px-4 py-2 bg-white border border-stone-300 rounded-full text-xs font-bold uppercase tracking-widest text-stone-600">Ingeniero Mecánico</div>
                         <div className="px-4 py-2 bg-white border border-stone-300 rounded-full text-xs font-bold uppercase tracking-widest text-stone-600">MBA</div>
                         <div className="px-4 py-2 bg-white border border-stone-300 rounded-full text-xs font-bold uppercase tracking-widest text-stone-600">Máster IE</div>
                    </div>
                </div>
           </div>
        </section>

        {/* CTA / Pricing */}
        <section id="buy" className="py-24 bg-white border-t border-stone-200">
            <div className="container mx-auto px-6 max-w-4xl text-center">
                <h2 className="font-serif text-5xl mb-6 text-stone-900">Invierte en tu Futuro Profesional</h2>
                <p className="text-xl text-stone-600 mb-12">
                    El conocimiento técnico te consiguió el trabajo. <br/>
                    <span className="text-nobel-gold font-bold italic">La arquitectura emocional te dará la carrera.</span>
                </p>
                
                <div className="bg-[#F9F8F4] p-10 rounded-xl border border-stone-200 shadow-xl relative overflow-hidden group">
                    <div className="absolute top-0 right-0 bg-nobel-gold text-white text-xs font-bold px-4 py-2 rounded-bl-lg uppercase tracking-wider">
                        Oferta Lanzamiento
                    </div>
                    
                    <div className="flex flex-col md:flex-row justify-between items-center gap-8">
                        <div className="text-left">
                            <h3 className="font-serif text-3xl mb-2 text-stone-900">Ebook Completo (PDF)</h3>
                            <ul className="space-y-2 text-stone-600 text-sm mt-4">
                                <li className="flex items-center gap-2"><CheckCircle size={16} className="text-nobel-gold"/> 7 Capítulos profundos y prácticos</li>
                                <li className="flex items-center gap-2"><CheckCircle size={16} className="text-nobel-gold"/> Guías de Diario Emocional y Tablas de Autoevaluación</li>
                                <li className="flex items-center gap-2"><CheckCircle size={16} className="text-nobel-gold"/> Acceso inmediato descarga digital</li>
                            </ul>
                        </div>
                        <div className="text-center">
                            <div className="text-4xl font-serif font-bold text-stone-900 mb-2">$14.99 <span className="text-lg font-normal text-stone-500 line-through">$29.99</span></div>
                            <button className="px-8 py-4 bg-stone-900 text-white font-medium rounded-sm hover:bg-nobel-gold transition-colors w-full md:w-auto shadow-lg">
                                COMPRAR AHORA
                            </button>
                            <p className="text-xs text-stone-400 mt-2">Pago seguro vía Stripe / PayPal</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>

      </main>

      <footer className="bg-stone-900 text-stone-400 py-16 border-t border-stone-800">
        <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="text-center md:text-left">
                <div className="text-white font-serif font-bold text-2xl mb-2">Arquitectura Emocional</div>
                <p className="text-sm max-w-sm">"Cuando un profesional domina sus emociones, no solo mejora su entorno, sino que reivindica su valor ante sí mismo."</p>
            </div>
            <div className="flex gap-6 text-sm font-medium">
                <a href="#" className="hover:text-white transition-colors">Aviso Legal</a>
                <a href="#" className="hover:text-white transition-colors">Privacidad</a>
                <a href="#" className="hover:text-white transition-colors">Contacto</a>
            </div>
        </div>
        <div className="text-center mt-12 text-xs text-stone-600">
            © 2024 Ing. Jesús Rafael González Torres. Todos los derechos reservados.
        </div>
      </footer>
    </div>
  );
};

export default App;