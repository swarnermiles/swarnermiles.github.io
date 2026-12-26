---
title: "TTT6: A Physical 6×6×6 Strategy Display"
slug: "ttt6"
permalink: "/projects/ttt6/"
gallery_order: 11
summary: "A MATLAB tic-tac-toe assignment grew into a 216-cell, LED-lit physical model for visualizing a 6×6×6 strategy."
thumbnail: "/photos/projects/ttt6/display-render.webp"
image: "/photos/projects/ttt6/display-render.webp"
images:
  - "/photos/projects/ttt6/printed-modules.webp"
  - "/photos/projects/ttt6/printed-connector.webp"
  - "/photos/projects/ttt6/led-alpha-test.webp"
tags:
  - "MATLAB"
  - "3D printing"
  - "hardware integration"
  - "LEDs"
  - "mechanical design"
---
This MATLAB class project began with a 3×3 tic-tac-toe GUI assignment. My partner, Dante Martin, developed a strategy algorithm and mathematical proof for 6×6×6 tic-tac-toe. I wanted to connect that software work to a physical system, so I designed a way to visualize the board as a 3D array of light-up cells.

The planned display has 216 printed cubes arranged as a 6×6×6 lattice, with individually addressable LEDs used to show the game state. The translucent printed modules diffuse the light, while printed connectors make the structure modular. At the time of these photos, printing was still in progress; the full assembly has not yet reached beta testing.

## Hardware concept

| Subsystem | Documented project detail |
| --- | --- |
| Display structure | 216 printed cube positions in a 6×6×6 grid |
| Lighting | Individually addressable LEDs; exact model and final quantity need confirmation from the BOM |
| Alpha controller | A development board and breadboard prototype, shown with the temporary LED test |
| Interconnects | Custom printed modules and snap-fit connectors |
| Wiring and power | Prototype signal and power wiring; final supply ratings are not yet documented here |

The source BOM was not in the project folder, so I have left out unverified part numbers, voltage/current ratings, and sourcing details.

## Alpha test

For the alpha test, we temporarily mounted an addressable LED string along a cardboard strip and drove it from a breadboard prototype. That setup let us check that the strategy output could be represented as a sequence of illuminated cells before committing to the larger printed assembly. The next stage is to run the same display logic on the assembled 3D grid.

## Snap-fit connector

The connector uses a compliant tongue that deflects over a lead-in and catches behind a retaining shoulder. A first-pass sizing model treats the flexure as a rectangular cantilever with width `b`, thickness `t`, free length `L`, elastic modulus `E`, and required tip deflection `δ`.

For a small elastic deflection under a tip load:

- Second moment of area: `I = b t³ / 12`
- Tip force: `F = 3 E I δ / L³ = E b t³ δ / (4 L³)`
- Root bending stress: `σ = 6 F L / (b t²) = 3 E t δ / (2 L²)`

These relations show the design tradeoff: a longer or thinner tongue needs less insertion force, while thickness raises stiffness quickly. They are a first-pass guide, not a strength result for the printed part.

![Concept cross section of a flexible snap-fit tongue, lead-in ramp, and retaining shoulder. Dimensions are symbolic and the drawing is not to scale.](/photos/projects/ttt6/snapfit-section.svg)

The section is schematic rather than a dimensioned view of the CAD. Final fit and retention depend on the print material, layer orientation, clearances, and repeated-cycle behavior. Those details still need to be checked against the CAD and physical prototype.

## Status

The cardboard-and-LED alpha demonstration is complete. Printing is still in progress, and full-grid integration and beta testing remain future work.

The strategy and proof were developed by [Dante Martin](https://dante-martin.com/).
