import * as THREE from 'three';

const dayMaterials = new WeakMap();
const mixedMaterials = new WeakMap();
let atlas, exterior;

function withBake(material, mixed) {
  material.customProgramCacheKey = () => mixed ? 'buildings-planters-v1' : 'buildings-night-v1';
  material.onBeforeCompile = shader => {
    shader.uniforms.buildingsAtlas = { value: atlas };
    shader.vertexShader = shader.vertexShader.replace('#include <common>', `
      #include <common>
      attribute vec4 _buildinglight;
      attribute vec2 _buildinguv;
      varying vec4 vBuildingLight;
      varying vec2 vBuildingUv;
    `).replace('#include <begin_vertex>', `
      #include <begin_vertex>
      vBuildingLight = vec4(_buildinglight.rgb * _buildinglight.rgb, _buildinglight.a);
      vBuildingUv = _buildinguv;
    `);
    shader.fragmentShader = shader.fragmentShader.replace('#include <common>', `
      #include <common>
      varying vec4 vBuildingLight;
      varying vec2 vBuildingUv;
      uniform sampler2D buildingsAtlas;
    `).replace('#include <opaque_fragment>', (mixed
      ? 'if (vBuildingLight.a > 0.5) outgoingLight = vBuildingLight.rgb;'
      : 'outgoingLight = vBuildingLight.rgb * texture2D(buildingsAtlas, vBuildingUv).rgb;') + '\n#include <opaque_fragment>');
  };
  return material;
}

export function setBuildingsNight(root, night) {
  root.traverse(mesh => {
    if (!mesh.geometry?.hasAttribute('_buildinglight')) return;
    if (!dayMaterials.has(mesh)) dayMaterials.set(mesh, mesh.material);
    const original = dayMaterials.get(mesh);
    if (!night) { mesh.material = original; return; }
    if (!atlas) {
      atlas = new THREE.TextureLoader().load(new URL('./buildings-night.jpg', import.meta.url).href);
      atlas.flipY = false;
      atlas.colorSpace = THREE.SRGBColorSpace;
      atlas.anisotropy = 4;
    }
    if (original.name === 'Moss | olive green cushions') {
      if (!mixedMaterials.has(original)) {
        const mixed = withBake(original.clone(), true);
        mixedMaterials.set(original, mixed);
        original.addEventListener('dispose', () => mixed.dispose());
      }
      mesh.material = mixedMaterials.get(original);
    } else {
      exterior ??= withBake(new THREE.MeshBasicMaterial({ name: 'BUILDINGS | baked night', side: THREE.DoubleSide, toneMapped: false }), false);
      mesh.material = exterior;
    }
  });
}
