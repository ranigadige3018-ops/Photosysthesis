import { useState, useRef } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import useSimulationStore from '../../stores/simulationStore';
import Plant from './Plant';
import Environment from './Environment';
import Lighting from './Lighting';

/**
 * Main 3D scene component for plant simulation
 */
export default function PlantScene() {
    const { lightIntensity } = useSimulationStore();
    const controlsRef = useRef();
    const [isResetting, setIsResetting] = useState(false);

    const handleResetCamera = () => {
        if (controlsRef.current && !isResetting) {
            setIsResetting(true);

            // Smoothly animate camera back to default position
            const controls = controlsRef.current;
            const startPosition = controls.object.position.clone();
            const startTarget = controls.target.clone();
            const endPosition = { x: 5, y: 5, z: 5 };
            const endTarget = { x: 0, y: 0, z: 0 };

            const duration = 1000; // 1 second
            const startTime = Date.now();

            const animate = () => {
                const elapsed = Date.now() - startTime;
                const progress = Math.min(elapsed / duration, 1);

                // Easing function (ease-in-out)
                const eased = progress < 0.5
                    ? 2 * progress * progress
                    : 1 - Math.pow(-2 * progress + 2, 2) / 2;

                // Interpolate position
                controls.object.position.x = startPosition.x + (endPosition.x - startPosition.x) * eased;
                controls.object.position.y = startPosition.y + (endPosition.y - startPosition.y) * eased;
                controls.object.position.z = startPosition.z + (endPosition.z - startPosition.z) * eased;

                // Interpolate target
                controls.target.x = startTarget.x + (endTarget.x - startTarget.x) * eased;
                controls.target.y = startTarget.y + (endTarget.y - startTarget.y) * eased;
                controls.target.z = startTarget.z + (endTarget.z - startTarget.z) * eased;

                controls.update();

                if (progress < 1) {
                    requestAnimationFrame(animate);
                } else {
                    setIsResetting(false);
                }
            };

            animate();
        }
    };

    return (
        <div style={{ width: '100%', height: '100%', position: 'relative' }}>
            <Canvas
                camera={{ position: [5, 5, 5], fov: 50 }}
                gl={{
                    antialias: false,
                    powerPreference: "low-power",
                    stencil: false,
                    depth: true
                }}
            >
                {/* Fog for depth effect */}
                <fog attach="fog" args={['#020617', 5, 25]} />

                {/* Scene components */}
                <Lighting intensity={lightIntensity} />
                <Plant />
                {/* Simple Floor - No Shadows */}
                <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.1, 0]}>
                    <planeGeometry args={[20, 20]} />
                    <meshStandardMaterial color="#0f172a" roughness={1} />
                </mesh>

                {/* Camera controls */}
                <OrbitControls
                    ref={controlsRef}
                    enableDamping
                    dampingFactor={0.05}
                    minDistance={3}
                    maxDistance={15}
                    makeDefault
                />
            </Canvas>

            {/* Reset camera button */}
            <button
                onClick={handleResetCamera}
                disabled={isResetting}
                className="absolute top-6 right-6 px-4 py-2 bg-slate-800/80 hover:bg-slate-700 text-slate-100 border border-slate-700 rounded-lg text-xs font-bold transition-all backdrop-blur-md active:scale-95"
            >
                {isResetting ? 'Auto-Aligning...' : 'Reset View'}
            </button>
        </div>
    );
}
