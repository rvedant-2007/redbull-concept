import { useRef } from "react";
import { useAnimation } from "../animations";

export function Manifesto() {
    const cont = useRef(null);
    useAnimation(cont);
    return (
        <section
            ref={cont}
            id="manifesto"
            className="h-screen w-full bg-midnight flex items-center justify-end text-silver relative overflow-hidden p-6 lg:px-40"
        >
            <div className="flex flex-col justify-center h-full w-full lg:max-w-2xl z-10">
                <span className="slide-up flex flex-col gap-8">
                    <span className="text-7xl font-hero">
                        <h1>LIMITS ARE MADE TO BE</h1>
                        <h1 className="text-solar">QUESTIONED</h1>
                    </span>
                    <span className="flex flex-col">
                        <p className="slide-up text-lg font-body text-wrap">
                            From jumping out of the stratosphere to pushing
                            human endurance past every ceiling—every legend
                            started by refusing to stay on the ground.
                        </p>
                    </span>
                </span>
            </div>
            <div className="absolute inset-0 w-full h-full flex items-center justify-center text-[10rem] lg:text-[25rem] font-hero tracking-tighter text-silver/10">
                ENERGY
            </div>
        </section>
    );
}
