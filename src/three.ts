// Export only the primitives used by the signature sculpture so the lazy-loaded
// renderer does not pull in the rest of Three.js's public API.
export {
  WebGLRenderer,
  SRGBColorSpace,
  ACESFilmicToneMapping,
  Scene,
  PerspectiveCamera,
  TorusKnotGeometry,
  MeshPhysicalMaterial,
  Mesh,
  AmbientLight,
  DirectionalLight,
} from 'three';
