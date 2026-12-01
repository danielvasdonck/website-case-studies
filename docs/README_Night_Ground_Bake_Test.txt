Park 4 Night Ground and Plaza Bake Test
=======================================

Source: Park_4.blend
Test page: index_night_ground_bake.html

This sidecar browser page tests baked nighttime lighting on the Landscape, Turf surface, and main PLAZA. The existing ground bake uses the 34 placed lantern positions, with soft violet point lights matching the lanterns in Park_4.blend (RGB 0.54, 0.12, 1.0), over a cool ambient fill. The Landscape bake is 2048x2048. Close turf uses a 4096x4096 combined material-and-light texture; its distant LOD uses a 1024x1024 copy to keep downloads and memory lighter.

The main PLAZA bake is a separate asset: 109,976 evaluated polygons merged into one mesh, one material, and one 4096x4096 JPEG texture. It uses 13 nearby lantern light clusters, a cool blue moon fill, and shadows from nearby tree branches and foliage. The GLB is Draco-compressed and about 4.1 MB; the baked plaza therefore renders as one mesh/draw call. Its checked-by-default “Baked night PLAZA” control works independently of “Baked night ground.”

The original Park_4.blend and index.html remain unchanged. “Night skybox preview” dims the browser's general lighting so the rest of the park reads as night. Other park objects retain their own materials and are not part of the Plaza bake.

The turf keeps separate high and low baked exports. The high version is loaded only when the existing turf LOD logic requests close detail; the lower version is used at a distance. The source chunk ground is filtered by its Earth, Strata, and Turf material groups while the baked ground meshes are active, so the two versions do not overlap.

To view it, run a local web server from the Park_4_Web_Preview folder, then open:
  http://localhost:8000/index_night_ground_bake.html

Baked assets:
  Park4_Night_Landscape.glb
  Park4_Night_Turf_High.glb
  Park4_Night_Turf_Low.glb
  Park4_Night_Plaza_Visible.glb

Bake images are embedded in the GLBs. The PNG/JPEG files in the staging folder are source bake images and preview images.
Plaza visibility correction (25 November 2026): The export follows the saved Park_4.blend view-layer visibility, excluding 124 mesh parts belonging to the four hidden road assemblies, plus two hidden optional water meshes. 1,054 visible plaza meshes are baked. Baked night PLAZA replaces only the matching plaza_big placement. The original is suppressed in initial loads, frame LOD updates, and asynchronous tier completion; unchecking restores it. The source visibility manifest records every included and excluded object. The View plaza button frames the corrected model. Mipmaps and 4x anisotropic filtering keep the atlas stable at oblique angles.


Stone pagoda night bake (26 November 2026)
------------------------------------------
Four PAGODA collection instances in Park_4.blend are represented by one shared high/mid/low prototype family. The single atlas per LOD bakes cool moonlit stone, green moss/lichen, and restrained violet lantern spill; the temporary bake lights are not shipped. Repeated instances are batched by the browser renderer. High/mid/low geometry contains 469,306 / 187,721 / 56,279 triangles respectively, and all three GLBs embed their JPEG atlas. Original pagoda triangles are removed from static chunks by unique PAGODA materials within their original placement bounds, preventing overlap.

Japanese Crimson Maple night lighting bake (27 November 2026)
-----------------------------------------------------------
Two collection instances in Park_4.blend reuse one Japanese maple high/mid/low LOD family. Each LOD preserves the original mesh and albedo textures; moonlight and violet fill are stored in a compact vertex-color attribute. The preview uses unlit, textured materials with baked color, so no per-tree runtime lights or extra texture atlas are added. Normals and tangents are omitted from the exported tree meshes. The original Park_4.blend and original LOD GLBs remain untouched.

Triangle counts (high/mid/low): 1,721,128 / 857,271 / 326,567. Export sizes: 17.1 / 9.6 / 4.3 MB. The high LOD gains a vertex-color channel; mid and low exports are smaller than the original GLBs. The maple keeps the same eight material primitives per LOD, and both placed instances are batched by the browser renderer.
