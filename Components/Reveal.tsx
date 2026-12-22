import { Children, cloneElement, ReactElement, Ref, useEffect, useRef } from "react";

type Direction = "left" | "right" | "top" | "bottom";
type Effect = "fade" | "slide" | "roll";

interface IReveal {
    children: ReactElement<{ ref?: Ref<HTMLElement> }> | ReactElement<{ ref?: Ref<HTMLElement> }>[];
    effect?: Effect;
    from?: Direction;
    /** Animate each child one after the other */
    cascade?: boolean;
    duration?: number;
}

const offsets: Record<Direction, [string, string]> = {
    left: ["-100%", "0"],
    right: ["100%", "0"],
    top: ["0", "-100%"],
    bottom: ["0", "100%"],
};

const getKeyframes = (effect: Effect, from?: Direction): Keyframe[] => {
    const [x, y] = from ? offsets[from] : ["0", "0"];
    const rotate = effect === "roll" ? ` rotate(${from === "right" ? 120 : -120}deg)` : "";
    return [
        { opacity: effect === "slide" ? 1 : 0, transform: `translate3d(${x}, ${y}, 0)${rotate}`, visibility: "visible" },
        { opacity: 1, transform: "none", visibility: "visible" },
    ];
};

/**
 * Animates its children the first time they scroll into view. No wrapper element is added,
 * and without JavaScript the content is simply visible.
 */
export default function Reveal({ children, effect = "fade", from, cascade, duration = 1000 }: IReveal) {
    const elements = useRef<(HTMLElement | null)[]>([]);

    useEffect(() => {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

        const roots = elements.current.filter(Boolean) as HTMLElement[];
        const targets = cascade && roots.length === 1
            ? Array.from(roots[0].children) as HTMLElement[]
            : roots;

        targets.forEach(target => target.style.visibility = "hidden");

        // Observe the untransformed elements, so off-screen starting positions still trigger
        const observer = new IntersectionObserver(entries => {
            if (!entries.some(entry => entry.isIntersecting)) return;
            observer.disconnect();
            targets.forEach((target, i) => {
                target.style.visibility = "";
                target.animate(getKeyframes(effect, from), {
                    duration,
                    delay: cascade ? i * duration / (targets.length + 1) : 0,
                    easing: "ease",
                    fill: "backwards",
                });
            });
        }, { threshold: 0.1 });

        roots.forEach(root => observer.observe(root));

        return () => {
            observer.disconnect();
            targets.forEach(target => target.style.visibility = "");
        };
    }, [effect, from, cascade, duration]);

    return (
        <>
            {Children.map(children, (child, i) => cloneElement(child, {
                ref: (element: HTMLElement | null) => { elements.current[i] = element; },
            }))}
        </>
    );
}
