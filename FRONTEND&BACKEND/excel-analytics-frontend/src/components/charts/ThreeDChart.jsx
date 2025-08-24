import React, { useRef, useEffect } from 'react';
import PropTypes from 'prop-types';
import * as THREE from 'three';

const ThreeDChart = ({ data, width, height, colors }) => {
  const mountRef = useRef(null);

  useEffect(() => {
    if (!mountRef.current) return;

    // Setup scene
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      75,
      width / height,
      0.1,
      1000
    );
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    mountRef.current.appendChild(renderer.domElement);

    // Lights
    scene.add(new THREE.AmbientLight(0xffffff, 0.7));
    const dirLight = new THREE.DirectionalLight(0xffffff, 0.5);
    dirLight.position.set(0, 1, 1).normalize();
    scene.add(dirLight);

    // Bars
    const barWidth = 1;
    const gap = 0.5;
    data.forEach((value, i) => {
      const geometry = new THREE.BoxGeometry(barWidth, value, barWidth);
      const material = new THREE.MeshStandardMaterial({
        color: colors[i] || 0x3b82f6,
      });
      const bar = new THREE.Mesh(geometry, material);
      bar.position.set(
        i * (barWidth + gap),
        value / 2,
        0
      );
      scene.add(bar);
    });

    // Camera position
    camera.position.set(
      data.length,
      Math.max(...data) * 1.2,
      data.length * 1.5
    );
    camera.lookAt(
      (data.length * (barWidth + gap)) / 2 - (barWidth + gap) / 2,
      0,
      0
    );

    // Animate
    const animate = () => {
      scene.rotation.y += 0.005;
      renderer.render(scene, camera);
      requestAnimationFrame(animate);
    };
    animate();

    return () => {
      mountRef.current.removeChild(renderer.domElement);
    };
  }, [data, width, height, colors]);

  return <div ref={mountRef} />;
};

ThreeDChart.propTypes = {
  data: PropTypes.arrayOf(PropTypes.number).isRequired,
  width: PropTypes.number,
  height: PropTypes.number,
  colors: PropTypes.arrayOf(PropTypes.string),
};

ThreeDChart.defaultProps = {
  width: 600,
  height: 400,
  colors: [],
};

export default ThreeDChart;
