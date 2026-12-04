import * as THREE from 'three';

// The bake and atlas are shared by all four trees and all three detail levels.
const profiles = new Map([
  ['TREE 3 | moonlit canopy', { texture: 'canopy-normal.jpg', gain: [2.7, 2.05, 3.6], normalScale: 0.5, roughness: 0.6, clearcoat: 0.06 }],
  ['TREE 3 | moonlit bark', { texture: 'bark-normal.jpg', dayAlbedo: 'bark-day.jpg', gain: [1, 1, 1], normalScale: 0.7, roughness: 0.88, clearcoat: 0 }]
]);
const pairs = new Map();
const loader = new THREE.TextureLoader();

function dayTexture(filename) {
  const texture = loader.load(new URL('./lods/tree_3/' + filename, import.meta.url).href);
  texture.flipY = false;
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
  return texture;
}

function materialFor(material, night) {
  const pair = pairs.get(material?.name);
  if (!pair) return material;
  if (night) return pair.night;
  if (!pair.day) {
    const profile = profiles.get(material.name);
    const map = profile.dayAlbedo ? dayTexture(profile.dayAlbedo) : pair.night.map;
    if (profile.dayAlbedo) map.colorSpace = THREE.SRGBColorSpace;
    pair.day = new THREE.MeshPhysicalMaterial({
      name: material.name,
      map,
      color: new THREE.Color(...profile.gain.map(value => 1 / value)),
      normalMap: dayTexture(profile.texture),
      normalScale: new THREE.Vector2(profile.normalScale, profile.normalScale),
      roughness: profile.roughness,
      clearcoat: profile.clearcoat,
      side: pair.night.side
    });
  }
  return pair.day;
}

export function prepareTree3(root, night) {
  root.traverse(object => {
    if (!object.isMesh) return;
    const original = object.material;
    if (!profiles.has(original.name) || !original.isMeshBasicMaterial || !object.geometry.hasAttribute('color')) {
      throw new Error('TREE 3 is missing its baked material or vertex lighting.');
    }
    const pair = pairs.get(original.name);
    if (!pair) {
      original.toneMapped = false;
      pairs.set(original.name, { night: original, day: null });
    } else if (original !== pair.night) {
      if (original.map !== pair.night.map) original.map?.dispose();
      original.dispose();
    }
    object.material = materialFor(original, night);
  });
}

export function updateTree3Theme(scene, prototypes, night) {
  const switchMesh = object => {
    if (object.isMesh) object.material = materialFor(object.material, night);
  };
  scene.traverse(switchMesh);
  for (const [key, prototype] of prototypes) {
    if (!key.startsWith('tree_3:')) continue;
    prototype.root.traverse(switchMesh);
    for (const template of prototype.meshTemplates.meshes) {
      template.material = materialFor(template.material, night);
    }
  }
}
