
import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ParticleBackground from './components/Particles';
import { PixelButton, DialogBox, PixelHeart, playXPSound } from './components/Ui';
import { Heart, Sword, Pickaxe, Box, Sparkles, Smile, Shield, X } from 'lucide-react';

// --- Assets ---
// Placeholder images using abstract/gaming vibes
const IMG_COUPLE = "https://picsum.photos/seed/couple_pixel/600/400"; 
const IMG_HEARTS = "https://picsum.photos/seed/minecraft_hearts/600/300";
const IMG_CHEST = "https://picsum.photos/seed/treasure_chest/400/400";
const IMG_STEVE = "https://picsum.photos/seed/steve_hero/400/600";

// User provided images for the treasure chest
const IMG_TREASURE_1 = "https://preview.redd.it/minecraft-v0-w8557q97zhke1.png?width=1919&format=png&auto=webp&s=be18abf5b68265074e2d364808381255e427183e";
const IMG_TREASURE_2 = "https://preview.redd.it/minecraft-v0-42007q97zhke1.png?width=1920&format=png&auto=webp&s=2135e589e491c14a2745339d671239c51a7e2832";

const App: React.FC = () => {
  const [entered, setEntered] = useState(false);
  const [forgiven, setForgiven] = useState(false);
  const [showTreasure, setShowTreasure] = useState(false);

  // Audio ref for background music if we wanted to add it later
  // For now, we rely on the click interactions.

  if (!entered) {
    return (
      <div className="relative w-full h-screen flex flex-col items-center justify-center bg-black overflow-hidden">
        <ParticleBackground />
        
        <motion.div
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1 }}
          className="z-10 text-center px-4"
        >
          <motion.h1 
            // Changed drop shadow to purple for a neon/ender vibe
            className="font-pixel text-4xl md:text-6xl text-[#ff3333] mb-8 drop-shadow-[4px_4px_0_rgba(147,51,234,0.8)]"
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ repeat: Infinity, duration: 2 }}
          >
            Para Tannia <PixelHeart className="text-red-600 align-middle ml-2" size={40} />
          </motion.h1>

          <motion.p 
            className="font-mono text-white text-lg md:text-xl mb-12 max-w-lg mx-auto leading-relaxed"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 1 }}
          >
            "Perdóname… esta vez te hablo desde el corazón."
          </motion.p>

          <PixelButton variant="secondary" onClick={() => setEntered(true)}>
            Haz clic para entrar
          </PixelButton>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen text-white pb-20 overflow-x-hidden">
      <ParticleBackground />
      
      {/* --- Section 2: Apology --- */}
      <section className="min-h-screen flex items-center justify-center p-6 relative">
        <div className="max-w-4xl w-full z-10 grid md:grid-cols-2 gap-8 items-center">
          <motion.div 
            initial={{ x: -100, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            className="order-2 md:order-1"
          >
            <DialogBox title="Mi Disculpa">
              <p className="mb-4">
                Tannia, sé que cometí errores, tonterías e idioteces que no merecías.
              </p>
              <p className="mb-4">
                Sé que te hice sentir mal, y eso me duele más de lo que puedo explicar.
              </p>
              <p className="mb-4 text-[#ff8888]">
                Te pido perdón con el corazón en la mano. No quiero lastimarte nunca más.
              </p>
              <p>
                Prometo mejorar, cambiar, crecer y demostrarte, día tras día, que puedo ser mejor para ti.
              </p>
            </DialogBox>
          </motion.div>
          
          <motion.div 
            className="order-1 md:order-2 flex justify-center"
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 100 }}
          >
            {/* Added a subtle purple glow to the image frame */}
            <div className="relative border-4 border-white p-2 bg-black shadow-[0_0_30px_#9333ea]">
               {/* Using an SVG placeholder for style instead of random image to ensure quality */}
               <div className="w-64 h-64 bg-gray-900 flex flex-col items-center justify-center text-center p-4">
                  <div className="flex gap-4 mb-4">
                    <div className="w-16 h-16 bg-blue-500 rounded-sm animate-bounce" title="Boy"></div>
                    <div className="w-16 h-16 bg-red-500 rounded-sm animate-bounce" style={{animationDelay: '0.1s'}} title="Girl"></div>
                  </div>
                  <p className="font-pixel text-xs text-gray-400">Juntos</p>
               </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* --- Section 3: Moments --- */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-pixel text-3xl text-center mb-16 text-[#ff4444] drop-shadow-[2px_2px_0_rgba(147,51,234,0.5)]">
            Nuestro Mundo
          </h2>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Minecraft Card */}
            <motion.div 
              className="bg-[#1a1a1a] border-2 border-gray-700 p-6 rounded-lg relative overflow-hidden group hover:border-[#4caf50] transition-colors duration-300"
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
            >
              <div className="absolute top-0 right-0 p-4 opacity-20 group-hover:opacity-100 transition-opacity">
                <Pickaxe size={48} className="text-[#4caf50]" />
              </div>
              <div className="h-48 bg-gradient-to-b from-sky-900 to-green-900 mb-6 flex items-center justify-center border-4 border-black">
                <span className="font-pixel text-4xl">MINECRAFT</span>
              </div>
              <h3 className="font-pixel text-xl mb-4 text-[#4caf50]">Tu y Yo</h3>
              <p className="font-mono leading-relaxed text-gray-300">
                “Cuando jugamos Minecraft siempre me siento en casa contigo. Construir a tu lado es mi aventura favorita.”
              </p>
            </motion.div>

            {/* Dota Card - Updated with Purple Theme */}
            <motion.div 
              className="bg-[#1a1a1a] border-2 border-gray-700 p-6 rounded-lg relative overflow-hidden group hover:border-[#9333ea] transition-colors duration-300"
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <div className="absolute top-0 right-0 p-4 opacity-20 group-hover:opacity-100 transition-opacity">
                <Sword size={48} className="text-[#9333ea]" />
              </div>
              {/* Changed gradient to purple/black for Dota magic feel */}
              <div className="h-48 bg-gradient-to-b from-purple-900 to-black mb-6 flex items-center justify-center border-4 border-black">
                <span className="font-pixel text-4xl text-purple-500">DOTA</span>
              </div>
              <h3 className="font-pixel text-xl mb-4 text-[#9333ea]">Mi Batalla</h3>
              <p className="font-mono leading-relaxed text-gray-300">
                “En Dota lucho contra cualquier enemigo… pero por ti lucho contra mí mismo para mejorar y ser tu mejor support.”
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* --- Section 4: Promise --- */}
      <section className="py-20 px-6 relative">
         {/* Added purple to the gradient mix */}
         <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#2e0b2e] to-transparent pointer-events-none" />
         <div className="max-w-3xl mx-auto relative z-10 text-center">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              className="inline-block p-1 bg-gradient-to-r from-purple-500 via-red-500 to-purple-500 rounded-lg mb-8"
            >
              <div className="bg-black p-8 rounded-lg">
                <h2 className="font-pixel text-2xl md:text-3xl text-purple-400 mb-8 flex items-center justify-center gap-4">
                  <Sparkles className="animate-pulse" /> MI PROMESA <Sparkles className="animate-pulse" />
                </h2>
                
                <div className="space-y-6 text-left font-mono text-lg">
                  {[
                    "Prometo ser mejor.",
                    "Prometo escucharte más.",
                    "Prometo no repetir mis errores.",
                    "Prometo esforzarme cada día para ser la persona que mereces."
                  ].map((text, idx) => (
                    <motion.div 
                      key={idx}
                      initial={{ x: -20, opacity: 0 }}
                      whileInView={{ x: 0, opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: idx * 0.2 }}
                      className="flex items-center gap-4 border-b border-gray-800 pb-2"
                    >
                      <Shield className="text-purple-400 shrink-0" size={20} />
                      <span>{text}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
            
            <div 
              className="flex justify-center mt-8 cursor-pointer relative z-20 group" 
              onClick={() => { playXPSound(); setShowTreasure(true); }}
            >
               <motion.div
                 animate={{ y: [0, -10, 0] }}
                 transition={{ duration: 2, repeat: Infinity }}
                 whileHover={{ scale: 1.1 }}
               >
                 <div className="relative">
                    <Box size={64} className="text-purple-500 fill-purple-900 drop-shadow-[0_0_15px_rgba(147,51,234,0.5)]" />
                    <Sparkles size={24} className="absolute -top-2 -right-2 text-yellow-400 animate-spin-slow" />
                 </div>
                 <p className="font-pixel text-xs mt-4 text-purple-400 group-hover:text-purple-300 transition-colors">
                   Click para abrir Cofre
                 </p>
               </motion.div>
            </div>
         </div>
      </section>

      {/* --- Section 5: Final Interaction --- */}
      <section className="min-h-[60vh] flex flex-col items-center justify-center px-6 relative">
        <AnimatePresence>
          {!forgiven ? (
            <motion.div 
              className="text-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, scale: 0.5 }}
            >
               <h2 className="font-pixel text-2xl mb-12 animate-pulse text-purple-200">
                 ¿Me perdonas?
               </h2>
               <div className="flex flex-col md:flex-row gap-8 items-center justify-center">
                 <PixelButton variant="secondary" onClick={() => {
                   playXPSound();
                   setForgiven(true);
                 }} className="text-xl px-12 py-6 scale-125 shadow-[0_0_20px_rgba(220,20,60,0.6)]">
                   SÍ, TE PERDONO
                 </PixelButton>
               </div>
               <p className="mt-8 text-gray-500 font-mono text-sm">
                 (Presiona el botón para aceptar mi disculpa)
               </p>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center"
            >
              <motion.div 
                className="mb-8"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 0.5 }}
              >
                <Heart size={100} className="text-red-500 mx-auto fill-red-500 drop-shadow-[0_0_50px_rgba(147,51,234,0.8)]" />
              </motion.div>
              
              <h2 className="font-pixel text-3xl md:text-5xl text-white mb-6">
                ¡GRACIAS TANNIA!
              </h2>
              
              <div className="max-w-xl mx-auto bg-black/50 border border-purple-900 p-8 rounded-xl backdrop-blur-sm">
                 <p className="font-mono text-xl leading-relaxed">
                   Te amo, te extraño y quiero hacer las cosas bien contigo.
                   <br/><br/>
                   Este es mi pequeño primer paso para demostrarte lo mucho que significas para mí.
                 </p>
                 <div className="mt-8 flex justify-center gap-2">
                   {[...Array(5)].map((_, i) => (
                     <motion.div
                        key={i}
                        initial={{ y: 0 }}
                        animate={{ y: -20, opacity: 0 }}
                        transition={{ duration: 1, repeat: Infinity, delay: i * 0.2 }}
                     >
                       <PixelHeart className={i % 2 === 0 ? "text-red-500" : "text-purple-500"} />
                     </motion.div>
                   ))}
                 </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      {/* --- Minecraft Chest Modal --- */}
      <AnimatePresence>
        {showTreasure && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
            onClick={() => setShowTreasure(false)}
          >
            <motion.div
              initial={{ scale: 0.5, y: 100 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.5, y: 100 }}
              className="bg-[#c6c6c6] p-1 max-w-5xl w-full border-4 border-black relative shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Inner Minecraft GUI Styling */}
              <div className="border-t-4 border-l-4 border-white border-b-4 border-r-4 border-[#555555] p-6 bg-[#c6c6c6]">
                 {/* Header */}
                 <div className="flex justify-between items-center mb-6 text-[#404040]">
                   <h3 className="font-pixel text-xl md:text-2xl text-[#404040]">Cofre de Ender: Recuerdos</h3>
                   <button 
                      onClick={() => setShowTreasure(false)} 
                      className="hover:bg-red-600 hover:text-white p-1 transition-colors border-2 border-transparent hover:border-black rounded-sm"
                   >
                     <X size={28} />
                   </button>
                 </div>
                 
                 {/* Content Grid (Inventory Slots Look) */}
                 <div className="grid md:grid-cols-2 gap-6">
                    {/* Item 1 */}
                    <div className="group relative">
                      <div className="bg-[#8b8b8b] border-b-2 border-r-2 border-white border-t-2 border-l-2 border-[#373737] p-2 h-full">
                        <div className="bg-black border-2 border-[#373737] overflow-hidden h-64 md:h-80 flex items-center justify-center">
                           <img src={IMG_TREASURE_1} alt="Recuerdo Minecraft 1" className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity" />
                        </div>
                      </div>
                      <div className="absolute -bottom-3 left-1/2 transform -translate-x-1/2 bg-[#100010] border-2 border-purple-500 text-white text-[10px] font-pixel px-2 py-1 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-10">
                        Foto_Juntos.png
                      </div>
                    </div>

                    {/* Item 2 */}
                    <div className="group relative">
                      <div className="bg-[#8b8b8b] border-b-2 border-r-2 border-white border-t-2 border-l-2 border-[#373737] p-2 h-full">
                        <div className="bg-black border-2 border-[#373737] overflow-hidden h-64 md:h-80 flex items-center justify-center">
                           <img src={IMG_TREASURE_2} alt="Recuerdo Minecraft 2" className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity" />
                        </div>
                      </div>
                      <div className="absolute -bottom-3 left-1/2 transform -translate-x-1/2 bg-[#100010] border-2 border-purple-500 text-white text-[10px] font-pixel px-2 py-1 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-10">
                        Amor_Eterno.png
                      </div>
                    </div>
                 </div>
                 
                 <div className="mt-8 bg-[#8b8b8b] border-t-2 border-l-2 border-[#373737] border-b-2 border-r-2 border-white p-3">
                    <p className="font-pixel text-xs text-[#404040] text-center">
                      "Guardado en mi inventario para siempre..."
                    </p>
                 </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <footer className="text-center py-8 text-gray-600 font-mono text-xs">
        Hecho con ❤️, 💜 y arrepentimiento para Tannia.
      </footer>
    </div>
  );
};

export default App;
