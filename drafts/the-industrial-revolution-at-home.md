# The Industrial Revolution at Home

I logged 92 hours on my Bambu Lab X2D in the first week. I already have an H3C on the way.

Yes, I convinced my wife I needed two 3D printers. And the top of the line at that.

I knew I’d love it. I had no idea how obsessed I’d get. But the number that still blows my mind is how I spent those 92 hours. **Over 85% of my print time went to my own custom designs.**

Until recently, I was planning to hire somebody to design the very thing I’m now printing at home.

## Fourteen years of LEDs and one hell of a CAD hurdle

I write software for a living and for fun. I’ve always got a few projects in flight because it’s so easy for me to go from “I wonder if this would work” to trying it out.

For the last 14 years, I’ve also been building LED projects with microcontrollers. Every so often I get the itch to pull out my multimeter and soldering iron, brush up on my electrical engineering, and write some firmware. There’s a particular satisfaction in handing somebody a thing I made and watching their face when it lights up. I’ve never quite gotten that from software.

The part I always got hung up on was CAD.

I’ve spent over three years iterating on a custom printed circuit board for my LED infinity mirror collar. I hired a contractor to build the PCB prototype because, well, electronic CAD is hard too. Next on my list was hiring a product designer to figure out how to wrap the whole thing around my neck.

Now I’m designing the housing myself with the same laptop, editor, AI agent, and Git workflow I use to write software. And I AM HOOKED.

## Twelve minutes in my Git history

At 10:05 one evening in December, I committed a new design for the housing of my LED infinity mirror collar. I’d replaced a rigid frame with a slim, rounded shell and a separate flexible buckle.

At 10:17, I committed another change.

> Let the top lid slide on after the board and battery are in.

I love that commit message. You can spend a lot of time getting everything to fit inside a box and still have no idea how the hell you’re going to get it in there.

Those 12 minutes were between CAD revisions. I still had to print the thing and see if it worked. But the fact that I can now do both parts of that process at home has fundamentally changed how I build hardware.

I think we’re living through an industrial revolution, and the two technologies responsible for it have finally met in the middle. Consumer 3D printers have gotten remarkably good. And thanks to LLMs, I can describe how I want something to work and have an agent make the corresponding changes to an editable CAD model.

As a software engineer who’s spent years tinkering with hardware, I’m probably more excited about that second development.

## I just wanted to make a cool collar

I originally followed [Adafruit’s Infinity Mirror Collar guide](https://learn.adafruit.com/infinity-mirror-collar). Put a strip of LEDs between two reflective surfaces, one of which you can see through, and you get what looks like a tunnel of lights disappearing into your neck.

Over the years, [the project](https://github.com/rsmets/LED-Infinity-Collar) has grown to include a flexible LED board, a mainboard, a battery, firmware, and a housing that has to bend comfortably around a human neck while keeping the reflective films spaced correctly.

That last bit is a pain in the ass. The housing is part of the optical system. Change how it bends and you can change what the person looking at the LEDs sees.

It’s also a great example of why owning a 3D printer only solved half my problem. I could download and print a thousand other people’s designs. Good luck finding one that fits my particular circuit board, battery, mirror assembly, and neck.

## What I mean by semantic CAD

Here’s the kind of instruction I want to give a design tool.

> Keep the board and battery where they are. Leave the top open so I can install them after the buckle is attached. Add rails so the lid slides in from the buckle end and stops before it hits the flexible board.

I’ve specified what needs to stay put, what needs to move, and in what order I want to assemble the thing. I’ve left out a whole bunch of information about how to draw it.

That’s what I mean by *semantic CAD*. I can express the intent of a change in terms of the actual parts and their relationships. An LLM can then use CAD tools to implement it. I can inspect the geometry, change a dimension, or decide the whole idea was stupid and revert the commit.

[SolidCraft](https://docs.solidcraft.io/introduction.html) is a particularly interesting take on this. It’s an open source parametric CAD application written in Rust with a built-in Model Context Protocol (MCP) server. The graphical interface, scripts, and AI agents all use the same underlying commands.

That’s a big architectural decision. If an agent adds a feature to my model, I want to be able to open the application and edit that feature myself. And when I ask it to make the lid a little thicker, I’d really like to keep the rest of my collar.

## The electronics are in on it, too

I’ve been using the same approach on the electronics side, or ECAD, with [KiCad](https://www.kicad.org/). This is where the impact on the entire project lifecycle starts to get interesting.

Take the ends of the flexible LED board. The exposed copper fingers slide directly into a connector on the mainboard. They’re part of the board itself. There’s nothing for an assembly house to solder onto those ends.

One of the revisions involved getting that distinction right in the manufacturing files. Keep the fingers on the board. Leave them out of the bill of materials and the file that tells the assembly machine where to place components.

That’s a pretty straightforward instruction when you know how the collar goes together. It also happens to span several files that all need to agree with one another.

I still review those outputs and send the boards out for fabrication. In the meantime, I can use the board geometry to work on the enclosure. I can even model a few candidate batteries side by side and see what each would do to the size of the buckle before ordering one.

I used to think of upgrading the electronics and redesigning the housing as two separate projects. Increasingly, they feel like two parts of the same change.

## What $650 buys you

The base [Bambu Lab X2D](https://www.3dpexperts.com/shop/bambu-lab-x2d) lists for $649 and has two nozzles.

One of the best uses for that second nozzle is printing the interface between a part and its temporary supports in a different material so the supports come away more easily. If you’ve ever spent 20 minutes digging plastic out of a little channel you very deliberately designed to be empty, you’ll appreciate why I care about this.

For the collar, though, the killer feature of having a printer at home is that I can print *less*.

If I’m unsure about the clearance on those rails, I can print an inch of the housing and a matching piece of lid. Slide them together. Too tight? Change the clearance and print another inch.

I’ve spent time going back and forth with manufacturers about quotes, materials, and whether the entire collar would fit in a particular machine. All perfectly reasonable conversations to have when I’m ready to make the whole thing.

I’d prefer to answer the question “Does this slide?” at home.

Of course, that assumes I can walk away from the printer long enough to do anything else. The caveman in me is perfectly happy to stand there and watch it lay down plastic, one line at a time.

## A market of one

The first Industrial Revolution made it economical to manufacture enormous quantities of the same thing. What excites me about this one is how little demand you need to justify making something at all.

Take the lid on my collar. I was prepared to pay somebody to design the housing. How many times would I have gone back to that person to ask for a slightly different lid? At some point I’d have decided the one I had was good enough.

That’s what I love about writing software. I’ll try a change just because I’m curious. If it sucks, I’ll revert it. If I like it, I’ll probably think of three more things I want to try.

For the first time in 14 years of building LED projects, that’s how I feel about making the physical parts, too.

Which, come to think of it, is how you end up with 92 hours on a printer in a week.

And a second printer on the way.
