export const templeNight = { value: 1 };

// Mean linear luminance of the original color maps, used to retain the tile,
// stone and timber grain inside the baked lighting.
const meanLuminance = {
  'gray granite 1': 0.095, 'gray granite 2': 0.073,
  'gray granite 3': 0.123, 'gray granite 4': 0.091,
  'warm weathered 1': 0.0175, 'warm weathered 2': 0.0256,
  'warm weathered 3': 0.012, 'warm weathered 4': 0.032,
  'aged vermilion': 0.025, 'aged bronze': 0.14, 'charcoal ceramic 1': 0.0043
};

export function prepareTemple(root) {
  root.traverse(mesh => {
    if (!mesh.isMesh || !mesh.geometry.hasAttribute('_templebake')) return;
    const material = mesh.material;
    const surface = material.name.split(' | ').pop();
    material.customProgramCacheKey = () => 'temple-night-1';
    material.onBeforeCompile = shader => {
      shader.uniforms.templeNight = templeNight;
      shader.uniforms.templeGrainScale = { value: 1 / (meanLuminance[surface] || 1) };
      shader.vertexShader = shader.vertexShader.replace('#include <common>', `
        #include <common>
        attribute vec4 _templebake;
        varying vec4 vTempleBake;
      `).replace('#include <begin_vertex>', `
        #include <begin_vertex>
        vTempleBake = vec4(mix(_templebake.rgb * _templebake.rgb, _templebake.rgb, _templebake.a), _templebake.a);
      `);
      shader.fragmentShader = shader.fragmentShader.replace('#include <common>', `
        #include <common>
        uniform float templeNight;
        uniform float templeGrainScale;
        varying vec4 vTempleBake;
      `).replace('#include <map_fragment>', `
        #include <map_fragment>
        if (templeNight > 0.5) {
          float grain = clamp(dot(diffuseColor.rgb, vec3(0.2126, 0.7152, 0.0722)) * templeGrainScale, 0.48, 1.75);
          vec3 radiance = vTempleBake.rgb * grain;
          if (vTempleBake.a > 0.99) {
            // Pane coordinates are baked per opening, behind the modeled lattice.
            vec2 delta = (vTempleBake.xy - vec2(0.52, 0.43)) * vec2(2.3, 3.2);
            float glow = 1.0 / (1.0 + 3.8 * dot(delta, delta));
            radiance = vec3(0.073, 0.040, 0.035) + glow * mix(vec3(0.23, 0.13, 0.052), vec3(0.49, 0.245, 0.079), vTempleBake.z);
          }
          gl_FragColor = vec4(radiance, 1.0);
          #include <colorspace_fragment>
          #include <fog_fragment>
          return;
        }
      `);
    };
  });
}

