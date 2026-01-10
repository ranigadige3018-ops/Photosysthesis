import { Environment as DreiEnvironment } from '@react-three/drei';

/**
 * Environment component with ground plane and ambient environment
 */
export default function Environment() {
    return (
        <>
            {/* Ground plane - soil/earth colored */}
            <mesh
                rotation={[-Math.PI / 2, 0, 0]}
                position={[0, -0.5, 0]}
                receiveShadow
            >
                <planeGeometry args={[10, 10]} />
                <meshStandardMaterial
                    color="#5c4033"
                    roughness={0.9}
                    metalness={0.1}
                />
            </mesh>

            {/* Drei Environment for ambient lighting and reflections */}
            <DreiEnvironment preset="sunset" />
        </>
    );
}
