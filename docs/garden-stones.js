import * as THREE from 'three';

export const gardenStoneNight = { value: 1 };
const bakedMaterials = new WeakMap();
const grain = { value: null };

function mineralTexture(bytes, size) {
  const texture = new THREE.Data3DTexture(bytes, size, size, size);
  texture.format = THREE.RedFormat;
  texture.wrapS = texture.wrapT = texture.wrapR = THREE.RepeatWrapping;
  texture.magFilter = THREE.LinearFilter;
  texture.minFilter = THREE.LinearMipmapLinearFilter;
  texture.generateMipmaps = true;
  texture.needsUpdate = true;
  return texture;
}

function loadGrain() {
  const neutral = mineralTexture(new Uint8Array([128]), 1);
  grain.value = neutral;
  // One small volume lets the grain follow every face, including overhangs.
  new THREE.FileLoader().setResponseType('arraybuffer').load(
    new URL('./textures/garden-stone-grain-64.bin', import.meta.url).href,
    (buffer) => {
      if (buffer.byteLength !== 64 ** 3) return;
      grain.value = mineralTexture(new Uint8Array(buffer), 64);
      neutral.dispose();
    }
  );
}

export function applyGardenStoneBake(mesh) {
  const original = mesh.material;
  if (!original.isMeshStandardMaterial) return;
  if (bakedMaterials.has(original)) {
    mesh.material = bakedMaterials.get(original);
    return;
  }
  if (!grain.value) loadGrain();
  const material = original.clone();
  material.customProgramCacheKey = () => 'garden-stone-night-v1';
  material.onBeforeCompile = (shader) => {
    shader.uniforms.gardenStoneNight = gardenStoneNight;
    shader.uniforms.gardenStoneGrain = grain;
    shader.vertexShader = shader.vertexShader.replace('#include <common>', `
      #include <common>
      attribute vec4 _gardenbake;
      varying vec4 vStoneBake;
      varying vec3 vStoneGrainPosition;
    `).replace('#include <begin_vertex>', `
      #include <begin_vertex>
      vec4 stonePosition = vec4(position, 1.0);
      #ifdef USE_INSTANCING
        stonePosition = instanceMatrix * stonePosition;
      #endif
      vStoneGrainPosition = (modelMatrix * stonePosition).xyz * 1.38;
      vStoneBake = vec4(_gardenbake.rgb * _gardenbake.rgb, _gardenbake.a);
    `);
    shader.fragmentShader = shader.fragmentShader.replace('#include <common>', `
      #include <common>
      uniform float gardenStoneNight;
      uniform highp sampler3D gardenStoneGrain;
      varying vec4 vStoneBake;
      varying vec3 vStoneGrainPosition;
    `).replace('#include <opaque_fragment>', `
      if (gardenStoneNight > 0.5 && vStoneBake.a > 0.5) {
        float grain = texture(gardenStoneGrain, vStoneGrainPosition).r;
        outgoingLight = vStoneBake.rgb * (0.30 + 1.40 * grain);
      }
      #include <opaque_fragment>
    `);
  };
  bakedMaterials.set(original, material);
  mesh.material = material;
}
