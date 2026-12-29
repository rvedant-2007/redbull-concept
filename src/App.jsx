import { useCallback, useState } from "react";
import { Preloader } from "./comps/Preloader";
import { RedBull } from "./comps/RedBull";
import { Hero } from "./comps/Hero";
import { Manifesto } from "./comps/Manifesto";
import { Inside } from "./comps/Inside";
import { Editions } from "./comps/Editions";
import { Footer } from "./comps/Footer";

export default function App() {
    const [modelReady, setModelReady] = useState(false);
    const [loaded, setLoaded] = useState(false);

    const handleModelReady = useCallback(() => setModelReady(true), []);
    const handleRevealStart = useCallback(() => setLoaded(true), []);

    return (
        <main className="min-h-screen w-full relative overflow-x-clip">
            <Preloader
                modelReady={modelReady}
                onRevealStart={handleRevealStart}
            />

            <section id="modelCont" className="relative z-0 bg-midnight">
                <RedBull onReady={handleModelReady} />
                <Hero ready={loaded} />
                <Manifesto />
                <Inside />
            </section>

            <section className="relative z-30 bg-midnight">
                <Editions />
                <Footer />
            </section>
        </main>
    );
}
