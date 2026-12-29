import { useRef } from "react";
import { useAnimation } from "../animations";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import ScrollTrigger from "gsap/ScrollTrigger";
gsap.registerPlugin(useGSAP, ScrollTrigger);

const BUTTONS = [
    {
        id: 1,
        scrollto: "hero",
        name: "Home",
    },
    {
        id: 2,
        scrollto: "manifesto",
        name: "Manifesto",
    },
    {
        id: 3,
        scrollto: "inside",
        name: "Inside",
    },
    {
        id: 4,
        scrollto: "editions",
        name: "Editions",
    },
];

export function Footer() {
    const scrollInto = (id) => {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    };

    const cont = useRef(null);

    useAnimation(cont);

    return (
        <footer
            id="footer"
            ref={cont}
            className="h-screen w-full flex flex-col items-center text-silver relative overflow-hidden bg-midnight"
        >
            <span className="slide-up mx-auto my-auto text-center">
                <h1 className="font-hero text-[11rem] lg:text-[22rem] text-solar">RED BULL</h1>
            </span>
            <div className="w-full flex flex-col lg:flex-row gap-2 lg:gap-0 items-center py-2">
                <div className="w-[70vw] h-auto self-start flex gap-1 lg:gap-6 border-t border-racing/40 lg:p-8 p-2">
                    {BUTTONS.map((b) => (
                        <button
                            onClick={() => scrollInto(b.scrollto)}
                            className="bg-electric text-solar rounded-full px-4 py-2 font-body cursor-pointer border border-transparent hover:border-solar hover:bg-transparent hover:text-solar transition-colors duration-300 text-xs lg:text-lg"
                        >
                            {b.name}
                        </button>
                    ))}
                </div>
                <span className="self-start lg:self-center lg:ml-auto px-2 lg:px-12">
                    <button className="bg-silver text-midnight rounded-full px-4 py-2 font-body cursor-pointer border border-transparent hover:border-solar hover:bg-transparent hover:text-solar transition-colors duration-300 text-xs lg:text-lg">
                        FIND YOUR WIIINGS ↗
                    </button>
                </span>
            </div>
            <div className="w-full px-4 lg:px-8 pb-4 pt-1 flex items-center justify-end border-t border-racing/20">
                <p className="font-sub text-[10px] sm:text-xs uppercase tracking-[0.2em] text-silver/65">
                    Fueled by{" "}
                    <a
                        href="https://vethanthavel.vercel.app"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-solar hover:text-silver underline decoration-solar/50 underline-offset-4 transition-colors duration-300"
                    >
                        Ved
                    </a>
                </p>
            </div>
        </footer>
    );
}
