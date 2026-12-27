import { RedBull } from "./comps/RedBull";
import { Hero } from "./comps/Hero";
import { Manifesto } from "./comps/Manifesto";
import { Inside } from "./comps/Inside";

export default function App() {
    return (
        <main className="min-h-screen w-full relative overflow-x-clip">
            <section id="modelCont" className="relative bg-midnight">
                <RedBull />
                <Hero />
                <Manifesto />
                <Inside />
            </section>
        </main>
    );
}
