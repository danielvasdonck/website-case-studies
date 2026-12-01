Park 4 browser test
===================

Source: C:\Users\ukama\OneDrive\Documenten\Mind Melt\Website Creative\Park_Browser\Park_4.blend

This version uses Park 4 placements and the current Park_4.blend source. It keeps the
spatial chunk streaming and LOD setup, reuses static Park 3 chunks where their geometry
matches, and applies the Park 4 changes described below.
The path mesh material is removed from the inherited chunks before the Park 4 path GLB loads.
Existing LOD families and browser controls are carried forward.

Park 4 path mesh: 7 objects, 223,612 bytes.

Run from this folder:
  py -m http.server 8000
Then open http://localhost:8000/index.html

Landscape color: the Earth and Strata procedural Color Ramp outputs are baked into chunks/textures/park4_landscape_basecolor.png and assigned in both the high and low landscape chunks.
Rollback copies of the two original chunk files are in: C:\Users\ukama\OneDrive\Documenten\Mind Melt\Website Creative\Park_Browser\_backup_park4_landscape_color_20261120

Browser material fallback: 16 procedural-only materials that previously exported as white now use their Color Ramp average or Blender diffuse swatch. The Landscape retains its baked 1024x1024 Color Ramp image. Source bridge image maps remain in the GLTFs.
Rollback copies of the 60 changed high/low chunk files are in: C:\Users\ukama\OneDrive\Documenten\Mind Melt\Website Creative\Park_Browser\_backup_park4_color_fallbacks_20261120

Bridge fix: BRIDGE | append this collection is loaded as Park4_BRIDGE.glb, a single merged 23,848-polygon asset at its Blender world position. The browser LOD chunk copies of its seven exclusive materials are removed so the bridge cannot disappear in the distant chunk or render twice.
Rollback copies of index.html and the four modified chunk files are in: C:\Users\ukama\OneDrive\Documenten\Mind Melt\Website Creative\Park_Browser\_backup_park4_bridge_fix_20261120

Zen Garden LODs: one root-aligned placement from Park_4.blend. High, mid, and low models load independently according to their projected screen size. Low is about 2.3 MB; mid about 7.9 MB; high about 16.9 MB.

Foliage LOD A/B test: the viewer has an optional “Earlier foliage LOD (test)” checkbox. When enabled, tree-family and Zen Garden instances switch from mid to low LOD below a projected radius of 96 px (the standard threshold is 58 px). The high-detail threshold remains 190 px. This changes only distant/intermediate LOD selection; the checkbox is off by default. Compare FPS, triangles, and visual silhouette at the same camera position.

Repeated LOD instancing: identical placed models in the same 50 m spatial cell are rendered with InstancedMesh batches per family and LOD tier. This preserves each model's geometry, materials, and per-placement transform while reducing separate draw submissions. The preview HUD batch counter now reports static-chunk batches plus repeated LOD batch meshes. Assets that are animated or otherwise unsupported retain the normal cloned-mesh path.


Park 4 current-source refresh (24 November 2026): The 16 moved or reshaped static grass and garden meshes that differ from the Park 3 base are exported from the current Park_4.blend as a high and low LOD patch. The patch manifest removes their older triangles from the inherited chunks. The two updated path meshes remain in Park_4_paths.glb. The current turf mesh has been re-exported with high and low versions.

Navigation: Orbit with mouse drag and wheel remains available, with faster wheel response and a much lower minimum orbit distance. Click Walk mode for first-person navigation; WASD or arrow keys move, hold and drag the left mouse button to look around, Shift speeds up, and Esc returns to orbit. Walk mode starts at the current orbit focus on the turf surface and moves independently of an orbit target. Overhead views use the detailed turf mesh and extend fog and culling ranges with camera height. Horizontal chunk culling prevents terrain from disappearing just because the camera is high. A small polygon offset on the separate turf surface reduces z-fighting against the landscape.

Night-sky preview: the checked “Night skybox preview” control switches the background to a procedural equirectangular night sky and darkens the distance haze to match. It does not change the park's materials or lighting yet; uncheck it to compare with the daytime background. No external sky image is required.
