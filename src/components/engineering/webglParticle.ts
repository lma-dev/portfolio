import {
  BufferAttribute, BufferGeometry, OrthographicCamera, Points, PointsMaterial, Scene, WebGLRenderer,
} from "three";

export function createParticleRenderer(canvas: HTMLCanvasElement, context: WebGL2RenderingContext) {
  const renderer = new WebGLRenderer({ canvas, context, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
  const scene = new Scene();
  const camera = new OrthographicCamera(0, 1, 0, 1, 0, 10);
  camera.position.z = 1;
  const geometry = new BufferGeometry();
  const positions = new BufferAttribute(new Float32Array(9), 3);
  geometry.setAttribute("position", positions);
  const material = new PointsMaterial({ size: 4, sizeAttenuation: false });
  const points = new Points(geometry, material);
  points.frustumCulled = false;
  scene.add(points);
  let width = 0;
  let height = 0;

  return {
    draw(path: SVGPathElement, progress: number, reverse: boolean, color: string) {
      if (width !== canvas.clientWidth || height !== canvas.clientHeight) {
        width = canvas.clientWidth;
        height = canvas.clientHeight;
        renderer.setSize(width, height, false);
        camera.right = width;
        camera.bottom = height;
        camera.updateProjectionMatrix();
      }
      const length = path.getTotalLength();
      for (let index = 0; index < positions.count; index++) {
        const fraction = Math.max(0, progress - index * 0.065);
        const point = path.getPointAtLength(length * (reverse ? 1 - fraction : fraction));
        positions.setXYZ(index, point.x, point.y, 0);
      }
      positions.needsUpdate = true;
      material.color.set(color);
      renderer.render(scene, camera);
    },
    dispose() {
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
    },
  };
}
