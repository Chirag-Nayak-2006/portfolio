"use client";

import * as THREE from "three";
import { useEffect, useRef } from "react";
import {OrbitControls } from "three/examples/jsm/Addons.js";
import gsap from "gsap";

export default function ThreeBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;

    if (!canvas) return;

    const scene = new THREE.Scene();

    const width = canvas.clientWidth;
    const height = canvas.clientHeight;

    const camera = new THREE.PerspectiveCamera(75, width / height, 1, 10000);

    camera.position.z = 10;

    //Renderer
    const renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
    });

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.NoToneMapping;

    renderer.setSize(width, height, false);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    const resizeObserver = new ResizeObserver(() => {
        const width = canvas.clientWidth;
        const height = canvas.clientHeight;

        if (width === 0 || height === 0) return;

        camera.aspect = width / height;
        camera.updateProjectionMatrix();

        renderer.setSize(width, height, false);
    });

    resizeObserver.observe(canvas);


    // Orbit Controls
    const controls = new OrbitControls(camera, renderer.domElement);

    controls.enableDamping = true;
    controls.dampingFactor = 0.05;

    controls.minDistance = 1;
    controls.maxDistance = 15;

    controls.enableZoom = true;
    controls.enablePan = false;
    controls.enableRotate = true;



    function createIcosahedron() {
      const geometry = new THREE.IcosahedronGeometry(3, 3);

      const edges = new THREE.EdgesGeometry(geometry);

      const material = new THREE.LineBasicMaterial({
        color: 0x131b23,
        transparent: true,
        opacity: 1,
      });

      return new THREE.LineSegments(edges, material);
    }

    function createTrefoilKnot() {
      const points: THREE.Vector3[] = [];

      const segments = 200;

      for (let i = 0; i <= segments; i++) {
        const t = (i / segments) * Math.PI * 2;

        const x = (2 + Math.cos(3 * t)) * Math.cos(2 * t);

        const y = (2 + Math.cos(3 * t)) * Math.sin(2 * t);

        const z = Math.sin(3 * t);

        points.push(new THREE.Vector3(x, y, z));
      }

      const spline = new THREE.CatmullRomCurve3(points);

      const geometry = new THREE.TubeGeometry(
        spline,
        150,
        0.45,
        5,
        true, 
      );

      const edges = new THREE.EdgesGeometry(geometry);

      const material = new THREE.LineBasicMaterial({
        color: 0x131b23,
        transparent: true,
        opacity: 1,
      });

      return new THREE.LineSegments(edges, material);
    }

    function createMengerSponge() {
        const group = new THREE.Group();

        const material = new THREE.LineBasicMaterial({
            color: 0x131b23,
            transparent: true,
            opacity: 1,
        });

        const level = 2;
        const size = 4;

        function isMengerCube(x: number, y: number, z: number) {
            while (x > 0 || y > 0 || z > 0) {
            const xDigit = x % 3;
            const yDigit = y % 3;
            const zDigit = z % 3;

            // Remove cubes where at least two coordinates
            // are in the middle third.
            if (
                (xDigit === 1 && yDigit === 1) ||
                (xDigit === 1 && zDigit === 1) ||
                (yDigit === 1 && zDigit === 1)
            ) {
                return false;
            }

            x = Math.floor(x / 3);
            y = Math.floor(y / 3);
            z = Math.floor(z / 3);
            }

            return true;
        }

        const divisions = Math.pow(3, level);
        const cubeSize = size / divisions;

        for (let x = 0; x < divisions; x++) {
            for (let y = 0; y < divisions; y++) {
            for (let z = 0; z < divisions; z++) {

                if (!isMengerCube(x, y, z)) continue;

                const geometry = new THREE.BoxGeometry(
                cubeSize,
                cubeSize,
                cubeSize
                );

                const edges = new THREE.EdgesGeometry(geometry);
                const wireframe = new THREE.LineSegments(edges, material);

                wireframe.position.set(
                (x + 0.5) * cubeSize - size / 2,
                (y + 0.5) * cubeSize - size / 2,
                (z + 0.5) * cubeSize - size / 2
                );

                group.add(wireframe);

                geometry.dispose();
            }
            }
        }

        return group;
    }


    const icosahedron = createIcosahedron();
    const trefoil = createTrefoilKnot();
    const mengerSponge = createMengerSponge();

    const objects: THREE.Object3D[] = [icosahedron, trefoil, mengerSponge ];

    objects.forEach((object) => {
      object.position.set(0, 0, 0);
      object.scale.setScalar(1.5);
    });

    let currentObject = 0;

    scene.add(objects[currentObject]);
    
    function setOpacity(object: THREE.Object3D, opacity: number) {
        object.traverse((child) => {
            if (child instanceof THREE.LineSegments) {
            const material = child.material as THREE.LineBasicMaterial;
            material.opacity = opacity;
            }
        });
    }

    function switchObject(nextObject: THREE.Object3D) {
      const current = objects[currentObject];

      scene.add(nextObject);

      nextObject.scale.setScalar(0.01);
      nextObject.visible = true;

      setOpacity(nextObject, 0);

      gsap.to(current.scale, {
          x: 0.01,
          y: 0.01,
          z: 0.01,
          duration: 0.6,
          ease: "power2.in",
          onComplete: () => {
          scene.remove(current);
          current.visible = false;
          }
      });

      gsap.to(nextObject.scale, {
          x: 1,
          y: 1,
          z: 1,
          duration: 0.6,
          ease: "power2.out",
      });

      const opacityProxy = { value: 0 };

      gsap.to(opacityProxy, {
          value: 1,
          duration: 0.6,
          onUpdate: () => {
          setOpacity(nextObject, opacityProxy.value);
          },
      });

      currentObject = objects.indexOf(nextObject);
    }

    // Set time interval of model cycle
    const switchInterval = setInterval(() => {
        const nextObject = objects[(currentObject + 1) % objects.length];

        switchObject(nextObject);
    }, 15000);



    const animate = () => {
      const object = objects[currentObject];

      object.rotation.x += 0.001;
      object.rotation.y += 0.002;

      controls.update();
      renderer.render(scene, camera);
    };

    renderer.setAnimationLoop(animate);

    return () => {
      resizeObserver.disconnect();
      clearInterval(switchInterval);
      renderer.setAnimationLoop(null);
    
      controls.dispose();
      renderer.dispose();
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />;
}
