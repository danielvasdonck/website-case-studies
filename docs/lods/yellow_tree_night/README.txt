YELLOW TREE NIGHT LODs

Leaf gradient update: the night preview's Tree leaf gradient checkbox now
applies a smooth vertical brightness ramp to the six leaf materials. The
lower canopy retains its current brightness and the top reaches a 0.40
linear multiplier. The ramp is calculated per vertex and interpolated
across each leaf, using a shared model-space height range of 1.738218 to
11.852536 for every LOD and placement. The fragment shader multiplies the
leaf color by the interpolated value before fog. It adds no geometry,
textures, light sources, or draw calls. Bark is excluded. Unchecking the
control compiles the original leaf shader for an actual A/B comparison.

2026-11-25 update: the night preview now applies a 0.55 linear multiplier
to leaf material RGB (blue 0.58), reducing displayed canopy brightness by
roughly one quarter. Bark uses a shared external 1024px detailed texture,
yellow_bark_v2_1024.jpg, with a cool night material tint. Include this JPEG
and the updated HTML when copying the preview. The three embedded GLBs
alone retain the prior color treatment; the HTML supplies this update.
All tree placements and all LODs reuse one texture. Mipmaps and anisotropic
filtering keep it stable at distance and readable at oblique angles.

Use these three GLBs through the existing Yellow tree LOD family in
index_night_ground_bake.html. The original LOD files are left unchanged.

The night treatment is baked into the existing diffuse color textures. It
warms the gold foliage and bark while retaining a cool shadow tint. The
browser uses an unlit material for this asset, so no per-tree light or shadow
calculation is added at runtime. Existing UV coordinates and LOD geometry are
preserved. Unused normal maps are omitted from these browser variants.

The current page continues to choose high, mid, and low versions using its
existing per-instance LOD rules. Each placed collection instance can therefore
keep its own position and switch detail independently.

Approximate GLB sizes:
  high: 12.3 MB (source 16.6 MB)
  mid:  10.1 MB (source 14.1 MB)
  low:   1.7 MB (source 5.2 MB)

The combined three LOD files are about 33% smaller than the original three
source LODs. This is a static texture treatment rather than a directional
shadow lightmap; lantern spill remains a property of the surrounding park.
