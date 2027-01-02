---
title: "Landscape iPhone Charging Stand"
slug: "landscape-charger"
permalink: /projects/landscape-charger/
gallery_order: 12
summary: "I used generative design in Fusion to build five interchangeable phone holders around one wireless charging puck and a common base."
thumbnail: "/photos/projects/landscape-charger/card.webp"
image: "/photos/projects/landscape-charger/iphone-17-front.webp"
images:
  - "/photos/projects/landscape-charger/iphone-13-mini-fusion.webp"
  - "/photos/projects/landscape-charger/iphone-13-mini-front.webp"
  - "/photos/projects/landscape-charger/iphone-14-fusion.webp"
  - "/photos/projects/landscape-charger/iphone-14-front.webp"
  - "/photos/projects/landscape-charger/iphone-15-fusion.webp"
  - "/photos/projects/landscape-charger/iphone-15-front.webp"
  - "/photos/projects/landscape-charger/iphone-16-fusion.webp"
  - "/photos/projects/landscape-charger/iphone-16-front.webp"
  - "/photos/projects/landscape-charger/iphone-17-fusion.webp"
  - "/photos/projects/landscape-charger/iphone-17-rear.webp"
tags:
  - Fusion 360
  - generative design
  - 3D printing
---
I made my first stand for an iPhone 13 mini. The charging puck pressed into the holder and worked well, but the stand felt top-heavy when I took the phone off. When I revisited it for the iPhone 14 through 17, I wanted to keep that press fit and put more weight down at the desk.

## Designing around the puck

Scaling up the whole stand would have enlarged the hole for the charger. I kept the pocket 6 mm deep and used the product centers in Apple’s dimensional drawings to position each bare phone relative to the puck. In landscape, the distance from the side of the phone to that center changes from 32.11 mm on the [13 mini](https://developer.apple.com/download/files/accessories/dimensional-drawings/iphone-13-mini.pdf#page=3) to 35.72 mm on the [17](https://developer.apple.com/download/files/accessories/dimensional-drawings/iphone-17.pdf#page=5).

I ran a separate additive study in Fusion for each phone. I wanted the ribs to branch around the charger and leave enough room to get the print supports out. The images below pair each Fusion outcome with a render of the revised part, starting with the 13 mini and ending with the 17. The lead render shows the front of the 17. The last view shows how the ribs meet the three feet.

## Getting the feet to fit

On the 17, the generated shape extended 7.2 mm below the top of the base. I trimmed the feet back to the mounting surface and rebuilt the three dovetail sockets. I left 0.225 mm of horizontal clearance on each side of the rails. All 15 sockets cleared their rails in a digital slide check.

I added eight pockets underneath the base for 20 mm diameter discs, each 5 mm thick. At a density of 7.5 g/cm³, a full set would add about 94 g right at the bottom.

I sliced all five revised holders upright in PrusaSlicer at a 0.20 mm layer height. I still need to print the fit samples, check charging with each phone and see whether the weighted base stays put when I lift the phone off.
