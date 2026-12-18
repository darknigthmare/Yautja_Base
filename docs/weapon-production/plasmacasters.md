# Plasmacasters — production specification

Status: preliminary design; references and existing catalog IDs not yet reconciled. No production assets claimed.

## Candidate entries
- Jungle Hunter (1987)
- City Hunter (1990)
- Scar (AVP 2004)
- Wolf shoulder configuration (AVPR)
- Wolf handheld conversion (AVPR)
- Berserker (2010)
- Fugitive (2018; verify exact equipment)
- Scarface (Concrete Jungle; enumerate upgrades)
- Hunting Grounds (enumerate distinct meshes and skins)
- AVP 2010

## Asset contract
Shared canonical ID across 2D and 3D; distinguish physical variants, skins, and configurations. Record source title, timestamp/page or game build, reference confidence, rights and review status. Do not invent dimensions or unseen details as canon.

2D: transparent PNG layers, side/front/back/three-quarter/top-down/FPS, separate left/right where asymmetric, pivots, sprite atlas metadata, ground and inventory states. 3D: editable source, GLB/FBX exports, PBR textures, independent cannon and mount, articulation rig, LODs, attachment sockets and animation clips. Target resolutions depend on camera distance.

Components: cannon shell, visible muzzle, visible emitter, decorative panels, shoulder mount, backpack attachment, articulated links, visible cables where attested, emissive surfaces. Unseen internal parts remain unspecified.

Animation states: stowed, deploy, idle, aim, charge, release, recover, retract, damaged, detached where supported. Dual-cannon configurations have independent animation channels. Gameplay values are original balancing parameters, not canonical measurements.

VFX: charge glow, projectile, trail, impact, environmental lighting, optional heat effect only when appropriate. SFX: deployment, aim, charge, shot, impact, failure; use original or licensed audio.

Validation: compare silhouette, proportions, asymmetry, materials, articulation and visible details to documented references. Verify sprite/model consistency, rig attachment, animation transitions and LODs. Never overwrite existing assets without comparison. Separate verified visual reconstruction from interpretation and original content.
