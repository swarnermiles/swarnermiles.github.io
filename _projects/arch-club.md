---
title: "ARCH Club Design Village Fabrication"
slug: "arch-club"
permalink: "/projects/arch-club/"
published_at: "2026-12-26T01:23:04Z"
gallery_order: 9
summary: "Production planning, CNC plywood fabrication, and design-for-manufacturing support for SRJC’s Cal Poly Design Village entry."
thumbnail: "/photos/projects/arch-club/cnc-router.webp"
image: "/photos/projects/arch-club/cnc-router.webp"
images:
  - "/photos/projects/arch-club/cnc-router.webp"
  - "/photos/projects/arch-club/plywood-sheet.webp"
cam_images:
  - "/photos/projects/arch-club/aizo-cam-root.jpg"
  - "/photos/projects/arch-club/aizo-cam-contour.jpg"
  - "/photos/projects/arch-club/aizo-cam-simulation.jpg"
tags:
  - "CNC routing"
  - "Fusion 360 Manufacture"
  - "design for manufacturing"
  - "production planning"
---
As a MAKE Space employee at SRJC’s Larry Simons FAIA Innovation Center, I partnered with architecture students to fabricate their entry for Cal Poly’s Design Village competition. I planned the production workflow, built a reusable CAM setup in Fusion 360 Manufacture, and advised the team on design for manufacturing.

I programmed and cut all of the plywood panels on a Laguna SmartShop II and fabricated most of the remaining parts. Bernard Meisinger made several additional parts, advised the team on hardware, and helped with assembly. The project gave me hands-on experience planning a production run for a client and communicating manufacturing considerations during design.

SRJC’s Architecture Club received the **Best Construction Award** in the Visiting Competitor division at the 2026 Cal Poly Design Village competition. [Read SRJC’s announcement](https://news.santarosa.edu/architecture-club-win-top-honor) or [view the club’s finished-build photos on Instagram](https://www.instagram.com/p/DYXbKG_AccC/?img_index=5).

## Aizo 4 base: CAM and SYNTEC code preparation

I built and prepared the CNC toolpaths for the Aizo 4 base in Fusion 360 Manufacture. The CAM document is **Aizo 4 Base CNC Cut**, in the **Baja Manufacturing** Fusion project. The posted ARCH programs preserve the CAM operation names and tool metadata, then add the machine-specific setup and safe-position details needed for the SYNTEC controller.

```text
Fusion 360 Manufacture
└── Baja Manufacturing
    └── Aizo 4 Base CNC Cut
```

The operation comments in the posted files show a contour pass followed by spot-drilling and drilling passes. The program headers identify three tools.

| Tool | Tool in posted program | CAM operation group |
| --- | --- | --- |
| T1 | 12.7 mm flat end mill | 2D Contour1 |
| T2 | 10 mm, 90° spot drill | Spotdrill |
| T3 | 9.525 mm flat end mill | Drill |

### SYNTEC header and tool changes

The `11ARCH.PRG` / `11ARCH.txt` pair makes the controller edits visible. The SYNTEC-ready version raises the initial and tool-change clearance from Z0 to Z50 and adds explicit tool-length compensation before each tool’s moves. For example:

```gcode
N10 G17 G40 G90
N20 G71
N30 D0
N40 G00 Z50.
...
N90 T1 M06
N91 G43 H1 Z50.
```

The same pattern uses `G43 H2` and `G43 H3` for tools 2 and 3. The posted program then selects work offset `G54` and starts the spindle for the contour operation.

### End code

The program ends by clearing the cutter, retracting to the Z50 safe position, returning X and Y to machine zero with `G53`, and stopping with `M30`:

```gcode
N11240 D0
N11250 G00 Z50.
N11260 G53
N11270 G00 X0.
N11280 G53
N11290 G00 Y0.
N11300 M30
```

Across the pair, the version with Z0 at the corresponding initial and final moves has no explicit `G43 H` blocks. The other version shows the raised clearance and tool-offset edits for the SYNTEC setup. The ARCH folder also contains the `17ARCH` and `18ARCH` program variants.
