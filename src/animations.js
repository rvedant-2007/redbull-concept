import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function useAnimation(scope, ready = true) {
    useGSAP(
        () => {
            const select = gsap.utils.selector(scope);

            select(".slide-up").forEach((e) => {
                gsap.fromTo(
                    e,
                    {
                        y: 20,
                        opacity: 0,
                    },
                    {
                        y: 0,
                        opacity: 1,
                        duration: 0.8,
                        ease: "power1.out",
                        overwrite: true,
                        scrollTrigger: {
                            trigger: e,
                            start: "top 75%",
                        },
                    },
                );
            });
        },
        { scope },
    );

    useGSAP(
        () => {
            const select = gsap.utils.selector(scope);
            const items = select(".slide-up-instant");
            if (!items.length) return;

            if (!ready) {
                gsap.set(items, { y: 20, opacity: 0 });
                return;
            }

            gsap.fromTo(
                items,
                {
                    y: 20,
                    opacity: 0,
                },
                {
                    y: 0,
                    opacity: 1,
                    duration: 1.1,
                    delay: 0.15,
                    stagger: 0.18,
                    ease: "power2.out",
                    overwrite: true,
                },
            );
        },
        { scope, dependencies: [ready] },
    );
}
