import { BufferAttribute, Color, ExtrudeGeometry, MathUtils } from 'three';
import { SVGLoader } from 'three/addons/loaders/SVGLoader.js';

export function createEmblemGeometry(svg) {
  const { paths } = new SVGLoader().parse(svg);
  const shapes = paths.flatMap((path) => path.toShapes());
  // These subdivisions keep the real logo outline and bevel, at the size
  // it is displayed, without tessellating every curve for print scale.
  const geometry = new ExtrudeGeometry(shapes, {
    depth: 70,
    bevelEnabled: true,
    bevelSegments: 3,
    bevelSize: 4,
    bevelThickness: 4,
    curveSegments: 8,
  });

  const positions = geometry.attributes.position;
  const colors = new Float32Array(positions.count * 3);
  const purple = new Color('#6b3ba7');
  const blue = new Color('#3b82f6');
  const cyan = new Color('#0ea5e9');
  const color = new Color();

  for (let i = 0; i < positions.count; i++) {
    const progress = MathUtils.clamp((positions.getX(i) - 42) / (970 - 42), 0, 1);
    if (progress < 0.55) color.copy(purple).lerp(blue, progress / 0.55);
    else color.copy(blue).lerp(cyan, (progress - 0.55) / 0.45);
    color.toArray(colors, i * 3);
  }

  geometry.setAttribute('color', new BufferAttribute(colors, 3));
  geometry.center();
  geometry.scale(0.0034, -0.0034, 0.0034);
  geometry.computeVertexNormals();
  return geometry;
}
