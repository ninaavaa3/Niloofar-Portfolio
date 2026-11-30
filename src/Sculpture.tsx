import { useEffect, useRef, useState } from "react";

export default function Sculpture() {
  const host = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let disposed = false;
    let cleanup = () => {};
    void import("./three")
      .then((THREE) => {
        if (disposed || !host.current) return;
        const element = host.current;
        let renderer: InstanceType<typeof THREE.WebGLRenderer>;
        try {
          renderer = new THREE.WebGLRenderer({
            alpha: true,
            antialias: true,
            powerPreference: "low-power",
          });
        } catch {
          return;
        }
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
        renderer.setClearColor(0x000000, 0);
        renderer.outputColorSpace = THREE.SRGBColorSpace;
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 1.6;
        element.appendChild(renderer.domElement);

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
        camera.position.set(0, 0, 10.5);
        const geometry = new THREE.TorusKnotGeometry(1.37, 0.49, 220, 40, 2, 3);
        const material = new THREE.MeshPhysicalMaterial({
          color: 0x684152,
          metalness: 0.38,
          roughness: 0.29,
          clearcoat: 0.35,
          clearcoatRoughness: 0.3,
        });
        const knot = new THREE.Mesh(geometry, material);
        knot.rotation.set(0.3, -0.55, -0.3);
        scene.add(knot);
        scene.add(new THREE.AmbientLight(0xf3e5de, 2.4));
        const key = new THREE.DirectionalLight(0xfff5e7, 5);
        key.position.set(-3, 5, 5);
        scene.add(key);
        const rim = new THREE.DirectionalLight(0xc2a9bc, 4);
        rim.position.set(4, 1, -2);
        scene.add(rim);
        const fill = new THREE.DirectionalLight(0x704a59, 1);
        fill.position.set(-2, -3, 2);
        scene.add(fill);
        const resize = new ResizeObserver(() => {
          const { width, height } = element.getBoundingClientRect();
          renderer.setSize(width, height);
          camera.aspect = width / height;
          camera.updateProjectionMatrix();
          renderer.render(scene, camera);
        });
        resize.observe(element);
        const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
        let visible = true;
        const observer = new IntersectionObserver(([entry]) => {
          visible = entry.isIntersecting;
        });
        observer.observe(element);
        let pointerX = 0;
        let pointerY = 0;
        const onPointer = (event: PointerEvent) => {
          const bounds = element.getBoundingClientRect();
          pointerX = ((event.clientX - bounds.left) / bounds.width - 0.5) * 0.3;
          pointerY =
            ((event.clientY - bounds.top) / bounds.height - 0.5) * 0.25;
        };
        const resetPointer = () => {
          pointerX = 0;
          pointerY = 0;
        };
        element.addEventListener("pointermove", onPointer);
        element.addEventListener("pointerleave", resetPointer);
        let frame = 0;
        let phase = 0;
        let previous = 0;
        const render = (time: number) => {
          if (!reduced.matches) frame = requestAnimationFrame(render);
          if (!visible || document.hidden || time - previous < 30) return;
          const delta = Math.min((time - previous) / 1000, 0.05);
          previous = time;
          if (!reduced.matches) {
            phase += delta;
            knot.rotation.y = -0.55 + phase * 0.085 + pointerX;
            knot.rotation.x = 0.3 + Math.sin(phase * 0.2) * 0.17 + pointerY;
            knot.rotation.z = -0.3 + Math.sin(phase * 0.15) * 0.12;
          }
          renderer.render(scene, camera);
        };
        const onMotionChange = () => {
          cancelAnimationFrame(frame);
          previous = 0;
          render(performance.now());
        };
        reduced.addEventListener("change", onMotionChange);
        frame = requestAnimationFrame(render);
        setReady(true);
        cleanup = () => {
          cancelAnimationFrame(frame);
          reduced.removeEventListener("change", onMotionChange);
          resize.disconnect();
          observer.disconnect();
          element.removeEventListener("pointermove", onPointer);
          element.removeEventListener("pointerleave", resetPointer);
          geometry.dispose();
          material.dispose();
          renderer.dispose();
          renderer.domElement.remove();
        };
      })
      .catch(() => {
        /* The inline sculpture remains available without WebGL. */
      });
    return () => {
      disposed = true;
      cleanup();
    };
  }, []);

  return (
    <div
      className={`sculpture ${ready ? "sculpture-ready" : ""}`}
      ref={host}
      aria-hidden="true"
    >
      <svg className="sculpture-fallback" viewBox="0 0 500 500">
        <defs>
          <linearGradient id="plum" x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#a48392" />
            <stop offset=".45" stopColor="#704a59" />
            <stop offset="1" stopColor="#30212e" />
          </linearGradient>
        </defs>
        <g fill="none" stroke="url(#plum)" strokeWidth="48">
          <ellipse
            cx="250"
            cy="250"
            rx="120"
            ry="155"
            transform="rotate(45 250 250)"
          />
          <ellipse
            cx="250"
            cy="250"
            rx="120"
            ry="155"
            transform="rotate(-45 250 250)"
          />
        </g>
      </svg>
    </div>
  );
}
