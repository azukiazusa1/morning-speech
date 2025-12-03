import { useEffect, useMemo } from "react";
import Particles, { initParticlesEngine } from "@tsparticles/react";
import { loadSlim } from "tsparticles-slim";

export function ConfettiEffect({ show }) {
  useEffect(() => {
    initParticlesEngine(async (engine) => {
      await loadSlim(engine);
    });
  }, []);

  const particlesOptions = useMemo(
    () => ({
      particles: {
        number: {
          value: 0,
        },
        color: {
          value: ["#0d5c00", "#22c55e", "#84cc16", "#bef264", "#6ee7b7"],
        },
        shape: {
          type: ["circle", "square"],
        },
        opacity: {
          value: { min: 0, max: 1 },
          animation: {
            enable: true,
            speed: 2,
            startValue: "max",
            destroy: "min",
          },
        },
        size: {
          value: { min: 3, max: 8 },
        },
        life: {
          duration: {
            value: 2,
          },
          count: 1,
        },
        move: {
          enable: true,
          gravity: {
            enable: true,
            acceleration: 10,
          },
          speed: { min: 10, max: 20 },
          decay: 0.05,
          direction: "none",
          straight: false,
          outModes: {
            default: "destroy",
            top: "none",
          },
        },
        rotate: {
          value: {
            min: 0,
            max: 360,
          },
          direction: "random",
          move: true,
          animation: {
            enable: true,
            speed: 60,
          },
        },
      },
      emitters: {
        position: {
          x: 50,
          y: 50,
        },
        rate: {
          quantity: 50,
          delay: 0,
        },
        life: {
          count: 1,
          duration: 0.1,
        },
      },
    }),
    [],
  );

  if (!show) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-50">
      <Particles options={particlesOptions} className="w-full h-full" />
    </div>
  );
}
