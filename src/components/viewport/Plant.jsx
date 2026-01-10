import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { useSpring, animated } from '@react-spring/three';
import * as THREE from 'three';
import useSimulationStore from '../../stores/simulationStore';

/**
 * Optimized Plant component using Scale-based animations for maximum stability (Fixes R3 NaN error)
 */
export default function Plant() {
    const { biomass, health, temperature } = useSimulationStore();
    const stemRef = useRef();

    // Health factor (0-1)
    const healthFactor = health / 100;

    // Smooth growth scaling using react-spring
    const { springGrowth, springWilt } = useSpring({
        springGrowth: biomass,
        springWilt: healthFactor < 0.3 || temperature > 40 ? 1 : 0,
        config: { tension: 60, friction: 25 }
    });

    // Color interpolation
    const plantColor = useMemo(() => {
        const healthyColor = new THREE.Color('#22c55e');
        const unhealthyColor = new THREE.Color('#eab308');
        const deadColor = new THREE.Color('#92400e');

        const finalColor = new THREE.Color();
        if (healthFactor > 0.5) {
            finalColor.copy(healthyColor).lerp(unhealthyColor, (1 - healthFactor) * 2);
        } else {
            finalColor.copy(unhealthyColor).lerp(deadColor, (0.5 - healthFactor) * 2);
        }
        return finalColor;
    }, [healthFactor]);

    const baseStemHeight = 4;
    const leafCount = 4;

    useFrame((state) => {
        const time = state.clock.getElapsedTime();
        const swayAmount = 0.05 * (1 + (1 - healthFactor));
        if (stemRef.current) {
            stemRef.current.rotation.z = Math.sin(time * 0.5) * swayAmount;
        }
    });

    return (
        <group>
            {/* Optimized Stem: Animate Scale instead of Geometry Args to avoid NaN */}
            <animated.mesh
                ref={stemRef}
                position-y={springGrowth.to(g => (g * baseStemHeight) / 2)}
                scale-y={springGrowth}
                scale-x={springGrowth.to(g => Math.min(1.2, 0.8 + g * 0.2))}
                scale-z={springGrowth.to(g => Math.min(1.2, 0.8 + g * 0.2))}
            >
                <cylinderGeometry args={[0.06, 0.1, baseStemHeight, 8]} />
                <meshStandardMaterial color={plantColor} roughness={1} metalness={0} />
            </animated.mesh>

            {/* Leaves */}
            <group>
                {Array.from({ length: leafCount }).map((_, i) => (
                    <Leaf
                        key={i}
                        index={i}
                        total={leafCount}
                        growth={springGrowth}
                        wilt={springWilt}
                        color={plantColor.clone().lerp(new THREE.Color('#166534'), 0.2)}
                        healthFactor={healthFactor}
                        baseStemHeight={baseStemHeight}
                    />
                ))}
            </group>
        </group>
    );
}

function Leaf({ index, total, growth, wilt, color, healthFactor, baseStemHeight }) {
    const angle = (index / total) * Math.PI * 2;
    const heightPercentage = 0.3 + (index / total) * 0.6;

    return (
        <animated.mesh
            position-y={growth.to(g => g * baseStemHeight * heightPercentage)}
            position-x={growth.to(g => Math.cos(angle) * (0.1 + g * 0.1))}
            position-z={growth.to(g => Math.sin(angle) * (0.1 + g * 0.1))}
            rotation-y={-angle}
            rotation-x={wilt.to(w => 0.5 + (w * 1.0))} // Wilting effect
            rotation-z={-0.6}
            scale={growth.to(g => Math.max(0.1, g * 0.5))}
        >
            <planeGeometry args={[0.6, 0.8]} />
            <meshStandardMaterial
                color={color}
                side={THREE.DoubleSide}
                roughness={1}
                transparent
                opacity={healthFactor < 0.2 ? 0.6 : 1}
            />
        </animated.mesh>
    );
}
