# Asset organization

This directory intentionally contains documentation only. Do not add real-world map data, external 3D models, copyrighted music, private photographs, or large binary assets as part of the foundation task.

When assets are introduced, keep source files distinct from optimized runtime files. A possible organization is:

```text
assets/
├── source/       Blender source, original textures, and licensed source data
├── runtime/      optimized, game-ready models, textures, and audio
├── geographic/   licensed source datasets and documented derived products
└── provenance/   per-asset source, license, author, attribution, and changes
```

glTF/GLB is the preferred candidate runtime 3D format. Verify Blender export and Babylon.js import settings before adopting it as an enforced pipeline. Record license terms and attribution for every external item. Public availability does not grant reuse rights.

Future world assets use right-handed, Y-up coordinates and metre units. Keep the geographic source CRS and conversion to the local project origin documented per dataset. One world unit represents one metre. Verify exports and any physics integration before relying on this convention operationally.
