---
title: "Senior Project: DIY Suspension Dyno"
slug: "suspension-dyno"
permalink: "/projects/suspension-dyno/"
published_at: "2025-05-29T20:21:07Z"
gallery_order: 1
summary: "Scotch Yoke-based suspension dyno for testing bike shocks."
thumbnail: "/photos/projects/suspension-dyno/dyno (1).webp"
image: "/photos/projects/suspension-dyno/dyno (2).webp"
images:
  - "/photos/projects/suspension-dyno/dyno (1).webp"
  - "/photos/projects/suspension-dyno/dyno (2).webp"
  - "/photos/projects/suspension-dyno/dyno (3).webp"
  - "/photos/projects/suspension-dyno/dyno (4).webp"
  - "/photos/projects/suspension-dyno/dyno (5).webp"
  - "/photos/projects/suspension-dyno/dyno (6).webp"
  - "/photos/projects/suspension-dyno/dyno (7).webp"
  - "/photos/projects/suspension-dyno/dyno (8).webp"
  - "/photos/projects/suspension-dyno/dyno (9).webp"
  - "/photos/projects/suspension-dyno/dyno (10).webp"
  - "/photos/projects/suspension-dyno/dyno (11).webp"
  - "/photos/projects/suspension-dyno/dyno (12).webp"
  - "/photos/projects/suspension-dyno/dyno (13).webp"
  - "/photos/projects/suspension-dyno/dyno (14).webp"
  - "/photos/projects/suspension-dyno/dyno (15).webp"
  - "/photos/projects/suspension-dyno/dyno (16).webp"
tags:
  - "PLTW 12th Grade"
  - "manual machining"
  - "CAD"
  - "design-for-manufacture"
  - "engineering"
hours: 385
featured: true
sketchfab: "https://sketchfab.com/models/8d40fb92a14f424d8be915e20b06d6a1/embed"
slides: "https://docs.google.com/presentation/d/e/2PACX-1vQ9SRfBojtU8fqBl0LEyJzAGYX286bkuJs_TSeZY1ImzlNzb9icu2aacWF-cohW7S3cDM6HZF6B0WGj/pubembed?start=false&loop=false&delayms=3000"
---
I designed, prototyped, and manufactured my own suspension dynamometer from scratch to analyze mountain bike rear shocks' compression and rebound characteristics.

Abstract: The test rig uses an S-type load cell to measure force and a magnetic rotary encoder to measure displacement, synchronized via serial output on an Arduino. A Scotch yoke drive system ensures smooth cyclic motion. Python is used to parse the incoming serial data in real time, generating live force vs. velocity and force vs. displacement plots. The system allows tuners and riders to visualize damping curves and optimize setup. All components were prototyped, manually machined, and integrated over several months as a senior capstone project. Future plans include motorized automation, battery integration, and open-sourcing the final design for DIY enthusiasts.

This project was my introduction to the concept of design-for-manufacture. Throughout many component iterations, I learned how to conserve material, manufacturing time, and complexity.

I sunk an entire school year into this project, and I’ll be updating the project page soon with the next version and later, a library of test data. I would like for other suspension hobbyists and technicians to eventually have access to a full DIY kit, or a guide.

The current design suffers from a few key issues - friction, calibration, and electronic noise in the sensors. I am aiming to fix the mechanical issues first by finishing machining the aluminum yoke, which will significantly increase the rigidity.
