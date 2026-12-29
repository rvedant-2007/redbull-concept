import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

const IMAGE_ASSETS = [
    { url: "/images/hero_bg.png", approxBytes: 4102450 },
    { url: "/images/original.png", approxBytes: 1097728 },
    { url: "/images/red.png", approxBytes: 765850 },
    { url: "/images/sugarfree.png", approxBytes: 1871155 },
];

const MODEL_ASSET = {
    url: "/models/red_bull.glb",
    approxBytes: 375705,
};

const FONT_SPECS = [
    '400 1em "Anton"',
    '400 1em "Inter"',
    '700 1em "Inter"',
    '400 1em "IBM Plex Mono"',
];

const TOTAL_IMAGE_BYTES = IMAGE_ASSETS.reduce(
    (sum, asset) => sum + asset.approxBytes,
    0,
);

const WEIGHTS = {
    images: 0.55,
    model: 0.3,
    fonts: 0.15,
};

const SAFETY_TIMEOUT_MS = 12000;

async function fetchWithProgress(url, approxBytes, onProgress, signal) {
    try {
        const res = await fetch(url, { signal });
        if (!res.ok) {
            onProgress(1);
            return;
        }

        if (!res.body) {
            await res.arrayBuffer();
            onProgress(1);
            return;
        }

        const headerLen = Number(res.headers.get("content-length"));
        const total = headerLen > 0 ? headerLen : approxBytes;
        const reader = res.body.getReader();
        let received = 0;

        while (true) {
            const { done, value } = await reader.read();
            if (done) break;
            received += value.byteLength;
            onProgress(Math.min(received / total, 1));
        }

        onProgress(1);
    } catch (err) {
        if (err?.name !== "AbortError") {
            onProgress(1);
        }
    }
}

function decodeImage(url) {
    return new Promise((resolve) => {
        const img = new Image();
        img.src = url;
        if (typeof img.decode === "function") {
            img.decode().then(resolve).catch(resolve);
        } else {
            img.onload = resolve;
            img.onerror = resolve;
        }
    });
}

async function preloadImage(asset, onProgress, signal) {
    await fetchWithProgress(
        asset.url,
        asset.approxBytes,
        (fraction) => onProgress(fraction * 0.92),
        signal,
    );
    if (!signal.aborted) {
        await decodeImage(asset.url);
        onProgress(1);
    }
}

async function preloadFonts(onProgress, isCancelled) {
    if (!document.fonts?.load) {
        onProgress(1);
        return;
    }

    let done = 0;
    const total = FONT_SPECS.length + 1;

    const tick = () => {
        if (isCancelled()) return;
        done += 1;
        onProgress(Math.min(done / total, 1));
    };

    await Promise.allSettled(
        FONT_SPECS.map((spec) => document.fonts.load(spec).finally(tick)),
    );

    await Promise.race([
        document.fonts.ready,
        new Promise((resolve) => setTimeout(resolve, 4000)),
    ]);

    tick();
}

function unlockScroll() {
    document.documentElement.style.removeProperty("overflow");
    document.body.style.removeProperty("overflow");
}

function lockScroll() {
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
}

