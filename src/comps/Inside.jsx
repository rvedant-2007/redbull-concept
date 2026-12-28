import { useRef } from "react";
import { useAnimation } from "../animations";

export function Inside() {
    const cont = useRef(null);
    useAnimation(cont);
    return (
        <section
            ref={cont}
            className="curtain-pin h-screen w-full bg-midnight flex items-center text-silver relative"
        >
            <div className="flex flex-col h-full w-full z-15 p-8 lg:px-40 lg:py-18">
                <span className="slide-up font-hero text-5xl self-center lg:self-start">
                    <h1>SMALL CAN. BIG CHARACTER.</h1>
                </span>
                <div className="grid grid-cols-2 gap-12 self-start my-auto">
                    <div className="slide-up font-body">
                        <h1 className="text-solar font-bold">75 mg</h1>
                        <h1>Caffeine</h1>
                        <h1 className="font-extralight">
                            Alertness and concentration.
                        </h1>
                    </div>
                    <div className="slide-up font-body">
                        <h1 className="text-solar font-bold">4</h1>
                        <h1>B Vitamins</h1>
                        <h1 className="font-extralight">B2, B3, B6 and B12.</h1>
                    </div>
                    <div className="slide-up font-body">
                        <h1 className="text-solar font-bold">1000 mg</h1>
                        <h1>Taurine</h1>
                        <h1 className="font-extralight">
                            A naturally occurring amino acid.
                        </h1>
                    </div>
                    <div className="slide-up font-body">
                        <h1 className="text-solar font-bold">250 ml</h1>
                        <h1>The Original</h1>
                        <h1 className="font-extralight">
                            Iconic blue and silver.
                        </h1>
                    </div>
                </div>
                <span className="text-xl self-center text-center">
                    <h1>
                        Values per 250 ml serving of the original Indian
                        formulation.
                    </h1>
                </span>
            </div>
        </section>
    );
}
