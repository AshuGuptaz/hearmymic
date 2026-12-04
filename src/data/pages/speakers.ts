import type { PageData } from '../types';

/ Speaker and headphone test pages. They share one tool (SpeakerTool.astro). */
export const speakers: PageData[] = [
  {
    slug: "speaker-test",
    group: "speaker",
    tool: "speaker",
    nav: "Speaker test",
    blurb: "Play test sounds through your left and right speakers.",
    title: "Speaker Test: Check Left, Right and Stereo Sound Online",
    description:
      "Free online speaker test. Play test audio through your left, right or both speakers, run a stereo sweep and find dead, quiet or swapped channels. No download.",
    h1: "Speaker test",
    lede: "Check that both speakers work and that left and right are the right way round. It’s free and runs in your browser.",
    introTitle: "A quick way to check your speakers",
    intro: [
      "This speaker test plays sounds made right in your browser, so you can check laptop speakers, desktop speakers, a monitor, a soundbar, a TV or headphones in a few seconds. Press Left, then Right, and listen for the sound to come from the side you pressed.",
      "If a side is silent, quiet or crackly, you’ve found the fault before a meeting, a movie or a game does. Nothing is downloaded and nothing is recorded.",
    ],
    stepsTitle: "How to test your speakers",
    steps: [
      {
        title: "Turn your volume down, then up a little",
        body: "Set the volume on this page and on your device to a low level. Test sounds can be sharper than music, so build up slowly.",
      },
      {
        title: "Press Left and listen",
        body: "The sound should come only from your left speaker, or the left ear of your headphones. If you hear it from the right, or from both, left and right are swapped or your audio is set to mono.",
      },
      {
        title: "Press Right",
        body: "Now it should come only from the right. Then press Both to hear the two together. They should sound equally loud and centred.",
      },
      {
        title: "Try the sweeps",
        body: "The left to right sweep moves the sound across the room so you can spot a dead zone or a channel that cuts out. The pitch sweep rises from low to high and shows buzzing, rattling or missing bass and treble.",
      },
      {
        title: "Fix anything that sounds wrong",
        body: "Check the cable, the output device in your system settings and the balance setting. The questions below cover the common causes.",
      },
    ],
    guide: [
      {
        heading: "What each part of the test tells you",
        body: [
          "- Left and Right: play a steady sound through one channel only. This is the quickest way to find a dead speaker or swapped channels.",
          "- Both: plays the same sound through both channels. It should sound centred, as if it comes from between the speakers.",
          "- Left to right sweep: moves the sound smoothly from one side to the other and back. A good stereo setup gives a clear path with no jump or dropout in the middle.",
          "- Low to high pitch sweep: runs from about 50 Hz to 16 kHz. Listen for rattling at the low end, distortion in the middle and where the sound fades out at the top.",
          "- Tone and Noise: a tone is a pure steady note, and noise is a soft “shhh”. Noise is often easier to place in a room, and a tone is better for finding rattles.",
        ],
      },
      {
        heading: "Stereo, mono and what you should hear",
        body: [
          "Stereo audio has two channels, left and right. A stereo speaker test sends sound to each one separately so you can confirm they’re wired and set up correctly. If the left and right tests sound the same, your output may be set to mono, which some accessibility settings and some Bluetooth modes switch on.",
          "Laptop and phone speakers can be very close together, so the left and right tests may sound similar from a normal distance. Use headphones for a clearer check.",
        ],
      },
      {
        heading: "If you hear nothing",
        body: [
          "- Check the volume: raise the slider on this page, your device volume and any volume on the speakers themselves.",
          "- Check the output device: in your system sound settings, make sure the speakers or headphones you want are selected, not a monitor, a Bluetooth device you’ve left connected or a virtual device.",
          "- Check the connection: reseat the cable or plug, or reconnect Bluetooth.",
          "- Check the tab: browsers can mute a single tab. Look for a muted icon on the tab and unmute it.",
          "- Try another app: if music or a video also has no sound, the problem is the device or its settings, not this page.",
        ],
      },
      {
        heading: "Test your mic and speakers together",
        body: [
          "A call needs both halves of your setup: speakers so you can hear, and a microphone so you can be heard. Run the speaker test here first. Then open the [mic test](/) to watch your voice on a live meter and record a short clip.",
          "To check both at once, the [hear yourself mic test](/hear-yourself-mic-test) plays your microphone through your speakers or headphones as you talk. If you can hear yourself, both are working.",
        ],
      },
      {
        heading: "When to run a speaker test",
        body: [
          "- New speakers, a soundbar or headphones: confirm both sides work and left and right are the right way round before you settle in.",
          "- Before a meeting or a stream: make sure sound comes out of the device you expect, not a monitor or a headset in a drawer.",
          "- After an update or a new cable: system updates and docks often change the default output device.",
          "- When something sounds off: a rattle, a buzz or thin sound is easier to pin down with a steady tone than with music.",
        ],
      },
    ],
    faqs: [
      {
        q: "How do I test my left and right speakers?",
        a: "Press Left on this page and listen: the sound should come only from your left speaker or headphone ear. Then press Right. If the two are swapped, check your speaker wiring or your balance setting. There’s also a dedicated [left right speaker test](/left-right-speaker-test) page.",
      },
      {
        q: "How do I run a stereo speaker test?",
        a: "Press Left, then Right, then Both, and finish with the left to right sweep. In a working stereo setup each side plays alone when asked, Both sounds centred, and the sweep glides across with no gap or jump in the middle.",
      },
      {
        q: "What audio should I use to test speakers?",
        a: "A steady tone is best for finding rattles and buzzing, and the pitch slider lets you move it from 100 Hz to 8,000 Hz. Switch to Noise for a soft hiss that is easier to place in a room and gentler on the ears.",
      },
      {
        q: "Why does only one speaker work?",
        a: "The usual causes are a loose or damaged cable, a balance slider pushed to one side in your system sound settings, a mono audio setting, or a failed speaker. Try another cable or another device to find which part is at fault.",
      },
      {
        q: "Is the speaker test safe for my speakers?",
        a: "The sounds are quiet at the starting volume, they fade in and out, and they stop on their own after a few seconds. As with any sound, start low. Don’t play high pitches at a loud volume through small speakers or headphones.",
      },
      {
        q: "Can I use this to test headphones?",
        a: "Yes. Left and Right tell you whether each ear cup works, and the pitch sweep shows buzzing or missing sound. Wear the headphones, keep the volume low and listen to each side.",
      },
      {
        q: "Does this work on my phone?",
        a: "Yes, in current Chrome, Safari, Edge and Firefox. On an iPhone, check that the silent switch isn’t on and the volume is up. There’s a separate [iPhone speaker test](/iphone-speaker-test) page with phone-specific tips.",
      },
      {
        q: "Does this test record or upload anything?",
        a: "No. The sounds are generated on your device and nothing is recorded or sent anywhere. If you also want to check your microphone, use the [mic test](/).",
      },
    ],
    related: [
      "left-right-speaker-test",
      "iphone-speaker-test",
      "",
      "hear-yourself-mic-test",
      "mic-test-with-playback",
      "fix/mic-not-working",
    ],
  },

  {
    slug: "left-right-speaker-test",
    updated: "2026-12-04",
    group: "speaker",
    tool: "speaker",
    nav: "Left right speaker test",
    blurb: "Check that left and right channels play from the right side.",
    title: "Left Right Speaker & Headphone Test: Check Stereo Online",
    description:
      "Free left and right speaker and headphone test. Play sound through one stereo channel at a time to find swapped, dead or mono sides. No download.",
    h1: "Left right speaker test",
    lede: "Press Left, then Right. Each sound should come from only that side. It’s free and nothing is downloaded.",
    introTitle: "Is your left speaker really on the left?",
    intro: [
      "A left and right speaker test sends sound to one channel at a time. If it works, you hear Left from the left speaker or ear cup, and Right from the right one. If not, you’ve found a swapped, dead or mono channel.",
      "Use it after you set up a new pair of speakers, a soundbar or headphones, or when a game or movie seems to place sounds on the wrong side.",
    ],
    stepsTitle: "How to run a left right speaker test",
    steps: [
      {
        title: "Set a low volume",
        body: "Start with the slider at a low level and raise it only if you can’t hear anything.",
      },
      {
        title: "Press Left",
        body: "You should hear the sound only from your left speaker or the left side of your headphones. Press the button again to stop it early.",
      },
      {
        title: "Press Right",
        body: "Now the sound should move to the right. If you hear Left from the right side, the channels are swapped.",
      },
      {
        title: "Press Both, then try the sweep",
        body: "Both should sound centred and equally loud. The left to right sweep then moves the sound across and back, so you can hear whether the move is smooth.",
      },
    ],
    guide: [
      {
        heading: "What your result means",
        body: [
          "- Left plays on the left, Right on the right: your stereo channels are correct.",
          "- Left plays on the right, Right on the left: the channels are swapped. Check the speaker wiring, the left and right plugs and the speaker labels. Headphones can’t be swapped by wiring, so check your audio settings.",
          "- One side is silent: check the cable and the balance setting, and try another device to see whether the speaker or the source is at fault.",
          "- Both sides sound the same: your output may be set to mono. Turn off mono audio in your accessibility or sound settings.",
          "- One side is much quieter: look for a balance slider off centre, a partly plugged connector or a damaged speaker.",
        ],
      },
      {
        heading: "How to fix swapped or missing channels",
        body: [
          "On Windows, open Sound settings, choose your output device and check its properties and balance. On a Mac, open System Settings, then Sound, and look at the balance slider for your output. On a phone, check Audio balance and Mono audio in the accessibility settings.",
          "For wired speakers, make sure the left and right speaker cables go to the matching terminals, and that the plug is pushed all the way in. Wireless speakers and soundbars can have a left and right setting in their own app.",
        ],
      },
      {
        heading: "Left and right test for headphones and earbuds",
        body: [
          "Headphones make this the easiest test there is, because each ear hears only its own channel. Put them on the right way round, with the cup marked L on your left ear, and press Left. If the sound is in your right ear, you’re wearing them backwards or your audio settings have the channels swapped.",
          "If one ear is silent, push the plug in fully, since a half-seated plug often plays one side only. For Bluetooth earbuds, put both back in the case, take them out again and reconnect. If one side stays quiet on every device, that earbud or its cable has likely failed.",
        ],
      },
      {
        heading: "Why left and right matter",
        body: [
          "Games use left and right to tell you where footsteps and gunfire come from, so swapped channels point you the wrong way. Films and music are mixed with instruments and voices placed across the two sides. On a call it matters less, but a dead channel still means half your sound is missing.",
        ],
      },
    ],
    faqs: [
      {
        q: "How do I know which speaker is left and which is right?",
        a: "Face the speakers from where you sit. The left speaker is on your left. Most speakers and headphones are marked with an L and an R. This test plays Left only on the left channel, so if it comes from the right speaker the two are swapped.",
      },
      {
        q: "Why do Left and Right sound the same?",
        a: "Either your device is in mono mode, or your speakers are very close together, as on a laptop. Turn off mono audio in your system settings and try headphones for a clearer check.",
      },
      {
        q: "Why is the sound stuck on one side?",
        a: "The balance slider in your system settings may be off centre, a cable may be loose, or a speaker may have failed. Reset the balance first, then try another cable.",
      },
      {
        q: "Does it work for headphones and earbuds?",
        a: "Yes. Press Left and check that only your left ear hears it, then press Right. For Bluetooth earbuds, test each earbud separately by wearing only one.",
      },
      {
        q: "Is this a stereo or 2 channel speaker test?",
        a: "Yes. It tests the two channels of a stereo output, left and right, one at a time and together. It doesn’t test surround sound: a 5.1 or 7.1 system has more channels, and a browser only sends stereo to it, so use your receiver’s or system’s own speaker setup test for those.",
      },
      {
        q: "Can I download a left right test MP3?",
        a: "There’s no file to download, and you don’t need one: the test makes its sounds live in your browser, so it works on any phone, tablet or computer with a browser. For a device without a browser, such as a car stereo, play any track you know well and listen for instruments that sit clearly on one side.",
      },
      {
        q: "Can I test left and right with music?",
        a: "You can, but a test tone is clearer. Most music plays on both sides at once, so a swapped or weak channel is easy to miss. Use Left and Right first, then the left to right sweep, which moves one sound across so you can hear the stereo image directly. The noise option is easier to place than the tone if you find the tone hard to locate.",
      },
      {
        q: "Is there anything to install?",
        a: "No. The test runs in your browser and works in current versions of Chrome, Edge, Firefox and Safari. For the full set of checks, see the main [speaker test](/speaker-test).",
      },
    ],
    related: [
      "speaker-test",
      "iphone-speaker-test",
      "",
      "mic-test-with-playback",
      "hear-yourself-mic-test",
      "fix/mic-not-working",
    ],
  },

  {
    slug: "iphone-speaker-test",
    group: "speaker",
    tool: "speaker",
    nav: "iPhone speaker test",
    blurb: "Check your iPhone’s top and bottom speakers and fix quiet sound.",
    title: "iPhone Speaker Test: Check Top and Bottom Speakers Online",
    description:
      "Test your iPhone speakers in Safari. Play test sounds through each speaker and find out why your iPhone sound is quiet, muffled or missing. Free, no app.",
    h1: "iPhone speaker test",
    lede: "Open this page on your iPhone and press Left, Right or Both to hear whether each speaker works. No app needed.",
    introTitle: "Test your iPhone speakers in Safari",
    intro: [
      "This test works in Safari and other browsers on your iPhone, so you can check the speakers without installing an app. It plays tones and noise made on the phone and lets you send them to one stereo channel at a time.",
      "iPhone 7 and later have two speakers: one on the bottom edge and one in the earpiece at the top. That means you can check each of them separately here. If the sound is muffled, crackly, quiet or missing, the checklist below covers the usual causes, from silent mode to a blocked speaker grille.",
    ],
    stepsTitle: "How to test your iPhone speakers",
    steps: [
      {
        title: "Turn off silent mode and raise the volume",
        body: "Flip the ring switch off silent, or turn off Silent Mode in Control Center on models with an Action button. Then press volume up. Sound from web pages can stay quiet while the phone is silenced.",
      },
      {
        title: "Press Both",
        body: "You should hear a steady sound from the top and the bottom of the phone. Raise the volume on this page a little if it’s quiet.",
      },
      {
        title: "Press Left, then Right",
        body: "Each button plays one stereo channel, so the sound should move mostly to one speaker and then the other. Turn the phone sideways and the two speakers become your left and right. The top speaker is smaller, so it sounds thinner than the bottom one.",
      },
      {
        title: "Run the pitch sweep",
        body: "The low to high sweep shows rattling, buzzing or sound that cuts out. Phone speakers don’t play deep bass, so the first second or two may be faint on any model.",
      },
      {
        title: "Try it with headphones",
        body: "Connect your AirPods or other headphones and press Left and Right again. Each ear should hear only its own side.",
      },
    ],
    guide: [
      {
        heading: "If your iPhone sound is quiet or missing",
        body: [
          "- Silent mode: flip the ring switch so the orange stripe is hidden, or on newer models turn off Silent Mode in Control Center.",
          "- Volume: press volume up while on this page and raise the slider here.",
          "- Bluetooth: if your phone is connected to earbuds, a car or a speaker, sound plays there instead. Turn Bluetooth off or switch the output in Control Center.",
          "- Speaker grilles: dust and lint can muffle sound. Gently clean the bottom grille and the earpiece slot with a soft, dry brush. Don’t push anything into them.",
          "- Water in the speaker: if the sound turned muffled after a splash or rain, the [water eject tool](/water-eject) plays a 165 Hz tone to push it out of the grille.",
          "- Case and screen protector: a case that covers the bottom holes, or a protector that covers the earpiece, can make sound dull. Take them off to compare.",
          "- Mono Audio and balance: open Settings, then Accessibility, then Audio and Visual. Turn Mono Audio off for this test and centre the balance slider.",
          "- Restart: a restart clears many audio glitches.",
        ],
      },
      {
        heading: "What the results mean",
        body: [
          "- Both speakers play: your speakers work. If calls or one app are still silent, the cause is a setting in that app.",
          "- Only the bottom speaker plays: the top speaker may be blocked by dirt or a screen protector. If cleaning doesn’t help, it may need a repair. Calls will also sound quiet at your ear.",
          "- Only the top speaker plays: the bottom speaker grille may be clogged or the speaker damaged. Sound will be thin and quiet overall.",
          "- Crackling or buzzing at every volume: the speaker may be damaged, often after water or a drop.",
          "- Nothing on the speakers, but headphones work: check the settings above first, then contact Apple Support or a repair shop.",
          "This page tests sound from the web browser. To check how a real call sounds at your ear, make a test call in the Phone app.",
        ],
      },
    ],
    faqs: [
      {
        q: "How do I test my iPhone speaker?",
        a: "Open this page in Safari, turn off silent mode, raise the volume and press Both. You should hear a steady sound from the top and bottom speakers. Then press Left and Right to hear each speaker on its own, and run the pitch sweep to check for buzzing or cut-outs.",
      },
      {
        q: "Why is there no sound on this page?",
        a: "The most common reason is that the iPhone is in silent mode, or the volume is down. Also check that headphones or a Bluetooth device aren’t taking the sound. If other apps play sound but this page doesn’t, reload it in Safari.",
      },
      {
        q: "Does my iPhone have one speaker or two?",
        a: "iPhone 7 and later have two: the main speaker on the bottom edge and a second one in the earpiece at the top. Together they play stereo sound. Only one of the two grilles at the bottom is a speaker; the other covers a microphone. Older models and some iPhone SE versions may differ.",
      },
      {
        q: "Why is one iPhone speaker quieter than the other?",
        a: "That’s normal. The top speaker is smaller and plays less bass than the bottom one. If the top speaker is silent or very faint, clean the earpiece slot and check that your screen protector isn’t covering it.",
      },
      {
        q: "Why do Left and Right sound the same on my iPhone?",
        a: "Mono Audio may be on in your Accessibility settings, which sends the same sound to both speakers. The two speakers are also close together, so the difference is small in your hand. Use headphones for a clear left and right check.",
      },
      {
        q: "Is it safe for my iPhone speakers?",
        a: "Yes at normal volumes. Sounds start quiet, fade in and out and stop on their own. Avoid playing the high end of the pitch sweep at full volume.",
      },
      {
        q: "Can I test my iPhone microphone too?",
        a: "Yes. Use the [iPhone mic test](/mic-test-iphone) to check the microphone and play your voice back. For other speaker checks, see the main [speaker test](/speaker-test).",
      },
    ],
    related: [
      "speaker-test",
      "left-right-speaker-test",
      "mic-test-iphone",
      "",
      "mic-test-with-playback",
      "fix/mic-not-working",
    ],
  },
];
