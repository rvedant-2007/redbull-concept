import { RedBull } from "./RedBull";
import { useAnimation } from "../animations";
import { useRef } from "react";

export function Hero() {
    const cont = useRef(null);

    useAnimation(cont);
    return (
        <section
            ref={cont}
            id="hero"
            className="h-screen w-full bg-[url('/images/hero_bg.png')] bg-cover bg-center flex text-silver relative overflow-hidden"
        >
            <div className="h-[40vh] w-full absolute bottom-0 bg-linear-to-t from-black to-transparent"></div>

            <div className="flex flex-col justify-center h-full w-full z-10">
                <span className="font-body text-3xl absolute top-8 left-8">
                    <h1>Red Bull</h1>
                </span>
                <div className="flex flex-col items-center lg:items-start text-center lg:text-left lg:px-30">
                    <span className="flex flex-col items-center gap-10">
                        <span className="text-8xl lg:text-[15rem] tracking-wider font-hero">
                            <h1 className="slide-up-instant">DEFY</h1>
                            <h1 className="slide-up-instant">GRAVITY</h1>
                        </span>
                        <span>
                            <button
                                onClick={() => {
                                    document
                                        .getElementById("manifesto")
                                        ?.scrollIntoView({
                                            behavior: "smooth",
                                        });
                                }}
                                className="bg-solar text-midnight rounded-full px-4 py-2 font-body cursor-pointer border border-transparent hover:border-solar hover:bg-transparent hover:text-solar transition-colors duration-300"
                            >
                                Explore the energy ↓
                            </button>
                        </span>
                    </span>
                </div>
                <span className="font-body text-md lg:text-xl absolute bottom-4 left-4 text-center flex flex-col items-center gap-2">
                    <h1>Giving wiiings since 1987</h1>
                </span>
                <span className="font-body text-xs md:text-lg absolute bottom-4 right-4 text-center">
                    <h1>SCROLL TO EXPLORE ↓</h1>
                </span>
            </div>
        </section>
    );
}
