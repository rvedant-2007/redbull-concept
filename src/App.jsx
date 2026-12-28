import { RedBull } from "./comps/RedBull";
import { Hero } from "./comps/Hero";
import { Manifesto } from "./comps/Manifesto";
import { Inside } from "./comps/Inside";
import { Editions } from "./comps/Editions";
import { Beyound } from "./comps/Beyond";
import { Footer } from "./comps/Footer";

export default function App() {
    return (
        <main className="min-h-screen w-full relative overflow-x-clip">
            <section id="modelCont" className="relative z-0 bg-midnight">
                <RedBull />
                <Hero />
                <Manifesto />
                <Inside />
            </section>

            <section className="relative z-30 bg-midnight">
                <Editions />
                <Beyound />
                <Footer />
            </section>
        </main>
    );
}
