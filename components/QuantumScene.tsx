/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Box, Text, Environment, ContactShadows, TorusKnot } from '@react-three/drei';
import * as THREE from 'three';

// Procedural Metallic twisted structure mimicking the cover image
const StructuralArt = () => {
  return (
    <group position={[0, -0.2, 0.06]} scale={[0.6, 0.6, 0.6]}>
      {/* Central metallic twisted core */}
      <mesh position={[0, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <torusKnotGeometry args={[0.6, 0.2, 128, 16, 2, 7]} />
        <meshStandardMaterial 
          color="#a0a0a0" 
          roughness={0.2} 
          metalness={0.9} 
          envMapIntensity={1.5}
        />
      </mesh>
      
      {/* Gold accent strands */}
      <mesh position={[0, 0, 0]} rotation={[0, 0, Math.PI / 2]} scale={[1.02, 1.02, 1.02]}>
         <torusKnotGeometry args={[0.6, 0.03, 128, 8, 2, 7]} />
         <meshStandardMaterial 
          color="#C5A059" 
          roughness={0.2} 
          metalness={1} 
          emissive="#C5A059"
          emissiveIntensity={0.2}
         />
      </mesh>

      {/* Upward pointing arrow/tip simulation */}
      <mesh position={[0, 1.6, 0]} rotation={[0,0,0]}>
         <coneGeometry args={[0.2, 0.5, 4]} />
         <meshStandardMaterial color="#fff" emissive="#fff" emissiveIntensity={0.8} />
      </mesh>
    </group>
  );
};

// A 3D representation of the Book
const BookModel = () => {
  const mesh = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (mesh.current) {
      const t = state.clock.getElapsedTime();
      // Gentle floating rotation
      mesh.current.rotation.y = -0.2 + Math.sin(t * 0.3) * 0.15;
      mesh.current.rotation.x = 0.05 + Math.cos(t * 0.2) * 0.05;
    }
  });

  const coverColor = "#1a1e2e"; // Deep dark blue/grey from image
  const pageColor = "#F5F5F0";

  return (
    <group ref={mesh} rotation={[0.1, -0.3, 0]}>
      <Float speed={2} rotationIntensity={0.2} floatIntensity={0.5}>
        
        {/* === BOOK GEOMETRY === */}
        
        {/* Front Cover */}
        <Box args={[3, 4.2, 0.05]} position={[0, 0, 0.25]}>
          <meshStandardMaterial color={coverColor} roughness={0.3} metalness={0.1} />
        </Box>
        
        {/* Back Cover */}
        <Box args={[3, 4.2, 0.05]} position={[0, 0, -0.25]}>
           <meshStandardMaterial color={coverColor} roughness={0.3} />
        </Box>
        
        {/* Spine */}
        <Box args={[0.4, 4.2, 0.55]} position={[-1.5, 0, 0]}>
           <meshStandardMaterial color={coverColor} roughness={0.3} />
        </Box>
        
        {/* Pages Block */}
        <Box args={[2.9, 4.1, 0.45]} position={[0.1, 0, 0]}>
           <meshStandardMaterial color={pageColor} roughness={0.9} />
        </Box>

        {/* === COVER DESIGN === */}
        <group position={[0, 0, 0.28]}>
            
            {/* Title */}
            <group position={[0, 1.3, 0]}>
                <Text
                    fontSize={0.22}
                    maxWidth={2.6}
                    lineHeight={1.2}
                    font="https://fonts.gstatic.com/s/inter/v12/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuLyfAZ9hjp-Ek-_EeA.woff"
                    textAlign="center"
                    anchorY="top"
                    color="white"
                >
                    LA ARQUITECTURA
                </Text>
                <Text
                    position={[0, -0.3, 0]}
                    fontSize={0.22}
                    maxWidth={2.6}
                    lineHeight={1.2}
                    font="https://fonts.gstatic.com/s/inter/v12/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuLyfAZ9hjp-Ek-_EeA.woff"
                    textAlign="center"
                    anchorY="top"
                    color="white"
                >
                    EMOCIONAL DEL ÉXITO
                </Text>
                <Text
                    position={[0, -0.6, 0]}
                    fontSize={0.22}
                    maxWidth={2.6}
                    lineHeight={1.2}
                    font="https://fonts.gstatic.com/s/inter/v12/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuLyfAZ9hjp-Ek-_EeA.woff"
                    textAlign="center"
                    anchorY="top"
                    color="white"
                >
                    PROFESIONAL
                </Text>
            </group>

            {/* Graphic Element */}
            <StructuralArt />

            {/* Author */}
            <Text
                position={[1.2, -1.8, 0]}
                fontSize={0.1}
                color="#ccc"
                font="https://fonts.gstatic.com/s/inter/v12/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuLyfAZ9hjp-Ek-_EeA.woff"
                anchorX="right"
                anchorY="bottom"
            >
                Ing. Jesús Rafael González Torres
            </Text>
        </group>

        {/* === SPINE TEXT === */}
        <group position={[-1.71, 0, 0]} rotation={[0, -Math.PI / 2, 0]}>
             <Text
                fontSize={0.15}
                color="#C5A059"
                anchorX="center"
                anchorY="middle"
                rotation={[0, 0, -Math.PI / 2]}
            >
                LA ARQUITECTURA EMOCIONAL
            </Text>
        </group>

      </Float>
    </group>
  );
};

export const BookHeroScene: React.FC = () => {
  return (
    <div className="absolute inset-0 z-0 opacity-100 pointer-events-none md:pointer-events-auto">
      <Canvas camera={{ position: [0, 0, 8], fov: 35 }}>
        <ambientLight intensity={0.5} />
        {/* Dramatic Lighting */}
        <spotLight position={[5, 10, 10]} angle={0.5} penumbra={1} intensity={1.5} color="#fff" />
        <pointLight position={[-10, 0, 5]} intensity={0.8} color="#4a90e2" /> {/* Blue rim light */}
        <pointLight position={[5, -5, 5]} intensity={0.5} color="#C5A059" /> {/* Gold rim light */}
        
        <BookModel />
        
        <ContactShadows position={[0, -3, 0]} opacity={0.5} scale={10} blur={2.5} far={4} color="#000" />
        <Environment preset="night" />
      </Canvas>
    </div>
  );
};

// Abstract connected nodes representing structure/network for other sections
export const AbstractStructureScene: React.FC = () => {
    return (
      <div className="w-full h-full absolute inset-0">
        <Canvas camera={{ position: [0, 0, 10], fov: 60 }}>
          <ambientLight intensity={0.5} />
          <Float speed={1} rotationIntensity={0.2} floatIntensity={0.2}>
             <group>
                {/* Central Structure */}
                <Box args={[0.05, 10, 0.05]} position={[0,0,0]}>
                    <meshStandardMaterial color="#333" />
                </Box>
                 <Box args={[10, 0.05, 0.05]} position={[0,0,0]}>
                    <meshStandardMaterial color="#333" />
                </Box>
                {/* Floating Nodes */}
                {[-3, -1.5, 0, 1.5, 3].map((x, i) => (
                    <group key={i} position={[x, Math.sin(x), 0]}>
                         <Box args={[0.3, 0.3, 0.3]} rotation={[Math.PI/4, Math.PI/4, 0]}>
                             <meshStandardMaterial color={i % 2 === 0 ? "#C5A059" : "#555"} wireframe />
                         </Box>
                    </group>
                ))}
             </group>
          </Float>
          <Environment preset="city" />
        </Canvas>
      </div>
    );
}