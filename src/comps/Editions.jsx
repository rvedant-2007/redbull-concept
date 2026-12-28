import { useAnimation } from "../animations";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import ScrollTrigger from "gsap/ScrollTrigger";
import { useRef } from "react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const CARDS = [
    {
        id: "original",
        name: "ORIGINAL",
        desc: "The classic wings. Iconic blue and silver.",
        img: "/images/original.png",
        bg: "bg-solar",
    },
    {
        id: "red",
        name: "RED EDITION",
        desc: "Crisp taste of watermelon.",
        img: "/images/red.png",
        bg: "bg-silver",
    },
    {
        id: "sugarfree",
        name: "SUGARFREE",
        desc: "Same wings, zero sugar.",
        img: "/images/sugarfree.png",
        bg: "bg-electric",
    },
];

export function Editions() {
    const cont = useRef(null);
    useAnimation(cont);

    useGSAP(() => {
        gsap.set("#original", {
            opacity: 1,
        });
        gsap.set("#red", {
            y: 10,
            opacity: 0,
        });
        gsap.set("#sugarfree", {
            y: 10,
            opacity: 0,
        });

        const t1 = gsap.timeline({
            scrollTrigger: {
                trigger: cont.current,
                start: "top top",
                end: "+=300%",
                pin: true,
                scrub: 0.8,
            },
        });

        t1.to("#original", {
            y: -10,
            opacity: 0,
        }).to(
            "#red",
            {
                y: 0,
                opacity: 1,
            },
            "-=0.3",
        );

        t1.to("#red", {
            y: -10,
            opacity: 0,
        }).to(
            "#sugarfree",
            {
                y: 0,
                opacity: 1,
            },
            "-=0.3",
        );
    });

    return (
        <section
            ref={cont}
            id="editions"
            className="relative h-screen w-full bg-midnight text-silver flex flex-col items-center gap-12 p-8 overflow-x-clip"
        >
            <span className="slide-up font-hero text-6xl text-center">
                <h1>DIFFERENT TASTE</h1>
                <h1>SAME SPIRIT</h1>
            </span>

            <div className="relative h-full w-full flex items-center justify-center">
                {CARDS.map((c) => (
                    <div
                        id={`${c.id}`}
                        key={`${c.id}`}
                        className="w-full h-full flex flex-col gap-2 lg:gap-0 justify-center items-center absolute inset-0"
                    >
                        <div
                            className={`group lg:absolute lg:left-[20vw] ${c.bg} px-12 py-4 rounded-xl`}
                        >
                            <img
                                src={`${c.img}`}
                                alt={`${c.id} image`}
                                className="max-h-[40vh] lg:max-h-[50vh] w-auto object-cover object-center"
                            />
                        </div>
                        <div className="lg:absolute lg:right-[20vw] flex flex-col gap-2 lg:gap-4 text-center items-center font-body">
                            <h1 className="font-bold text-lg lg:text-3xl">{c.name}</h1>
                            <h1 className="text-md lg:text-xl">{c.desc}</h1>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
