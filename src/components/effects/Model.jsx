import React, { useRef } from 'react'
import { useGLTF, Text } from "@react-three/drei";
import { useFrame, useThree } from '@react-three/fiber'
import { MeshTransmissionMaterial } from "@react-three/drei";
import * as THREE from 'three';
import { useControls } from 'leva';
import translations from '../js/Translation.js';

export default function Model({ position = [0, 0, 0] }) {
    const { nodes } = useGLTF("/medias/crow.gltf");

    console.log(nodes);
    const { viewport } = useThree();
    const meshRef = useRef(null);
    const { mouse } = useThree(); // pegando posição do mouse

    const materialProps = useControls({

        thickness: { value: 1.4, min: 0, max: 3, step: 0.05 },
        roughness: { value: 0.2, min: 0, max: 1, step: 0.1 },
        transmission: {value: 1, min: 0, max: 1, step: 0.1},
        ior: { value: 1, min: 0, max: 3, step: 0.1 },
        chromaticAberration: { value: 0.02, min: 0, max: 1},
        backside: { value: true},
    })


    const initialRotation = [Math.PI / 2, 0, 0]; // rotação inicial

    useFrame(() => {
        if(meshRef.current){

            //meshRef.current.rotation.z += 0.01; // animação da rotação

            const factor = 0.5;
            
            meshRef.current.position.x = position[0] + mouse.x * factor;
            meshRef.current.position.y = position[1] + mouse.y * factor;

            // somando rotação do mouse à rotação inicial
            meshRef.current.rotation.x = initialRotation[0] - mouse.y * 0.03;
            meshRef.current.rotation.y = initialRotation[1] + mouse.x * 0.03;
            meshRef.current.rotation.z = initialRotation[2] - mouse.x * 0.4;
            
        }
    });

    return (
        <group position={position}> //viewport.width / 3.75
            {/* Texto na frente */}
            <Text 
                font={'/fonts/RubikMonoOne-Regular.ttf'}
                justify="center"
                position={[0, 0, -1]} 
                fontSize={1.3} 
                color="white" 
                anchorX="center" 
                anchorY="middle"
            >
                {translations.en.mainrole}
            </Text>

            {/* Mesh animado */}
            {/* <group ref={meshRef} scale={[0.05, 0.05, 0.05]}> */}
            <group ref={meshRef} 
                    scale={[1,0.3,1]}
                    rotation={[ Math.PI / 2, 0, 0 ]}
                    >
                {/* <mesh geometry={nodes.mesh_0.geometry}>
                    <MeshTransmissionMaterial {...materialProps} side={THREE.DoubleSide}/>
                </mesh>
                <mesh geometry={nodes.mesh_1.geometry}>
                    <MeshTransmissionMaterial {...materialProps}/>
                </mesh> */}
            <mesh ref={nodes} {...nodes.Node1}>
                <MeshTransmissionMaterial {...materialProps}/>
            </mesh>
            <mesh ref={nodes} {...nodes.Node2}>
                <MeshTransmissionMaterial {...materialProps}/>
            </mesh>

            
            </group>
        </group>
    )
}
