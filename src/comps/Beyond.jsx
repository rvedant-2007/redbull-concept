import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import ScrollTrigger from "gsap/ScrollTrigger";
import { useRef } from "react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

import { useAnimation } from "../animations";

const CARDS = [
    {
        id: "1",
        src: "/images/world/img1.jpeg",
    },
    {
        id: "2",
        src: "/images/world/img2.jpeg",
    },
    {
        id: "3",
        src: "/images/world/img3.jpeg",
    },
    {
        id: "4",
        src: "/images/world/img4.jpeg",
    },
];

export function Beyound() {
    const r = 65;
    const a = 30;

    const cont = useRef(null);

    useAnimation(cont);

    useGSAP(
        () => {
            gsap.set("#card-1", {
                opacity: 1,
            });
            gsap.set("#card-2", {
                x: 10,
                opacity: 0,
            });
            gsap.set("#card-3", {
                x: 10,
                opacity: 0,
            });
            gsap.set("#card-4", {
                x: 10,
                opacity: 0,
            });

            const t1 = gsap.timeline({
                scrollTrigger: {
                    trigger: cont.current,
                    start: "top top",
                    end: "+=400%",
                    pin: true,
                    scrub: 0.8,
                },
            });

            t1.to("#card-1", {
                x: -10,
                opacity: 0,
            }).to(
                "#card-2",
                {
                    x: 0,
                    opacity: 1,
                },
                "-=0.2",
            );

            t1.to("#card-2", {
                x: -10,
                opacity: 0,
            }).to(
                "#card-3",
                {
                    x: 0,
                    opacity: 1,
                },
                "-=0.2",
            );

            t1.to("#card-3", {
                x: -10,
                opacity: 0,
            }).to(
                "#card-4",
                {
                    x: 0,
                    opacity: 1,
                },
                "-=0.2",
            );
        },
        { scope: cont },
    );

    return (
        <section
            ref={cont}
            id="beyond"
            className="relative flex flex-col items-center h-screen w-full bg-midnight text-silver p-12 overflow-hidden"
        >
            <span className="slide-up font-hero text-6xl text-center">
                <h1>THE WORLD IS OUR</h1>
                <h1 className="text-solar">PLAYGROUND</h1>
            </span>
            <div className="flex items-center justify-center h-full w-full gap-8 relative">
                {CARDS.map((c, i) => (
                    <div id={`card-${c.id}`} key={c.id} className="absolute">
                        <img
                            src={`${c.src}`}
                            alt={`Card Image ${c.id}`}
                            className="max-h-[50vh] w-auto object-cover object-center rounded-2xl"
                        />
                    </div>
                ))}
            </div>
        </section>
    );
}
