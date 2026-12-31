---
title: The Industrial Revolution at Home
publishDate: 2026-12-30
img:
img_alt:
category: technology
description: |
  I was going to hire a product designer to help me with my LED infinity collar. I now have 22 variations of the housing in SolidCraft and a second 3D printer on the way.
tags:
  - 3D Printing
  - Semantic CAD
  - ECAD
  - Hardware
---

I find it pretty amusing that in the time it’s taken me to get around to designing a housing for my [LED infinity collar](/work/infinity-collar), I’ve had three generations of custom PCBs manufactured for it.

I got my first Arduino Uno in 2011 and have been finding excuses to make LEDs blink ever since. I thoroughly enjoy writing firmware, breaking out my multimeter and soldering iron, and occasionally having to brush up on my electrical engineering. CAD, however, has been a pain in the ass. I hired a contractor to help with the first iteration of the Collar's custom PCB and, until recently, planned to do the same for the housing.

Well, I put 92 hours on my Bambu Lab X2D in the first week of owning it. **Over 85% of that time was spent printing my own designs!**

_I’ve also managed to convince my wife I need a second 3D printer. H3C en route._

## Semantic CAD

A couple of years ago, I wrote about the [AI developer tools](/blog/ai-developer-tooling) I was using to rewrite [Found Audio](/work/found-audio). Today I can use the same interface to write the firmware for my collar, modify the PCB layout in KiCad (ECAD), and redesign the housing in SolidCraft (CAD).

SolidCraft’s built-in [MCP server](/blog/mcp) gives my AI agent access to the same commands I use in the UI. I can ask it to make the mainboard housing slide onto the collar like a GoPro clip, open up the design, and adjust the clearance on the rails myself. Pretty sweet!

![Close-up of the collar housing in SolidCraft with the KiCad mainboard in its sliding carrier and the flexible LED board plugged into it](/assets/infinity-collar/detail.webp)

When I tried a larger battery in the model, it covered the push button on the mainboard. Do I move the switch on the PCB or put a little lever in the lid? I can play around with both options before sending the board off to be manufactured.

I started using semantic CAD two weeks ago. I already have 22 variations of the collar in a single SolidCraft file.

## 3D Printing

I spent a fair chunk of those 92 hours watching the printer. Very little of that was out of necessity.

I give Bambu Lab much of the credit for how reliable consumer 3D printers have gotten over the last few years. I pick my filaments in Bambu Studio, slice the model, and hit print. My [X2D](https://forum.bambulab.com/t/xcellence-made-simple-the-x2d-is-here/249117) checks the build plate, calibrates the flow of filament, and can even pause the print if its cameras catch it making spaghetti. It’s getting awfully close to printing a document on an inkjet.

### What $2,499 buys you

In 2021, the year I started on the collar, Prusa announced the [XL](https://blog.prusa3d.com/original-prusa-xl-first-look_58312/) at $2,499 for the semi-assembled version with two toolheads. Four years later, Snapmaker announced its [four-toolhead U1](https://forum.snapmaker.com/t/snapmaker-u1-kickstarter-launch-and-pricing-confirmed/39726) at $999.

This past November, Bambu Lab released the [H3C](https://blog.bambulab.com/tool-changer-game-changer-bambu-lab-presents-h3c-the-defining-new-generation-of-3d-printers/). For that same $2,499 you get **nine interchangeable print tools**. A few weeks later they released the [P3C](https://blog.bambulab.com/bambu-lab-p3c-brings-home-its-h3c-technology-at-half-the-price/), which starts at $1,149 with five tools installed. For $1,299 you get all seven. That puts multi-material printing within reach of a lot more hobbyists.

Each tool stays loaded with its own filament and can heat up while the previous one is still printing. Bambu Lab clocks the switch at 6 seconds.

### Mixing filaments

I’m particularly excited about what this means for wearables. I want the band to flex comfortably around my neck and the rails to stay rigid enough for the housing to slide on and off without binding. In one iteration, I left just 0.3 mm of clearance above the tabs that slide under those rails.

To test the GoPro clip idea, I used one nozzle on my X2D to print a short section of the band in flexible TPU and the other to print a rigid PETG rail right onto it. Bambu Studio estimated 44 minutes and all of 8 grams of filament, including the matching slider. It worked beautifully, so I incorporated it into the design.

Once the H3C gets here, I’d like to use a third tool to print removable supports under the tiny overhangs and a fourth for a softer TPU where the collar rests against my neck. _Trust me, I'll eventually figure out how to use all 9!_

I’ve spent a fair amount of time going back and forth with manufacturers and product designers getting quotes for this project. In one iteration, I rounded the edges of the strap slots (0.55 mm radius) to make it easier to thread the strap by feel. Had I needed to get another quote for that change, I can pretty much guarantee you I’d have continued fumbling around behind my neck.

_The caveman in me is perfectly content standing there watching the printer lay down plastic one line at a time. I suppose it’s the modern-day campfire for us makers._

## A market of one

I originally wrote Found Audio because I was annoyed that I couldn’t stream my own recordings at their original bitrate. I was perfectly happy being the only user. It wasn’t until I shared a few links with friends and they wanted to upload their own recordings that I even bothered building a web interface.

I’ve always afforded myself that luxury with software. If I want something badly enough to spend an evening writing it, that’s ample justification for doing so. For the first time, I feel the same way about making the physical pArts, _capitalization intended_.

This Christmas I gave [the Santa I built in 2024](/work/agentic-ai-video-chat) access to my 3D printer.

You can video chat with Santa, tell him what you’d like for Christmas, and watch as an LLM designs your gift in 3D. Want to change something? Just ask him. Once you’re happy with it, say “Santa, print this,” confirm the print, and off it goes to the X2D.

_Ask for peace on Earth and you might get a little piece of Earth._

I had a lot of fun showing this one off to the family. I wrote a separate post about [how Santa’s workshop works](/work/santa-2026).

I think we’re in the midst of another industrial revolution. I can finally iterate on a physical design the way I do with software. And thanks to advances in robotics and physical AI, a whole new wave of CAD “vibers” can print their designs at home.

I’m particularly excited about all the things people are going to make that would never make financial sense to mass-produce.

## How long before I can print the electronics at home?

I’ve only accounted for four of the nine tools on that H3C. What if I could load a fifth with conductive filament and print the traces for the LEDs right into the band?

Well, [Kupros has already embedded working circuits in 3D prints](https://www.kuprosinc.com/embedded-electronics) using metal filament. And [Voltera printed an LED circuit on flexible plastic](https://www.voltera.io/use-cases/white-papers/printing-flexible-pcb-silver-ink-pet) using silver ink.

Then there’s the [CircuitJet IV](https://www.circuitjet.com/), which Electroninks plans to start shipping in 2027. It’s designed to take the same board layout and component placement files I send off to the manufacturer and do the whole job on a workbench, right down to soldering the components in place.

It's a bright future for those who can't help themselves from making! _Pun intended, again._
