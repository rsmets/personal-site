---
title: Infinity Collar
startDate: 2021-09-01T00:00:00Z
img: /assets/infinity-collar/collar.webp
img_alt: CAD rendering of the open collar with the mainboard in its housing and a flexible LED board following the curve of the band
description: |
  I wanted to make a few infinity mirror collars for friends. Five years and three generations of custom PCBs later, I’m finally getting around to designing the housing.
tags:
  - LED Art
  - KiCad
  - SolidCraft
  - 3D Printing
---

_The current design with the mirrors, battery, and lid removed so you can see the electronics._

## Inception

In September 2021, I came across Adafruit’s Infinity Mirror Collar tutorial and had to make one. Put a strip of LEDs between two mirrors, one of which you can see through, and each reflection adds another row of lights. You end up with what looks like an infinite tunnel of LEDs disappearing into your neck.

I particularly liked Adafruit’s choice of microcontroller for a wearable. The Nordic nRF52840 on their ItsyBitsy Express drew very little power and had Bluetooth Low Energy built in. Between Adafruit’s CircuitPython libraries and their Bluefruit Connect app, I could change the color and animation from my phone without having to write a mobile app.

Looking back at my first few commits, I was apparently very concerned with how bright the damn thing was. I dropped the brightness from 50% to 10%, mapped the up and down arrows on the Bluefruit control pad to adjust it, and a few months later dropped it to 5%.

## V1 · One flexible PCB

After I’d worn the collar a few times, some of my hand-soldered connections started failing. I’m perfectly happy breaking out the soldering iron to fix my own collar. I’d like to be able to give these to friends without having to do the same for theirs.

Seemed like the perfect excuse to have my first custom PCB made.

In 2023, I enlisted an Upwork contractor to help with the board design. To keep using my modified firmware, we chose a Raytac module with the same nRF52840. We put the microcontroller, charging circuitry, and two rows of 15 side-firing LEDs on a single flexible PCB.

![KiCad rendering of v1.1 with the LEDs, microcontroller, and charging circuitry on one flexible PCB](/assets/infinity_collar_kicad.png)

_The v1.1 design from 2024. I was pretty excited about doing away with all of my hand soldering._

### Flashing the nRF52840

I was used to installing CircuitPython by dragging a file onto a USB drive. I hadn’t given much thought to what made the ItsyBitsy show up as a USB drive in the first place.

Figuring out how to flash Adafruit’s bootloader onto each board was a fun scavenger hunt through some pretty sparse documentation. I ended up using an ST-Link over SWD, OpenOCD, and `arm-none-eabi-gdb` to load the hex file. For chips with access port protection enabled, I also needed a J-Link.

Once `ITSY840BOOT` showed up, I could copy over the CircuitPython UF2. Then I had my familiar `CIRCUITPY` drive and could go back to editing `code.py`.

## V2 · Two boards

I had a whopping 40% success rate with the all-flex prototypes. In hindsight, the only part of the circuit I really needed to bend was the section with the LEDs.

In 2025, we moved the microcontroller and power circuitry onto a separate 1 mm rigid PCB. If the LEDs didn’t light up, I could now unplug the strip and try it with a controller I knew worked. I’m happy to report that I flashed all 5 of the v2.0 prototypes and **all 5 worked!**

![A working Nordic prototype held open to show the rigid controller next to the red and yellow reflections in the collar](/assets/infinity-collar/prototype.webp)

Four years into this project, I was still fiddling with the brightness and hand programmed animations. What looked great for a single comet making its way around the collar was a bit much when all 30 LEDs pulsed in unison. I ended up dividing the RGB values by 3 for the chase and by 30 for the pulse. I could finally put both animations back in the rotation.

## V3 · Why I switched to the ESP32-C3

Controlling one collar from my phone was trivial. Now I wanted to hand a few out to friends and change the animation on all of them at once. Preferably somewhere with absolutely no Wi-Fi.

In 2026, we switched to an ESP32-C3 so I could run WLED. I got a whole slew of animations, a web UI, and the ability to sync effects across devices out of the box. The ESP32 can also act as a Wi-Fi access point. I’ve set up profiles for 5 collars so that when we’re away from home, one can host the network and the other 4 can join it.

**We also added a microphone!** I’d love to be able to switch from a rainbow chase to one of WLED’s audio-reactive animations and have all 5 collars pulsing in sync to the music.

![KiCad render of the v3.7.0 mainboard with the ESP32-C3, I2S microphone, USB-C port, and two flex connectors](/assets/infinity-collar/mainboard.webp)

