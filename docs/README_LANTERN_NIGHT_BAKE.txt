Park 4 Lantern Night Bake
========================

The lanterns use baked moonlight and violet spill in vertex colors on their dark metal housing. Their existing lavender diffuser and violet eave emissive materials are preserved. The three source LOD geometries are unchanged and retain 42,004 / 21,002 / 8,400 triangles (high / mid / low).

The offline Blender Cycles bake uses temporary cool and violet lights. No runtime lights or extra geometry were added. The browser replaces the metal shading with shared vertex-colored unlit materials, while each collection instance continues to use the existing placement, spatial batching, and independent LOD selection.

Assets: lods/lantern_night/lantern_{high,mid,low}_night.glb
Browser page: index_night_ground_bake.html
Lantern close-up: add ?focus=lantern to the page URL.

To run locally, open PowerShell in this folder and run:
  py -m http.server 8000
Then open:
  http://localhost:8000/index_night_ground_bake.html?focus=lantern

Use the original .blend and source lantern LOD GLBs for editing. These night GLBs are browser exports; the source assets were left unchanged.
