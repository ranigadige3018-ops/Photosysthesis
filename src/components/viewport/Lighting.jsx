import { useMemo } from 'react';

/**
 * Optimized light setup for low-end devices
 * Removed shadows and simplified calculation
 */
export default function Lighting({ intensity = 50 }) {
    const lightIntensity = intensity / 100;

    return (
        <>
            <ambientLight intensity={0.4} />

            <hemisphereLight
                intensity={0.4}
                color="#ffffff"
                groundColor="#0f172a"
            />

            <directionalLight
                position={[5, 10, 5]}
                intensity={lightIntensity * 1.5}
                color="#fef3c7"
            />

            {/* Small fill light for depth without shadows */}
            <pointLight position={[-5, 5, -5]} intensity={0.2} color="#1e293b" />
        </>
    );
}