export function Preloader({ modelReady, onRevealStart }) {
    const overlayRef = useRef(null);
    const hasExitedRef = useRef(false);
    const modelReadyRef = useRef(modelReady);
    const onRevealStartRef = useRef(onRevealStart);

    const progressRef = useRef({
        images: IMAGE_ASSETS.map(() => 0),
        modelBytes: 0,
        modelMounted: 0,
        fonts: 0,
    });

    const [displayProgress, setDisplayProgress] = useState(0);
    const [stage, setStage] = useState("Loading assets");
    const [unmounted, setUnmounted] = useState(false);

    useEffect(() => {
        onRevealStartRef.current = onRevealStart;
    }, [onRevealStart]);

    useEffect(() => {
        modelReadyRef.current = modelReady;
        if (modelReady) {
            progressRef.current.modelMounted = 1;
        }
    }, [modelReady]);

    // Lock scroll while the preloader is visible; always clear cleanly
    useEffect(() => {
        if (unmounted) {
            unlockScroll();
            return;
        }
        lockScroll();

        return () => {
            unlockScroll();
        };
    }, [unmounted]);

    useEffect(() => {
        const controller = new AbortController();
        let cancelled = false;
        let rafId = null;
        let exitTimerId = null;
        let modelPollTimerId = null;
        let displayed = 0;
        let assetsDone = false;

        const computeState = () => {
            const state = progressRef.current;

            const imagesWeighted =
                IMAGE_ASSETS.reduce(
                    (sum, asset, i) => sum + state.images[i] * asset.approxBytes,
                    0,
                ) / TOTAL_IMAGE_BYTES;

            const modelProgress = state.modelBytes * 0.75 + state.modelMounted * 0.25;
            const fontsProgress = state.fonts;

            const total =
                imagesWeighted * WEIGHTS.images +
                modelProgress * WEIGHTS.model +
                fontsProgress * WEIGHTS.fonts;

            let label = "Loading assets";
            if (assetsDone) {
                label = "Ready";
            } else if (fontsProgress < 1 && imagesWeighted >= 0.9 && modelProgress >= 0.9) {
                label = "Loading fonts";
            } else if (imagesWeighted < 1 && imagesWeighted <= modelProgress) {
                label = "Loading visuals";
            } else if (modelProgress < 1) {
                label = "Loading model";
            } else if (fontsProgress < 1) {
                label = "Loading fonts";
            }

            return { total: Math.min(total, 1), label };
        };

        const finishExit = () => {
            unlockScroll();
            setUnmounted(true);
            window.requestAnimationFrame(() => {
                ScrollTrigger.refresh();
            });
        };

        const runExit = () => {
            if (cancelled || hasExitedRef.current) return;
            hasExitedRef.current = true;

            unlockScroll();
            setStage("Ready");
            onRevealStartRef.current?.();

            const el = overlayRef.current;
            const prefersReduced = window.matchMedia(
                "(prefers-reduced-motion: reduce)",
            ).matches;

            if (!el) {
                finishExit();
                return;
            }

            if (prefersReduced) {
                gsap.to(el, {
                    opacity: 0,
                    duration: 0.25,
                    ease: "power1.out",
                    onComplete: finishExit,
                });
                return;
            }

            gsap.to(el, {
                yPercent: -100,
                duration: 0.75,
                ease: "power3.inOut",
                onComplete: finishExit,
            });
        };

        const tick = () => {
            if (cancelled) return;

            const { total, label } = computeState();
            const target = total * 100;
            const step = assetsDone ? 0.16 : 0.12;
            displayed += (target - displayed) * step;

            if (assetsDone && target - displayed < 0.4) {
                displayed = 100;
            }

            const rounded = Math.min(100, Math.round(displayed));
            setDisplayProgress(rounded);
            setStage(label);

            if (assetsDone && displayed >= 100) {
                exitTimerId = window.setTimeout(runExit, 240);
                return;
            }

            rafId = window.requestAnimationFrame(tick);
        };

        rafId = window.requestAnimationFrame(tick);

        const imageTasks = IMAGE_ASSETS.map((asset, index) =>
            preloadImage(
                asset,
                (p) => {
                    progressRef.current.images[index] = Math.max(
                        progressRef.current.images[index],
                        p,
                    );
                },
                controller.signal,
            ),
        );

        const modelFetchTask = fetchWithProgress(
            MODEL_ASSET.url,
            MODEL_ASSET.approxBytes,
            (p) => {
                progressRef.current.modelBytes = Math.max(
                    progressRef.current.modelBytes,
                    p,
                );
            },
            controller.signal,
        );

        const modelMountTask = new Promise((resolve) => {
            const check = () => {
                if (cancelled || modelReadyRef.current) {
                    progressRef.current.modelMounted = 1;
                    resolve();
                    return;
                }
                modelPollTimerId = window.setTimeout(check, 60);
            };
            check();
        });

        const fontTask = preloadFonts(
            (p) => {
                progressRef.current.fonts = Math.max(progressRef.current.fonts, p);
            },
            () => cancelled,
        );

        const safetyTimer = window.setTimeout(() => {
            if (cancelled) return;
            progressRef.current.images = IMAGE_ASSETS.map(() => 1);
            progressRef.current.modelBytes = 1;
            progressRef.current.modelMounted = 1;
            progressRef.current.fonts = 1;
            assetsDone = true;
        }, SAFETY_TIMEOUT_MS);

        Promise.allSettled([...imageTasks, modelFetchTask, modelMountTask, fontTask]).then(
            () => {
                if (cancelled) return;
                window.clearTimeout(safetyTimer);
                assetsDone = true;
            },
        );

        return () => {
            cancelled = true;
            controller.abort();
            window.clearTimeout(safetyTimer);
            if (rafId !== null) window.cancelAnimationFrame(rafId);
            if (exitTimerId !== null) window.clearTimeout(exitTimerId);
            if (modelPollTimerId !== null) window.clearTimeout(modelPollTimerId);
        };
    }, []);

    if (unmounted) return null;

    const clamped = Math.min(100, Math.max(0, displayProgress));
    const formatted = String(clamped).padStart(2, "0");

    return (
        <div
            ref={overlayRef}
            className="fixed inset-0 z-50 flex flex-col justify-between bg-midnight text-silver select-none overflow-hidden"
        >
            <div className="px-8 pt-8">
                <span className="font-body text-3xl text-silver">Red Bull</span>
            </div>

            <div className="flex items-center justify-center px-6">
                <div className="relative font-hero text-7xl sm:text-9xl lg:text-[11rem] tracking-wider leading-none uppercase">
                    <span className="text-silver/15" aria-hidden="true">
                        RED BULL
                    </span>
                    <span
                        className="absolute inset-0 text-solar will-change-[clip-path]"
                        style={{
                            clipPath: `inset(0 ${100 - clamped}% 0 0)`,
                        }}
                        aria-hidden="true"
                    >
                        RED BULL
                    </span>
                </div>
            </div>

            <div className="w-full px-8 pb-8 flex flex-col gap-3">
                <div className="flex items-baseline justify-between gap-4 border-t border-racing/40 pt-4">
                    <p
                        role="status"
                        aria-live="polite"
                        className="font-sub text-[10px] sm:text-xs uppercase tracking-[0.2em] text-silver/65"
                    >
                        {stage}
                    </p>
                    <span className="font-sub text-xs sm:text-sm tabular-nums tracking-[0.15em] text-solar">
                        {formatted}%
                    </span>
                </div>

                <progress
                    className="preloader-progress w-full h-[2px] block"
                    max={100}
                    value={clamped}
                    aria-label="Loading Red Bull experience"
                />
            </div>
        </div>
    );
}