_The v3.7.0 mainboard in KiCad. The little rectangle just below and to the left of the RST button is an ICS-43434 digital microphone._

### Flashing the ESP32-C3

Plugged in the first board, got a green light, and my Mac had absolutely no idea I’d plugged anything in. _This was starting to feel familiar._

The green LED just meant I had power over USB-C. I connected a CP2102 USB-to-serial adapter to 3 of the 5 empty holes along the bottom of the board. To put the ESP32 into download mode, I had to hold down BOOT and tap RESET. Neither button was labeled on the first boards, and the LEDs gave me no indication I’d succeeded.

I wrote a little Python script to wait for the chip to respond and flash the bootloader, partition table, and WLED application with `esptool`. I still have to do the button dance on each new board.

Then there was the issue of getting WLED to hear anything. The mic was sending audio on the right I²S channel. WLED was listening on the left. The fix was to bridge a jumper on the back of each board with a soldering iron.

_So much for doing away with the hand soldering._ As of v3.5.1 we’ve made that connection in copper.

### Running on battery power

The voltage regulator on the first ESP32 board needed a minimum of 4.5 V. My LiPo battery, fully charged, put out 4.2 V.

In v3.1 I replaced the regulator with a buck-boost converter that could step the voltage up or down to supply the ESP32 with 3.3 V. The LEDs had their own issue. With only USB plugged in, they were drawing power through the battery charger and flickering as the animation changed. In v3.2 I gave them a direct path to USB power.

With v3.3 I gave myself the option of using two separate 15-LED strips or a single flexible PCB like the one below. The two tabs on the right plug into the white connectors on the left of the mainboard.

![The Solid30 flexible PCB laid flat with two rows of 15 LEDs and two tabs at the right end](/assets/infinity-collar/solid30.webp)

### How long does the battery last?

I wish I could tell you. Battery issues with the v3.3 mainboard kept me from doing a runtime test. I’ve since fixed those in KiCad with my local AI harness. _Semantic ECAD!_

In the process I swapped out the charging IC and briefly introduced a three-wire adapter with a temperature sensor in v3.4. By v3.5 I was back to plugging the battery directly into the board, at the expense of temperature sensing. I still need to verify the changes on the next batch of boards.

I’d like to get 8 hours out of a charge. The 500 mAh battery I’ve modeled in the housing gives me an average of 62.5 mA to work with, assuming I can use every last bit of its capacity. That has to cover the ESP32 running a Wi-Fi access point, the mic, and all 30 LEDs.

The catch is that the LEDs run directly off the battery. As the voltage drops, I could have a perfectly happy ESP32 serving up a web page for a collar that’s already flickering.

## December 2026 · The housing

In November, I was getting quotes to have someone design the housing. Between my newfound [vibe CAD skills](/blog/the-industrial-revolution-at-home) and a very capable 3D printer, I’ve gone through 22 iterations of the design myself in all of two weeks!

![Exploded CAD view of configuration 20 showing the band, sliding carrier, mainboard, battery tray, gasket, and lid](/assets/infinity-collar/exploded.webp)

_Configuration 20 in SolidCraft. The battery sits between the tray and the lid._

I used one nozzle on my Bambu Lab X2D to print a short section of the flexible TPU band and the other to print a rigid PETG rail right onto it. The test slider fit beautifully! I can also use that second nozzle to print removable PLA supports under tiny overhangs in the TPU.

I’m particularly enjoying being able to fuss over the little details that make wearables wearable. The 0.8 mm radius I added to the edges of the housing is barely noticeable in CAD. I have a feeling my neck will appreciate it.

## What’s next?

Once the next batch of boards arrives, I’m looking forward to getting all 5 collars pulsing in sync to one of my longer recordings on [Found Audio](/work/found-audio). I’m curious how far into the recording I’ll get on battery power before the first one goes dark.

The feedback loop on custom PCBs is still painfully slow. I can move the WLED button a few millimeters in KiCad and print a new lid to match it that evening. Then I get to wait for someone to manufacture, assemble, and ship me the board.

Turns out Voltera has already [printed a working LED circuit on flexible plastic](https://www.voltera.io/use-cases/white-papers/printing-flexible-pcb-silver-ink-pet). I’d love to try that with a short section of the collar. The little mainboard pictured above has 4 layers of copper and 129 vias, so I’ll be sending that one out for a while yet.

I can’t wait to print my own electronics at home and find out I put the button in the wrong place _that same evening_.
