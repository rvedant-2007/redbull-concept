import { Center, Environment, useGLTF } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import ScrollTrigger from "gsap/ScrollTrigger";
import { Suspense, useEffect, useRef, useState } from "react";
gsap.registerPlugin(ScrollTrigger, useGSAP);

const RedBullModel = ({ onReady }) => {
    const { scene } = useGLTF("/models/red_bull.glb");

    const model = useRef(null);
    const innerModel = useRef(null);

    useEffect(() => {
        onReady?.();
    }, [onReady]);

    useGSAP(() => {
        let posX = 0;
        let posX2 = 0;
        let posX3 = 0;
        const mm = gsap.matchMedia();

        mm.add("(min-width: 1024px)", () => {
            posX = 5;
            posX2 = -6;
            posX3 = 5;
        });

        const t1 = gsap.timeline({
            scrollTrigger: {
                trigger: "#modelCont",
                start: "top top",
                end: "bottom bottom",
                scrub: 0.8,
            },
        });

        gsap.set(model.current.position, {
            x: posX,
            y: 0,
            z: 0,
        });

        gsap.set(model.current.rotation, {
            x: -0.15,
            y: 2,
            z: 0.2,
        });

        gsap.to(innerModel.current.position, {
            y: 0.1,
            repeat: -1,
            yoyo: true,
            duration: 3,
            ease: "power1.inOut",
        });

        gsap.to(innerModel.current.rotation, {
            y: 0.1,
            repeat: -1,
            yoyo: true,
            duration: 3,
            ease: "power2.inOut",
        });

        t1.to(model.current.position, {
            x: posX2,
        }).to(
            model.current.rotation,
            {
                x: 0.15,
                y: 2.8,
                z: -0.2,
            },
            "<",
        );

        t1.to(model.current.position, {
            x: posX3,
        }).to(
            model.current.rotation,
            {
                x: -0.15,
                y: 2,
                z: 0.2,
            },
            "<",
        );
    }, []);

    return (
        <group ref={model}>
            <group ref={innerModel}>
                <Center>
                    <primitive object={scene} scale={1} />
                </Center>
            </group>
        </group>
    );
};

export function RedBull({ onReady }) {
    const [active, setActive] = useState(true);

    useGSAP(() => {
        ScrollTrigger.create({
            trigger: "#editions",
            start: "top top",
            onEnter: () => setActive(false),
            onLeaveBack: () => setActive(true),
            onRefresh: (self) => setActive(self.progress === 0),
        });
    });

    return (
        <div className="bg-transparent pointer-events-none h-screen w-full fixed top-0 z-1">
            <Canvas
                className="bg-transparent h-full w-full pointer-events-none"
                camera={{ position: [0, 0, 12], fov: 40 }}
                frameloop={active ? "always" : "never"}
            >
                <ambientLight intensity={2} color={"white"} />
                <Suspense fallback={null}>
                    <Environment preset="studio" />
                </Suspense>
                <Suspense fallback={null}>
                    <RedBullModel onReady={onReady} />
                </Suspense>
            </Canvas>
        </div>
    );
}

useGLTF.preload("/models/red_bull.glb");
