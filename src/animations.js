import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function useAnimation(scope) {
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

            gsap.fromTo(
                ".slide-up-instant",
                {
                    y: 20,
                    opacity: 0,
                },
                {
                    y: 0,
                    opacity: 1,
                    duration: 1.7,
                    delay: 0.5,
                    stagger: 0.3,
                    ease: "power2.out",
                    overwrite: true,
                },
            );
        },
        { scope },
    );
}
