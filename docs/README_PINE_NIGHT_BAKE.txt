Japanese Black Pine night lighting — Park 4 browser preview

The main, forked and Pine 02 models each have high, mid and low night GLBs.
They use the existing placement transforms: six main pines, two forked pines,
and one Pine 02. Instancing, independent LOD selection and fog culling remain active.

Lighting is a Blender Cycles diffuse irradiance bake (direct + indirect,
16 samples), stored in vertex colors. The palette uses cool moonlight and
restrained violet fill. Original needle color variations are retained.
The HTML uses unlit materials, so these pines need no per-frame light or
shadow calculations. Each LOD retains its original triangle and material
partition counts. No duplicate geometry or lighting overlay is added.

The Blender GLB exporter stores normalized 16-bit colors. The HTML converts
these once to normalized 8-bit GPU attributes and removes unused normals.
All pine instances and the Yellow Trees share one existing 1024px bark map:
lods/yellow_tree_night/yellow_bark_v2_1024.jpg
Keep that shared texture when copying or publishing the preview folder.

Files:
lods/pine_night/pine_{high,mid,low}_night.glb
lods/pine_forked_night/pine_forked_{high,mid,low}_night.glb
lods/pine_02_night/pine_02_{high,mid,low}_night.glb

The material setup in index_night_ground_bake.html is part of this bake:
the GLBs store illumination, and the viewer multiplies it by the needle
albedo or shared bark texture. They are not standalone fully textured
night assets for arbitrary viewers. Lighting rotates with each shared
tree instance; violet fill is a stylistic accent, not a separate bake
from each instance's exact surrounding lanterns.

The original source .blend files and daytime pine GLBs are preserved.
The exact previous HTML is index_night_before_pine_update_backup.html.
index_night_before_pine_bake.html is an A/B comparison page with original
pine materials, but with the same chunk-loading correction and focus camera.

Chunk-loading correction: old temple, Pine 02 and replaced path meshes
are now detached after scene traversal completes. Mutating the child list
during traversal previously caused two chunks to fail and retry repeatedly.

Preview focus parameters: ?focus=black-pine, ?focus=pine-forked, ?focus=pine-02.
The optional &compare=fixed parameter fixes adaptive view distance for A/B checks.
