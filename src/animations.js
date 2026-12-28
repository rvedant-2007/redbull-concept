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
                        duration: 0.5,
                        ease: "power1.out",
                        overwrite: true,
                        scrollTrigger: {
                            trigger: e,
                            start: "top 90%",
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

            if (scope.current.classList.contains("curtain-pin")) {
                ScrollTrigger.create({
                    trigger: scope.current,
                    start: "top top",
                    end: "+=100%",
                    pin: true,
                    pinSpacing: false,
                });

                gsap.to(scope.current.children[0], {
                    scale: 0.9,
                    opacity: 0.4,
                    ease: "none",
                    scrollTrigger: {
                        trigger: scope.current,
                        start: "top top",
                        end: "+=100%",
                        scrub: true,
                    },
                });
            }
        },
        { scope },
    );
}
