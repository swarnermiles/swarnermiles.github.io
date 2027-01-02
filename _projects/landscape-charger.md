---
title: "Landscape Wireless Charging Stand"
slug: "landscape-charger"
permalink: /projects/landscape-charger/
published_at: "2027-01-02T04:13:57Z"
gallery_order: 12
summary: "I designed and tested a stand for my iPhone 13 mini, then built an AI workflow to adapt it for friends."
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
**Personal project · Not for sale**

I learned generative design on my own by working through a six-hour Autodesk Education course on [generative design in Fusion](https://www.autodesk.com/learn/ondemand/course/generative-design). I put what I learned to use by designing, printing and testing a stand for my iPhone 13 mini. The wireless charging puck pressed into place and stayed put. The stand itself felt a little top-heavy.

## Adapting the stand for friends

After testing the original, I developed an AI-assisted workflow with OpenAI Codex (6.3 Astra) to make versions for friends with an iPhone 14, 15, 16 or 17. I wanted to keep the press fit, give the stand a heavier base and see how the shape of the ribs would change from phone to phone.

I used Codex to automate the repetitive work of setting up separate studies in Fusion, exporting the selected outcomes and checking the revised meshes for interference. Fusion generated the shapes. I also ran the original mini design through the workflow so I could compare all five on the same base.

## Designing around the puck

Scaling up the whole stand would have enlarged the hole for the charger. I kept the pocket 6 mm deep and used the product centers in Apple’s dimensional drawings to position each bare phone relative to the puck. In landscape, the distance from the side of the phone to that center changes from 32.11 mm on the [13 mini](https://developer.apple.com/download/files/accessories/dimensional-drawings/iphone-13-mini.pdf#page=3) to 35.72 mm on the [17](https://developer.apple.com/download/files/accessories/dimensional-drawings/iphone-17.pdf#page=5).

When choosing among the additive outcomes, I wanted the ribs to branch around the charger and leave enough room to get the print supports out. The images below pair each Fusion outcome with a render of the revised part, starting with the 13 mini and ending with the 17. The lead render shows the front of the 17. The last view shows how the ribs meet the three feet.

## Getting the feet to fit

On the 17, the generated shape extended 7.2 mm below the top of the base. I trimmed the feet back to the mounting surface and rebuilt the three dovetail sockets. I left 0.225 mm of horizontal clearance on each side of the rails. All 15 sockets cleared their rails in a digital slide check.

I added eight pockets underneath the base for 20 mm diameter discs, each 5 mm thick. At a density of 7.5 g/cm³, a full set would add about 94 g right at the bottom.

I sliced all five revised holders upright in PrusaSlicer at a 0.20 mm layer height. I still need to print the fit samples, check charging with each phone and see whether the weighted base stays put when I lift the phone off.

## Credits

I used OpenAI Codex to create this project page and to help create the separate generative design studies for the iPhone 14, 15, 16, and 17; the iPhone 13 mini design was my original. The study screenshots are from Autodesk Fusion. The assembly renders show my revised designs. I used Apple’s dimensional drawings as references for phone geometry and alignment.

Apple and iPhone are trademarks of Apple Inc., registered in the U.S. and other countries. This independent project is not affiliated with, sponsored by or endorsed by Apple Inc.
