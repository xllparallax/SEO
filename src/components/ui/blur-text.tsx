/* eslint-disable @typescript-eslint/no-explicit-any */
import { useRef, useEffect, useState } from "react";
import { useSprings, animated, SpringValue } from "@react-spring/web";

interface BlurTextProps {
  text?: string;
  extraText?: string;
  delay?: number;
  className?: string;
  animateBy?: "words" | "letters";
  direction?: "top" | "bottom";
  threshold?: number;
  rootMargin?: string;
  animationFrom?: Record<string, any>;
  animationTo?: Record<string, any>[];
  easing?: (t: number) => number | string;
  onAnimationComplete?: () => void;
  textColors?: { main: string; extraGradient: string };
}

const BlurText: React.FC<BlurTextProps> = ({
  text = "",
  extraText = "",
  delay = 200,
  className = "",
  animateBy = "words",
  direction = "top",
  threshold = 0.1,
  rootMargin = "0px",
  animationFrom,
  animationTo,
  easing = "easeOutCubic",
  onAnimationComplete,
  textColors = {
    main: "text-gray-800",
    extraGradient:
      "bg-gradient-to-r from-purple-500 via-blue-500 to-indigo-500",
  }, // Color y gradiente por defecto
}) => {
  const mainElements = animateBy === "words" ? text.split(" ") : text.split("");
  const extraElements =
    animateBy === "words" ? extraText.split(" ") : extraText.split("");

  const [inView, setInView] = useState(false);
  const ref = useRef<HTMLParagraphElement>(null);
  const animatedCount = useRef(0);

  const defaultFrom: Record<string, any> =
    direction === "top"
      ? {
          filter: "blur(10px)",
          opacity: 0,
          transform: "translate3d(0,-50px,0)",
        }
      : {
          filter: "blur(10px)",
          opacity: 0,
          transform: "translate3d(0,50px,0)",
        };

  const defaultTo: Record<string, any>[] = [
    {
      filter: "blur(5px)",
      opacity: 0.5,
      transform:
        direction === "top" ? "translate3d(0,5px,0)" : "translate3d(0,-5px,0)",
    },
    { filter: "blur(0px)", opacity: 1, transform: "translate3d(0,0,0)" },
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          if (ref.current) {
            observer.unobserve(ref.current);
          }
        }
      },
      { threshold, rootMargin }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [threshold, rootMargin]);

  const allElements = [...mainElements, " ", ...extraElements];

  const springs = useSprings(
    allElements.length,
    allElements.map((_, i) => ({
      from: animationFrom || defaultFrom,
      to: inView
        ? async (
            next: (arg: Record<string, SpringValue<any>>) => Promise<void>
          ) => {
            for (const step of animationTo || defaultTo) {
              await next(step);
            }
            animatedCount.current += 1;
            if (
              animatedCount.current === allElements.length &&
              onAnimationComplete
            ) {
              onAnimationComplete();
            }
          }
        : animationFrom || defaultFrom,
      delay: i * delay,
      config: { easing: easing as any },
    }))
  );

  return (
    <p ref={ref} className={`blur-text ${className} flex flex-wrap`}>
      {springs.map((props, index) => {
        const isMainText = index < mainElements.length;
        return (
          <animated.span
            key={index}
            style={props}
            className={`inline-block transition-transform will-change-[transform,filter,opacity] ${
              isMainText
                ? textColors.main
                : `${textColors.extraGradient} bg-clip-text text-transparent`
            }`}
          >
            {allElements[index] === " " ? "\u00A0" : allElements[index]}
            {animateBy === "words" &&
              index < allElements.length - 1 &&
              "\u00A0"}
          </animated.span>
        );
      })}
    </p>
  );
};

export default BlurText;
