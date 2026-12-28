export function Footer() {
    const scrollInto = (id) => {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    };

    return (
        <footer
            id="footer"
            className="h-screen w-full flex flex-col items-center justify-center text-silver relative overflow-hidden bg-midnight"
        >
            <span>
                <h1 className="font-hero text-[22rem] text-solar">RED BULL</h1>
            </span>
            <div className="w-full flex items-center">
                <div className="w-[70vw] h-auto border-t border-racing/40 self-start flex gap-6 p-8">
                    <button
                        onClick={() => scrollInto("hero")}
                        className="bg-electric text-solar rounded-full px-4 py-2 font-body cursor-pointer border border-transparent hover:border-solar hover:bg-transparent hover:text-solar transition-colors duration-300"
                    >
                        Home
                    </button>
                    <button
                        onClick={() => scrollInto("manifesto")}
                        className="bg-electric text-solar rounded-full px-4 py-2 font-body cursor-pointer border border-transparent hover:border-solar hover:bg-transparent hover:text-solar transition-colors duration-300"
                    >
                        Manifesto
                    </button>
                    <button
                        onClick={() => scrollInto("inside")}
                        className="bg-electric text-solar rounded-full px-4 py-2 font-body cursor-pointer border border-transparent hover:border-solar hover:bg-transparent hover:text-solar transition-colors duration-300"
                    >
                        Inside
                    </button>
                    <button
                        onClick={() => scrollInto("editions")}
                        className="bg-electric text-solar rounded-full px-4 py-2 font-body cursor-pointer border border-transparent hover:border-solar hover:bg-transparent hover:text-solar transition-colors duration-300"
                    >
                        Editions
                    </button>
                    <button
                        onClick={() => scrollInto("beyond")}
                        className="bg-electric text-solar rounded-full px-4 py-2 font-body cursor-pointer border border-transparent hover:border-solar hover:bg-transparent hover:text-solar transition-colors duration-300"
                    >
                        Beyond
                    </button>
                </div>
                <span className="ml-auto px-12">
                    <button className="bg-solar text-midnight rounded-full px-4 py-2 font-body cursor-pointer border border-transparent hover:border-solar hover:bg-transparent hover:text-solar transition-colors duration-300">
                        FIND YOUR WIIINGS ↗
                    </button>
                </span>
            </div>
        </footer>
    );
}
