/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Activity, Brain, Heart, Users, MessageCircle, AlertTriangle, Check } from 'lucide-react';

// --- COMPETENCY MODEL DIAGRAM ---
// Interactive visualization of Goleman's model described in Chapter 1
export const CompetencyModelDiagram: React.FC = () => {
  const [active, setActive] = useState<number>(0);
  
  const levels = [
    { id: 0, title: "Autoconciencia", desc: "El cimiento. Reconocer emociones propias.", color: "bg-stone-800", text: "text-white" },
    { id: 1, title: "Autorregulación", desc: "Gestión del impulso y calma bajo presión.", color: "bg-stone-600", text: "text-white" },
    { id: 2, title: "Motivación", desc: "Pasión interna por el logro.", color: "bg-stone-400", text: "text-stone-900" },
    { id: 3, title: "Empatía", desc: "Conciencia de los sentimientos ajenos.", color: "bg-nobel-gold", text: "text-white" },
    { id: 4, title: "Habilidades Sociales", desc: "Influencia, comunicación y liderazgo.", color: "bg-[#E5D0A0]", text: "text-stone-800" },
  ];

  return (
    <div className="flex flex-col items-center p-8 bg-white rounded-xl shadow-lg border border-stone-200 my-8">
      <h3 className="font-serif text-xl mb-6 text-stone-800">La Jerarquía de Competencias</h3>
      
      <div className="relative w-full max-w-md flex flex-col-reverse gap-2">
         {levels.map((lvl) => (
             <motion.div
                key={lvl.id}
                onClick={() => setActive(lvl.id)}
                className={`w-full p-4 rounded-md cursor-pointer transition-all duration-300 relative overflow-hidden ${lvl.color} ${active === lvl.id ? 'scale-105 shadow-md z-10' : 'opacity-80 hover:opacity-100'}`}
                whileHover={{ scale: 1.02 }}
             >
                 <div className="flex justify-between items-center relative z-10">
                    <span className={`font-serif font-bold text-lg ${lvl.text}`}>{lvl.title}</span>
                    {active === lvl.id && <motion.div layoutId="indicator" className="w-2 h-2 bg-white rounded-full" />}
                 </div>
                 
                 {active === lvl.id && (
                     <motion.p 
                        initial={{ opacity: 0, height: 0 }} 
                        animate={{ opacity: 1, height: 'auto' }}
                        className={`text-sm mt-2 ${lvl.text} opacity-90`}
                     >
                         {lvl.desc}
                     </motion.p>
                 )}
             </motion.div>
         ))}
      </div>
      
      <p className="mt-6 text-xs text-stone-400 text-center italic">
        *Haz clic en los niveles para explorar la estructura.
      </p>
    </div>
  );
};

// --- REACTION COMPARISON DIAGRAM ---
// Based on Table 3.1 from the book
export const ReactionComparisonDiagram: React.FC = () => {
  const [scenario, setScenario] = useState<number>(0);

  const scenarios = [
      {
          title: "Feedback Negativo",
          reactive: "Interrupción, defensa inmediata, lenguaje corporal cerrado. Culpa a otros.",
          regulated: "Escucha activa, agradece el feedback. Solicita ejemplos y reflexiona."
      },
      {
          title: "Retraso en Proyecto",
          reactive: "Búsqueda de culpables, ira, pánico transmitido al equipo.",
          regulated: "Foco en solución. Análisis del problema (no de la persona), plan de contingencia."
      },
      {
          title: "Desafío de un Colega",
          reactive: "Sarcasmo, agresividad. Lo toma como ataque personal.",
          regulated: "Ve oportunidad de mejora. Pregunta para entender la objeción."
      }
  ];

  return (
    <div className="flex flex-col md:flex-row gap-6 bg-stone-50 rounded-xl p-6 border border-stone-200 shadow-sm">
        <div className="flex-1 flex flex-col gap-2">
            <h4 className="text-sm font-bold text-stone-500 uppercase tracking-widest mb-4">Escenarios</h4>
            {scenarios.map((s, i) => (
                <button 
                    key={i}
                    onClick={() => setScenario(i)}
                    className={`text-left p-4 rounded-lg transition-all border ${scenario === i ? 'bg-white border-nobel-gold shadow-md' : 'bg-transparent border-transparent hover:bg-stone-100'}`}
                >
                    <span className="font-serif font-bold text-stone-800">{s.title}</span>
                </button>
            ))}
        </div>

        <div className="flex-[2] flex flex-col gap-4">
            <div className="flex-1 bg-white p-6 rounded-lg border-l-4 border-red-400 shadow-sm">
                <div className="flex items-center gap-2 mb-2 text-red-500 font-bold uppercase text-xs tracking-wider">
                    <AlertTriangle size={16} /> Respuesta Reactiva
                </div>
                <p className="text-stone-600 italic">"{scenarios[scenario].reactive}"</p>
            </div>

            <div className="flex-1 bg-white p-6 rounded-lg border-l-4 border-green-500 shadow-sm relative overflow-hidden">
                <div className="absolute top-0 right-0 bg-green-500 text-white text-xs px-2 py-1 rounded-bl">Recomendado</div>
                <div className="flex items-center gap-2 mb-2 text-green-600 font-bold uppercase text-xs tracking-wider">
                    <Check size={16} /> Respuesta Autorregulada
                </div>
                <p className="text-stone-800 font-medium">"{scenarios[scenario].regulated}"</p>
            </div>
        </div>
    </div>
  );
};