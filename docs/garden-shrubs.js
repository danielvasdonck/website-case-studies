export const shrubNight = { value: 1 };
const materials = new WeakMap();

export function applyShrubBake(mesh, attribute = '_shrubbake') {
  const source = mesh.material;
  if (!materials.has(source)) {
    const material = source.clone();
    material.customProgramCacheKey = () => attribute === '_grassbake' ? 'grass-patch-night-1' : 'garden-edge-shrub-night-1';
    material.onBeforeCompile = shader => {
      shader.uniforms.shrubNight = shrubNight;
      shader.vertexShader = shader.vertexShader.replace('#include <common>', `
        #include <common>
        attribute vec4 ${attribute};
        varying vec4 vShrubLight;
      `).replace('#include <begin_vertex>', `
        #include <begin_vertex>
        vShrubLight = vec4(${attribute}.rgb * ${attribute}.rgb * ${attribute === '_grassbake' ? 'vec3(1.0)' : 'vec3(0.97, 0.87, 0.72)'}, ${attribute}.a);
      `);
      shader.fragmentShader = shader.fragmentShader.replace('#include <common>', `
        #include <common>
        uniform float shrubNight;
        varying vec4 vShrubLight;
      `).replace('#include <clipping_planes_fragment>', `
        #include <clipping_planes_fragment>
        if (shrubNight > 0.5 && vShrubLight.a > 0.99) {
          gl_FragColor = vec4(vShrubLight.rgb, 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
          #include <fog_fragment>
          return;
        }
      `);
    };
    materials.set(source, material);
  }
  mesh.material = materials.get(source);
}
