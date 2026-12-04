import type { PageData } from '../types';

/** Troubleshooting pages. The tool is embedded so each fix can be checked on the spot. */
export const fixes: PageData[] = [
  {
    slug: "fix/mic-not-working",
    updated: "2026-12-04",
    group: "fix",
    tool: "mic",
    nav: "Mic not working",
    blurb: "A step-by-step checklist for a microphone that stays silent.",
    title: "Why Is My Mic Not Working? How to Fix Your Microphone",
    description:
      "Why is my mic not working? Test it here, then work through the checklist: mute switches, input device, permissions, drivers and apps holding the mic.",
    h1: "Why is my mic not working? How to fix it",
    lede: "Run the test below, then work down the checklist. Most silent microphones are fixed in the first three steps.",
    introTitle: "Start by finding out where the problem is",
    intro: [
      "A microphone that “doesn’t work” is usually working fine and being stopped somewhere along the way: by a mute switch, by the wrong device being selected, by a permission, or by another app. The test above helps you narrow it down fast.",
      "If the test won’t start, the message it shows tells you whether the mic is blocked, missing or busy. If the test starts but the meter stays flat, your computer can see a microphone and is getting silence from it, which points to a mute switch, a volume setting or the wrong device.",
    ],
    stepsTitle: "Fix a microphone that isn’t working",
    steps: [
      {
        title: "Check the physical mute and the connection",
        body: "Look for a mute button on the headset, the cable or the mic itself, and for a mic mute key on your laptop’s keyboard. Unplug the mic and plug it back in firmly. Try another USB port. A 3.5 mm plug must go in the mic or headset jack, not the headphone-only jack.",
      },
      {
        title: "Select the right microphone",
        body: "Start the test and read the device name in the “Your microphone” panel. If it isn’t the mic you’re speaking into, choose the correct one from the Microphone menu, or change the default input in your system sound settings.",
      },
      {
        title: "Turn up the input volume",
        body: "On Windows 11, open Settings, System, Sound, and click your microphone under Input. On a Mac, open System Settings, Sound, Input. Make sure the input volume isn’t at zero.",
      },
      {
        title: "Check permissions in the browser and the system",
        body: "Click the icon at the left of the address bar and set Microphone to Allow. Then check that your operating system lets your browser use the microphone, under the Microphone section of its privacy settings.",
      },
      {
        title: "Close other apps, then restart",
        body: "Quit Zoom, Teams, Discord, recording software and other browser tabs that might be holding the mic. If nothing changes, restart the browser, then the computer. It clears stuck audio devices more often than you’d expect.",
      },
      {
        title: "Check that the mic isn’t disabled",
        body: "On Windows, open Settings, System, Sound, and scroll to All sound devices. If your microphone is listed as disabled, select it and choose Allow. On the older Sound control panel, open the Recording tab, right-click the empty area and tick Show Disabled Devices, then enable your mic.",
      },
      {
        title: "Update or reinstall the audio driver",
        body: "If the mic vanished after a Windows update, open Device Manager, expand Audio inputs and outputs, right-click the microphone and choose Update driver. If that fails, choose Uninstall device and restart so Windows installs it again. Run the Windows audio troubleshooter too.",
      },
    ],
    guide: [
      {
        heading: "Why is my mic not working? The most common reasons",
        body: [
          "- It’s muted somewhere: a switch on the headset, a mic key on the laptop, or the mute button inside an app.",
          "- The wrong microphone is selected, for example the laptop’s built-in mic instead of your headset.",
          "- A permission is off, either in the browser, in the app or in your system’s privacy settings.",
          "- Another app is using the mic, so your browser can’t open it.",
          "- The input volume is at zero, or the mic is disabled in your sound settings.",
          "- A driver problem, often right after a system update.",
          "- A loose cable, a dirty jack or a dead battery in a wireless headset.",
        ],
      },
      {
        heading: "Mic stopped working suddenly",
        body: [
          "If it worked yesterday and doesn’t today, something changed. The usual culprits are a system update that reset your permissions or driver, a new device such as a webcam or Bluetooth headset that took over as the default microphone, or a new app that’s holding the mic. Reconnect or remove the new device, check the selected input, and restart.",
        ],
      },
      {
        heading: "Mic not working in a specific app or device",
        body: [
          "Our guides cover the common ones: [Discord mic not working](/fix/discord-mic-not-working), [AirPods mic not working](/fix/airpods-mic-not-working), [HyperX mic not working](/fix/hyperx-mic-not-working), and platform pages for [Zoom](/zoom-mic-test), [Microsoft Teams](/teams-mic-test), [Google Meet](/google-meet-mic-test), [Xbox](/xbox-mic-test) and [PS5](/ps5-mic-test). Each shows the exact settings to check.",
        ],
      },
    ],
    faqs: [
      {
        q: "Is my microphone muted?",
        a: "Run the test above and speak. If the level meter moves, your mic isn’t muted at the system level. If it stays flat, check for a mute switch on the headset or cable, a mic-mute key on your laptop (often with a light), and the mute button inside the app you’re using. The [is my mic working](/is-my-mic-working) page walks through it.",
      },
      {
        q: "Why is my mic turned off, and how do I turn it back on?",
        a: "A mute key, a Windows or macOS privacy setting, or a disabled device can switch a mic off, and updates sometimes do it too. On Windows 11, open Settings, System, Sound, select your mic under Input and make sure it’s allowed, then check Settings, Privacy & security, Microphone. On a Mac, check System Settings, Privacy & Security, Microphone for the app you’re using.",
      },
      {
        q: "How do I restart my mic?",
        a: "There’s no restart button, but you can get the same effect. Unplug the mic and plug it back in, or turn a wireless headset off and on. On Windows, you can also disable and re-enable it in Device Manager under Audio inputs and outputs. Then quit and reopen the app you’re using. If that doesn’t help, restart the computer.",
      },
      {
        q: "Why does my mic not work on anything?",
        a: "If it fails in every app and in this test, the problem is below the app level: the hardware, the connection, a system privacy setting, a disabled device or the driver. Try the mic on another computer or phone. If it fails there too, the mic or its cable is faulty. If it works there, go through the system steps above on the first device.",
      },
      {
        q: "Where do I find my mic settings?",
        a: "On Windows 11: Settings, System, Sound, then your mic under Input. On a Mac: System Settings, Sound, Input. App permissions are under Privacy & security (Windows) or Privacy & Security (Mac). On an iPhone: Settings, Privacy & Security, Microphone. On Android: Settings, Apps, choose the app, then Permissions. Apps like Zoom and Discord also have their own audio settings.",
      },
      {
        q: "How do I reset all mic settings?",
        a: "On Windows 11, open Settings, System, Sound, Volume mixer and use Reset to return sound devices and volumes for all apps to the defaults. Then pick your mic again under Input. On a Mac there’s no single reset: choose the mic again in System Settings, Sound, Input, and re-allow your apps in Privacy & Security, Microphone. In an app, its own audio settings usually have a default option.",
      },
      {
        q: "How do I clean my microphone?",
        a: "Turn the device off, then gently brush the mic opening with a dry, soft brush, such as a clean toothbrush. Don’t use liquids, compressed air at close range or anything sharp, which can push dirt in or damage the mic. On a headset, wipe the foam cover or replace it. A blocked opening makes you sound muffled or quiet rather than silent.",
      },
      {
        q: "Why is my mic not working on Windows 11?",
        a: "Check Settings, Privacy & security, Microphone, and make sure Microphone access and “Let desktop apps access your microphone” are on. Then open Settings, System, Sound, select your mic under Input and check that it isn’t disabled and the input volume is above zero.",
      },
      {
        q: "Why is my mic not working on Discord?",
        a: "The usual causes are the wrong Input Device in Discord’s Voice & Video settings, Push to Talk without a key, or an input sensitivity setting that’s too high. Our [Discord mic not working](/fix/discord-mic-not-working) guide takes you through each one.",
      },
      {
        q: "The test says “Your mic is busy”. What does that mean?",
        a: "Your browser found the microphone but couldn’t open it, usually because another program has exclusive use of it. Close meeting apps, voice chat and recording software, then press Try again. On Windows, restarting the computer releases a mic that’s stuck.",
      },
      {
        q: "The test says “No microphone found”. What should I do?",
        a: "Your browser can’t see any input device. Reconnect the microphone, try a different port or cable, and check your system sound settings to see whether it appears there. If the system doesn’t list it either, the mic, cable or port is the problem.",
      },
      {
        q: "How can I tell if my microphone is broken?",
        a: "Try it on a second device, such as another computer or a phone. If it fails everywhere, the microphone is faulty. If it works elsewhere, the problem is in the first device’s settings, port or drivers.",
      },
      {
        q: "My mic works in one app but not another. Why?",
        a: "Each app chooses its own microphone and needs its own permission. Open the failing app’s audio settings, select the microphone by name, and check that your operating system allows that app to use the mic.",
      },
      {
        q: "My Bluetooth headset’s mic isn’t working. Any tips?",
        a: "Make sure it’s connected as a headset and not only as headphones. Many devices list two entries for one headset, and only the “hands-free” or “headset” entry carries the microphone. Turning Bluetooth off and on, or pairing again, usually restores it.",
      },
    ],
    related: [
      "fix/discord-mic-not-working",
      "fix/airpods-mic-not-working",
      "fix/mic-permission-blocked",
      "fix/mic-too-quiet",
      "",
      "mic-test-windows-11",
      "mic-test-mac",
      "is-my-mic-working",
      "fix/hyperx-mic-not-working",
    ],
  },

  {
    slug: "fix/mic-too-quiet",
    group: "fix",
    tool: "mic",
    nav: "Mic too quiet",
    blurb: "Make a quiet microphone louder with the right settings and placement.",
    title: "Mic Too Quiet? How to Make Your Microphone Louder",
    description:
      "Is your mic too quiet? Raise the input volume on Windows and Mac, fix microphone placement, check app settings, and test the result as you go.",
    h1: "Mic too quiet? How to make it louder",
    lede: "Start the test and watch the rating as you make each change. You’re aiming for a steady “Good”.",
    introTitle: "Why microphones end up too quiet",
    intro: [
      "A quiet microphone almost always comes down to one of three things: you’re too far from it, the input volume is set too low, or a different and more distant microphone is being used without you realizing. Each is quick to check.",
      "Keep the test running while you work through the steps. The level meter responds immediately, so you can see which change makes the difference.",
    ],
    stepsTitle: "Make your microphone louder",
    steps: [
      {
        title: "Check which microphone is in use",
        body: "Read the device name in the “Your microphone” panel. If your laptop’s built-in mic or a webcam mic is active when you meant to use a headset, select the right one. This alone fixes many quiet mics.",
      },
      {
        title: "Get closer and aim it properly",
        body: "Distance matters more than any setting. Halving the distance to the mic makes you much louder. A headset boom should sit about two finger-widths from the corner of your mouth. A desk mic works best a hand’s length away.",
      },
      {
        title: "Raise the input volume in your system",
        body: "Windows 11: Settings, System, Sound, click the mic under Input, and raise Input volume. Mac: System Settings, Sound, Input, and drag Input volume to the right. Chromebook: click the time, then the arrow by the volume slider, and raise the Input slider.",
      },
      {
        title: "Check the gain on the mic itself",
        body: "USB microphones and audio interfaces often have a gain knob, and some headsets have a volume wheel on the cable that affects the mic. Turn it up gradually while watching the meter.",
      },
      {
        title: "Raise the level inside your app",
        body: "Zoom, Discord, Teams and others have their own input volume. If you’re loud enough here and quiet there, the app’s setting is the one to change.",
      },
    ],
    faqs: [
      {
        q: "What is Microphone Boost in Windows, and should I use it?",
        a: "It adds extra amplification on top of the normal input volume. You’ll find it under More sound settings, Recording, your mic’s Properties, Levels, if your device supports it. Add it in small steps, because boost raises background hiss along with your voice.",
      },
      {
        q: "Does auto gain control make my mic louder?",
        a: "It can. Auto gain control turns quiet speech up and loud speech down automatically. Browsers and meeting apps usually have it on. The panel under the test shows whether your browser is applying it. It helps, but it can’t rescue a mic that’s far too quiet to begin with.",
      },
      {
        q: "Why is my headset mic quiet when the rest works fine?",
        a: "Check that the boom is rotated down toward your mouth, since many headsets mute when it’s flipped up. On a single-plug headset used with separate mic and headphone jacks, you need a splitter adapter. Without one, the computer may fall back to a built-in mic.",
      },
      {
        q: "I’m speaking into my USB mic but it’s still quiet. What am I doing wrong?",
        a: "You may be talking into the wrong side. Many desktop microphones pick up sound from the front face, not the top. Look for the brand logo or a mute light, which usually marks the front, and speak toward it.",
      },
      {
        q: "My mic is too loud and distorts. What should I do?",
        a: "Do the reverse: lower the input volume, turn off any boost, and move back a little. If the test shows “Loud” on normal speech, bring the level down until it reads “Good”.",
      },
    ],
    related: [
      "mic-test-with-playback",
      "fix/mic-not-working",
      "",
      "mic-test-windows-11",
      "discord-mic-test",
      "fix/mic-echo",
    ],
  },

  {
    slug: "fix/mic-permission-blocked",
    updated: "2026-12-04",
    group: "fix",
    tool: "mic",
    nav: "Mic permission blocked",
    blurb: "Unblock microphone access in Chrome, Safari, Edge and Firefox.",
    title: "Microphone Access Blocked or Denied? How to Allow It",
    description:
      "“Access to your microphone is blocked” or “access denied”? Here’s how to allow mic access in Chrome, Edge, Firefox, Safari, Windows, macOS, iPhone and Android.",
    h1: "Microphone access blocked? How to allow it",
    lede: "If the test says access is blocked, your browser or your device is saying no on your behalf. Here’s how to change that.",
    introTitle: "Two places a microphone can be blocked",
    intro: [
      "Microphone permission works in two layers. Your browser decides which websites may use the mic, and your operating system decides whether the browser may use it at all. A block at either layer stops the test.",
      "Browsers remember your answer. If you once clicked Block or dismissed the prompt a few times, the browser stops asking and quietly refuses. You have to change the setting yourself, then reload the page.",
    ],
    stepsTitle: "Allow microphone access",
    steps: [
      {
        title: "Chrome and Edge",
        body: "Click the icon at the left end of the address bar, next to the site’s address. Find Microphone and switch it to Allow. Reload the page and press “Test my mic” again.",
      },
      {
        title: "Firefox",
        body: "Click the permissions icon at the left of the address bar and remove the “Blocked” entry next to the microphone. Reload, start the test, and choose Allow when Firefox asks.",
      },
      {
        title: "Safari on a Mac",
        body: "From the menu bar choose Safari, then Settings for This Website (or Settings, Websites, Microphone). Set Microphone to Allow and reload the page.",
      },
      {
        title: "iPhone and Android",
        body: "On iPhone, tap the page menu in Safari’s address bar, choose Website Settings, and set Microphone to Allow. On Android, tap the icon at the left of Chrome’s address bar, then Permissions, then allow Microphone.",
      },
      {
        title: "Check the system permission",
        body: "Windows 11: Settings, Privacy & security, Microphone, and turn on access for desktop apps. Mac: System Settings, Privacy & Security, Microphone, and enable your browser. Then quit and reopen the browser.",
      },
    ],
    guide: [
      {
        heading: "What the error messages mean",
        body: [
          "Different browsers and sites word the same problem differently. They all mean the page asked for the microphone and got a no, from you, the browser or the system.",
          "- “Access to your microphone is blocked”: the site is on the browser’s block list, usually because Block was chosen once. Change the site’s Microphone setting to Allow using the steps above, then reload.",
          "- “Microphone access denied”: the same refusal, often from a web app. If the browser shows the site as allowed, the denial is coming from Windows or macOS, so check the system permission in the last step.",
          "- “Microphone access wasn’t granted”: the request was dismissed or refused. Look for a crossed-out mic icon in the address bar, set it to Allow, and reload.",
          "- “Permission denied” or NotAllowedError: the technical name for the same refusal. Developers see it in the browser console, and the fix is the same.",
          "If the browser says the site is allowed but the error persists, the block is almost always at the system level, or another app has the mic in exclusive use. See [mic not working](/fix/mic-not-working) for the second case.",
        ],
      },
      {
        heading: "Blocked in only one app or website",
        body: [
          "Permission is granted per site and per app, never globally. Allowing the microphone on this page doesn’t allow it on Zoom’s or Discord’s website, and allowing Chrome in Windows doesn’t allow the Zoom desktop app. Repeat the same steps for the site or app that’s failing.",
        ],
      },
    ],
    faqs: [
      {
        q: "Why didn’t my browser ask me for permission?",
        a: "It only asks when it doesn’t already have an answer. If the site was blocked before, or the system has blocked the browser, the request is refused without a prompt. Reset the permission using the steps above and the prompt will come back.",
      },
      {
        q: "I allowed the microphone and it’s still blocked. What now?",
        a: "Reload the page, since permission changes don’t always apply to a page that’s already open. If that doesn’t work, the block is at the system level. Check your operating system’s microphone privacy settings, then fully quit and reopen the browser.",
      },
      {
        q: "Is it safe to allow microphone access to a website?",
        a: "Allow it for sites you trust and have a reason to use it on. The permission applies to one site only, your browser shows an indicator whenever the mic is on, and you can revoke it whenever you like. On this site, audio is processed in your browser and never uploaded.",
      },
      {
        q: "How do I remove microphone access again?",
        a: "Use the same menu you used to allow it. Click the icon at the left of the address bar and set Microphone to Block or Ask. In Chrome you can review every site under Settings, Privacy and security, Site settings, Microphone.",
      },
      {
        q: "The permission setting is greyed out. Why?",
        a: "Your device is probably managed by a school or employer that controls microphone access centrally. Only the administrator can change it. Antivirus or privacy software with a “microphone protection” feature can have the same effect.",
      },
      {
        q: "Does private or incognito mode affect microphone access?",
        a: "It can. Private windows don’t remember permissions, so you’ll be asked every time, and some browsers are stricter about it. If the test fails in a private window, try it in a normal one.",
      },
    ],
    related: [
      "fix/mic-not-working",
      "",
      "mic-test-iphone",
      "mic-test-android",
      "mic-test-mac",
      "chromebook-mic-test",
    ],
  },

  {
    slug: "fix/mic-echo",
    updated: "2026-12-04",
    group: "fix",
    tool: "mic",
    nav: "Mic echo",
    blurb: "Stop echo and feedback on calls, streams and recordings.",
    title: "Why Does My Mic Echo? How to Fix and Stop Mic Echo",
    description:
      "Why does my mic echo? Find out who’s causing it, then stop mic echo on calls, Discord, Xbox and PS5 with headphones, echo cancellation and quick settings.",
    h1: "Why does my mic echo? How to fix and stop it",
    lede: "Echo has a small number of causes, and each has a simple fix. Record a clip below to hear what your mic is really picking up.",
    introTitle: "First, work out whose echo it is",
    intro: [
      "Here’s the part that surprises people: if you hear your own voice echoing back on a call, the cause is almost always at the other end. Your voice comes out of the other person’s speakers, their microphone picks it up, and it’s sent back to you. They need the fix, not you.",
      "If other people hear themselves echo when they talk to you, the loop is on your side. Your microphone is hearing your speakers. That’s the situation the steps below fix.",
    ],
    stepsTitle: "Stop your mic from echoing",
    steps: [
      {
        title: "Use headphones",
        body: "This is the fix that always works. With headphones on, the sound of the call never reaches your microphone, so there’s nothing to echo.",
      },
      {
        title: "Leave echo cancellation on",
        body: "Start the test and check “Echo cancellation” in the panel. Meeting apps have the same feature. Keep it on unless you’re recording music. If you turned on an option like Zoom’s Original sound, turn it off.",
      },
      {
        title: "Lower your speakers and separate them from the mic",
        body: "If you can’t use headphones, turn the speaker volume down and move the microphone away from the speakers, pointing in the opposite direction.",
      },
      {
        title: "Look for a second device in the room",
        body: "Two laptops or a laptop and a phone on the same call in one room will echo badly. Mute the mic and the speaker on all but one of them.",
      },
      {
        title: "Turn off system monitoring",
        body: "On Windows, open More sound settings, the Recording tab, your microphone’s Properties, then the Listen tab, and untick “Listen to this device”. On this page, make sure “Hear yourself live” is switched off.",
      },
    ],
    guide: [
      {
        heading: "Why does my mic echo?",
        body: [
          "A mic echoes when it picks up sound from your speakers and sends it back into the call. The sound goes out of the speakers, into the mic, back to the other person, and then out of their speakers again, a split second later. That delay is what you hear as an echo.",
          "Headphones break the loop, because the sound never reaches the mic. If you can’t wear them, echo cancellation, a lower speaker volume and moving the mic away from the speakers are the next best options.",
        ],
      },
      {
        heading: "How to get rid of mic echo on Xbox, PS5 and other devices",
        body: [
          "- Xbox and PS5: echo in party chat usually comes from TV or speaker sound reaching the controller’s or headset’s mic. Wear the headset, turn the TV volume down and make sure the headset is the selected chat audio device.",
          "- Mac: if a headset mic echoes, open System Settings, Sound, and check the Input device and that Output is the same headset. Also try a different app’s noise settings.",
          "- Windows: untick “Listen to this device” in the microphone’s properties, and check you haven’t selected Stereo Mix as the input.",
          "- Discord, Zoom and Teams: keep Echo Cancellation on, and make sure Original sound is off.",
        ],
      },
    ],
    faqs: [
      {
        q: "How do I fix mic echo?",
        a: "Put on headphones first, since that stops the sound from reaching your mic. Then leave echo cancellation on, lower the speaker volume, move the mic away from the speakers and mute any second device in the room. If other people hear an echo of themselves, the loop is on your side.",
      },
      {
        q: "How do I get rid of mic echo on PS5 or Xbox?",
        a: "Echo on a console usually means the mic is hearing the TV or speakers. Wear your headset, turn the TV volume down, and check that your headset is the selected chat device and not the controller’s built-in mic. Plug the headset in firmly and test it on a computer to rule out the headset.",
      },
      {
        q: "What’s the difference between echo and feedback?",
        a: "Echo is a delayed repeat of a voice. Feedback is a rising squeal or howl. Both come from a microphone picking up a speaker, but feedback happens when the sound loops quickly and gets louder each time around, usually when live monitoring is on.",
      },
      {
        q: "My recordings sound echoey even though I’m not on a call. Why?",
        a: "That’s your room, not an electronic echo. Sound bounces off hard walls, floors and desks before it reaches the mic. Move closer to the microphone, and add soft things to the room: curtains, a rug, even a duvet behind you makes an audible difference.",
      },
      {
        q: "When I call someone, I hear myself. Why?",
        a: "A quiet, instant copy of your voice in the earpiece is normal: phones and headsets play a little of it back on purpose, which is called sidetone. A delayed echo of your voice comes from the other end. Your voice plays from their speaker, their microphone picks it up, and it travels back to you. Ask them to turn off speakerphone, lower their volume or use headphones. On a mobile call, a weak signal can make the echo worse.",
      },
      {
        q: "Why do I hear myself in my own headphones?",
        a: "Something is monitoring your mic: a sidetone feature in your headset’s software, the “Listen to this device” option on Windows, or a monitoring button on a USB mic or audio interface. Our guide on [hearing your mic in your headphones](/fix/hear-my-mic-in-headphones) explains how to turn each one on and off.",
      },
      {
        q: "Does echo cancellation hurt sound quality?",
        a: "Slightly. It can thin out your voice or briefly dip your volume when the other person talks. For conversation the trade is well worth it. With headphones on, you can switch it off for a fuller sound.",
      },
    ],
    related: [
      "fix/hear-my-mic-in-headphones",
      "hear-yourself-mic-test",
      "mic-test-with-playback",
      "",
      "zoom-mic-test",
      "discord-mic-test",
      "fix/discord-mic-not-working",
      "xbox-mic-test",
    ],
  },

  {
    slug: "fix/hear-my-mic-in-headphones",
    updated: "2026-12-04",
    group: "fix",
    tool: "mic",
    nav: "Hear my mic in headphones",
    blurb: "Turn mic monitoring (sidetone) on or off on any device.",
    title: "Mic Monitoring: How to Hear Your Mic in Your Headphones",
    description:
      "Want to hear your own mic in your headphones? Use the live monitor here, or turn on mic monitoring on Windows, Mac and gaming headsets. Also how to turn it off.",
    h1: "How to hear your mic in your headphones",
    lede: "Hearing your own voice in your headphones is called mic monitoring or sidetone. Try it instantly below, or set it up permanently.",
    introTitle: "Why you might want to hear yourself",
    intro: [
      "Closed headphones block out your own voice, and most people start talking louder without noticing. Feeding a little of your microphone back into your ears fixes that. It’s also the simplest way to check how your mic sounds while you adjust it.",
      "For a quick check, start the test above and switch on “Hear yourself live”. It works in any browser and stops when you leave the page. If you’d like monitoring all the time, in games and on calls, use one of the system options below. Not sure both ear cups work? The [left right speaker test](/left-right-speaker-test) plays each side on its own.",
    ],
    stepsTitle: "Ways to hear your mic in your headphones",
    steps: [
      {
        title: "Right now, in your browser",
        body: "Put on headphones, press “Test my mic”, and switch on “Hear yourself live”. You’ll hear your microphone straight away.",
      },
      {
        title: "On Windows",
        body: "Open Settings, System, Sound, then More sound settings. On the Recording tab, double-click your microphone, open the Listen tab, tick “Listen to this device”, choose your headphones, and press Apply.",
      },
      {
        title: "On a Mac",
        body: "macOS has no built-in monitoring switch. Open QuickTime Player, choose File, then New Audio Recording, and raise the volume slider in the recording window. You’ll hear your mic for as long as that window stays open.",
      },
      {
        title: "On a gaming or USB headset",
        body: "Look for “Sidetone” or “Mic monitoring” in the headset’s companion app, or for a dedicated dial on the headset or its USB adapter. This kind of monitoring happens inside the headset, so it has no noticeable delay.",
      },
      {
        title: "On a USB mic or audio interface",
        body: "Plug your headphones into the microphone or interface itself and turn on its direct monitoring switch or dial. Like headset sidetone, it’s delay-free.",
      },
    ],
    faqs: [
      {
        q: "What is mic monitoring?",
        a: "Mic monitoring, also called sidetone or microphone monitoring, plays a little of your own voice back into your headphones while you talk. Other people don’t hear it. It stops you talking too loudly with closed headphones on, and it lets you hear what your mic is picking up. You can switch it on in Windows, in many headset apps, on consoles, or try it right now with the live monitor on this page.",
      },
      {
        q: "Why is there a delay when I hear myself?",
        a: "Software monitoring, including the browser option and Windows’ “Listen to this device”, routes sound through your computer’s audio system, which adds a short delay. Hardware monitoring built into headsets, USB mics and interfaces skips the computer and has no delay you can hear.",
      },
      {
        q: "How do I stop hearing my own mic in my headphones?",
        a: "Reverse whichever option is on: untick “Listen to this device” on Windows, set Sidetone or Mic monitoring to zero in your headset’s app, turn down the direct monitor control on your mic or interface, or switch off “Hear yourself live” here.",
      },
      {
        q: "Can I monitor my mic with Bluetooth headphones?",
        a: "You can, but the delay is long enough to be distracting, often a fifth of a second or more. Sound quality also drops while a Bluetooth headset’s microphone is active. Wired headphones are a much better choice for monitoring.",
      },
      {
        q: "Can I hear my mic on a PlayStation or Xbox?",
        a: "Yes. On Xbox, press the Xbox button, open the audio settings at the bottom of the guide, and adjust Mic monitoring. On PlayStation 5, look for Sidetone volume under Sound, Microphone, when a supported headset is connected. Not every headset supports it.",
      },
      {
        q: "Will other people hear my monitoring?",
        a: "No. Monitoring only changes what’s sent to your own headphones. What others hear is the microphone signal itself, which is the same whether monitoring is on or off.",
      },
    ],
    related: [
      "hear-yourself-mic-test",
      "fix/mic-echo",
      "",
      "mic-test-windows-11",
      "xbox-mic-test",
      "discord-mic-test",
    ],
  },

  {
    slug: "fix/discord-mic-not-working",
    group: "fix",
    tool: "mic",
    nav: "Discord mic not working",
    blurb: "Fix a Discord mic that nobody can hear, step by step.",
    title: "Discord Mic Not Working? 9 Fixes That Work",
    description:
      "Discord mic not working or nobody can hear you? Test your mic here, then fix the input device, sensitivity, push to talk, mute and system permissions.",
    h1: "Discord mic not working? Here’s how to fix it",
    lede: "Test your mic below first. If the meter moves here, the problem is in Discord or your system settings, and the steps below will find it.",
    introTitle: "Find out whether it’s your mic or Discord",
    intro: [
      "When nobody can hear you on Discord, the cause is one of two things: your microphone isn’t sending sound to your computer, or Discord is ignoring it. The test above settles that in a few seconds. Press “Test my mic” and speak. If the meter moves, your microphone and your system are fine, and the fix is inside Discord.",
      "If the meter stays flat, skip Discord for now and use our general guide to [fix a mic that isn’t working](/fix/mic-not-working). Discord can’t hear anything your computer can’t.",
    ],
    stepsTitle: "Fix your mic in Discord",
    steps: [
      {
        title: "Test your mic on this page",
        body: "Press “Test my mic”, allow access and speak. Note the microphone name in the “Your microphone” panel. That’s the one Discord needs to use.",
      },
      {
        title: "Check you aren’t muted or deafened",
        body: "Look at the microphone and headphone icons next to your name at the bottom left of Discord. A red slash on the microphone means you’re muted, and one on the headphones means you’re deafened, which also mutes you. A server admin can also mute you, which shows as a different icon on your name in the voice channel.",
      },
      {
        title: "Choose the right input device",
        body: "Click the gear icon next to your name to open User Settings, then Voice & Video. Set Input Device to the microphone that worked on this page. “Default” follows whatever Windows or macOS considers the default, and that can be a different device than you expect.",
      },
      {
        title: "Run Discord’s Mic Test",
        body: "In Voice & Video, press Let’s Check under Mic Test and speak. The bar should move and you should hear yourself. If you do, Discord is receiving your mic and the problem is further down the list.",
      },
      {
        title: "Check your input mode and sensitivity",
        body: "Under Input Mode, make sure you haven’t left Push to Talk on without a key assigned. With Voice Activity, either turn on “Automatically determine input sensitivity” or switch it off and drag the slider so your normal speaking voice lands in the green part of the bar. Discord suggests turning the automatic option off if your room is noisy or your volume varies.",
      },
      {
        title: "Check Windows or macOS permissions",
        body: "On Windows 11, open Settings, Privacy & security, Microphone, and turn on Microphone access and “Let desktop apps access your microphone”. On a Mac, open System Settings, Privacy & Security, Microphone, and make sure Discord is switched on. Restart Discord after changing it.",
      },
      {
        title: "Turn off exclusive mode on Windows",
        body: "Another app can lock your mic so Discord can’t use it. Open Sound settings, then More sound settings, then the Recording tab. Double-click your mic, open Advanced, and untick “Allow applications to take exclusive control of this device”.",
      },
      {
        title: "Switch audio processing off and on",
        body: "In Voice & Video, try turning Noise Suppression, Echo Cancellation, and Automatic Gain Control off one at a time to see whether one of them is cutting you out. Discord itself suggests toggling these when troubleshooting.",
      },
      {
        title: "Reset voice settings, update and restart",
        body: "At the bottom of Voice & Video, look for the option to reset voice settings. Then fully quit Discord and reopen it. Update your audio driver and restart your computer if it still doesn’t work.",
      },
    ],
    guide: [
      {
        heading: "Discord mic works in the test but nobody hears you",
        body: [
          "This is the most common case. It nearly always comes down to one of three things: Discord’s Input Device is set to the wrong microphone, the input sensitivity gate is set so high that your voice never opens it, or you’re in Push to Talk mode without pressing the key.",
          "Check them in that order. If you use a headset with a boom mic, remember that your laptop’s built-in microphone and your headset’s microphone both appear in the list, and Discord only uses one.",
        ],
      },
      {
        heading: "Discord mic cuts out or only works some of the time",
        body: [
          "Cutting out is usually input sensitivity. If your voice dips below the threshold between words, Discord stops transmitting, which sounds like clipped syllables. Lower the slider or switch to automatic sensitivity.",
          "Some people find the cutouts only happen while watching a stream or when a game is open. In that case, turn off automatic sensitivity or noise suppression and compare. Wireless headsets can also drop out when the battery is low or the dongle is in a poor port.",
        ],
      },
      {
        heading: "Discord in a browser",
        body: [
          "If you use Discord at discord.com in a browser, the browser needs microphone permission for that site. Click the icon at the left of the address bar and set Microphone to Allow, then reload the tab. The test on this page uses the same browser access, so if it works here, the Discord tab just needs permission of its own.",
        ],
      },
    ],
    faqs: [
      {
        q: "Why is my mic not working on Discord?",
        a: "The usual reasons are the wrong Input Device in Voice & Video, being muted or deafened, Push to Talk without a key, an input sensitivity setting that’s too high, or Windows or macOS blocking Discord from the microphone. Test your mic on this page first to find out which side the problem is on.",
      },
      {
        q: "Why can nobody hear me on Discord even though my mic works?",
        a: "Check Discord’s Input Device, your Input Mode and the input sensitivity bar. A mic that works in your system can still be silenced by Discord’s sensitivity gate, which blocks any sound that’s quieter than the threshold you’ve set.",
      },
      {
        q: "How do I test my mic on Discord?",
        a: "Open User Settings, then Voice & Video, and press Let’s Check under Mic Test. Discord plays your voice back to you. You can also test your mic on this page, which takes Discord out of the picture completely.",
      },
      {
        q: "Why does my Discord mic keep cutting out?",
        a: "Most often the input sensitivity threshold is too high, so quiet parts of your speech don’t count. Lower it or turn on automatic sensitivity. Noise suppression, low headset battery and a weak wireless connection can also cause it.",
      },
      {
        q: "Does Discord on my phone need microphone permission too?",
        a: "Yes. On an iPhone, go to Settings, scroll to Discord and switch on Microphone. On Android, open Settings, Apps, Discord, Permissions and allow Microphone. Without it, Discord can’t hear your phone’s microphone at all.",
      },
      {
        q: "My mic works on my PC but not Discord on my Xbox or PlayStation. Why?",
        a: "Console voice chat uses the console’s own audio settings, not your PC’s. Check the headset is the selected input on the console, that it isn’t muted, and that the console’s party or chat settings allow voice. Our [Xbox mic test](/xbox-mic-test) page covers the console steps.",
      },
    ],
    related: [
      "discord-mic-test",
      "fix/mic-not-working",
      "fix/mic-too-quiet",
      "fix/mic-echo",
      "fix/mic-permission-blocked",
      "",
    ],
  },

  {
    slug: "fix/airpods-mic-not-working",
    updated: "2026-12-04",
    group: "fix",
    tool: "mic",
    nav: "AirPods mic not working",
    blurb: "Fix an AirPods mic that people can’t hear, on iPhone, Mac and Windows.",
    title: "AirPods Mic Not Working on Calls? How to Fix and Test It",
    description:
      "AirPods, AirPods Pro or AirPods 4 mic not working on calls or Discord? Test it here, then fix stem mute, ear detection, the mic setting and app permissions.",
    h1: "AirPods mic not working? Here’s how to fix it",
    lede: "Test your AirPods mic below, then work down the list. Most AirPods mic problems are a blocked mic, a setting or a permission, not a broken AirPod.",
    introTitle: "Test first, then fix the right thing",
    intro: [
      "AirPods don’t have a built-in mic test, so the quickest check is to record yourself. Connect your AirPods, press “Test my mic” above, speak, and then record and play back 5 seconds. The panel shows which microphone the browser is using. If it says AirPods and the meter moves, your AirPods microphone works.",
      "If the meter moves, the AirPods are fine, and any problem is in a particular app or setting. If the meter stays flat, the AirPods are either not selected as the input, or the microphone is blocked or needs a reset.",
    ],
    stepsTitle: "Fix an AirPods mic that isn’t working",
    steps: [
      {
        title: "Test with a recording",
        body: "On an iPhone you can also open the Voice Memos app, record a few seconds with your AirPods in, and play it back. Apple recommends this kind of test to find out whether the problem is your device or one app.",
      },
      {
        title: "Clean the microphone openings",
        body: "Each AirPod has a small microphone opening on the stem or the body. Dust, earwax or lint can muffle it. Gently clean the openings with a dry, soft, lint-free brush or cloth. Don’t use liquids or sharp tools. A blocked microphone is a common cause of muffled sound.",
      },
      {
        title: "Check the microphone setting",
        body: "On an iPhone, open Settings, Bluetooth, tap the “i” next to your AirPods, and look at Microphone. Automatic is best. If it’s set to Always Left or Always Right and you’ve only got the other AirPod in, switch it back to Automatic.",
      },
      {
        title: "Try turning off Automatic Ear Detection",
        body: "In the same AirPods settings, turn off Automatic Ear Detection and test again. If the mic starts working, the sensor was cutting the audio. Turn it back on afterwards if you like. Make sure the AirPods are fully seated in your ears.",
      },
      {
        title: "Check the app’s microphone permission",
        body: "If the mic fails in only one app, open Settings on your iPhone, scroll to that app and switch on Microphone. On a Mac, open System Settings, Privacy & Security, Microphone and allow the app. In a browser, allow the site’s microphone access.",
      },
      {
        title: "Choose AirPods as the input in the app",
        body: "Many apps choose their own mic. In Zoom, Teams, Discord or FaceTime, open the audio settings and select your AirPods as the microphone, not the built-in one. On a Mac, also check System Settings, Sound, Input.",
      },
      {
        title: "Reconnect or reset your AirPods",
        body: "Put the AirPods in their case, close the lid, wait a few seconds and reconnect. If that fails, forget them under Bluetooth settings, then follow Apple’s reset steps, which involve holding the setup button on the case until the light flashes amber and then white. Then pair them again as new. Make sure your iPhone and AirPods are up to date.",
      },
    ],
    guide: [
      {
        heading: "AirPods mic not working on calls",
        body: [
          "If your AirPods work for music but the other person can’t hear you on a call, check these first:",
          "- Muted by the stem: on iOS 17 and later, pressing the stem of AirPods Pro, AirPods (3rd generation) or AirPods 4 during a call mutes your mic, and pressing again unmutes it. It’s easy to do by accident when you adjust an AirPod. Look for the mute icon on the call screen. You can change how it works in your AirPods settings under Call Controls.",
          "- Call audio on the wrong device: during the call, tap the audio button on the call screen and choose your AirPods. If the call is going through the iPhone’s speaker, your voice isn’t going through the AirPods mic either.",
          "- One AirPod in the case: with the Microphone setting on Always Left or Always Right, the mic only works when that AirPod is in your ear. Set it to Automatic.",
          "- Mic mode: in Control Center during a call, Mic Mode can be set to Standard, Voice Isolation or Wide Spectrum. If people say you sound cut off or far away, try Standard.",
        ],
      },
      {
        heading: "AirPods mic not working on Discord",
        body: [
          "- On iPhone: open Settings, scroll to Discord and turn on Microphone. In Discord, check that you aren’t muted in the voice channel.",
          "- On a Windows PC: Windows lists AirPods twice, once for listening and once as a headset with the mic, often named “Headset (AirPods Hands-Free)”. In Discord, open User Settings, Voice & Video, and set Input Device to that headset entry, not Default.",
          "See [Discord mic not working](/fix/discord-mic-not-working) for input sensitivity and the other Discord settings.",
        ],
      },
      {
        heading: "AirPods on a Mac or a Windows PC",
        body: [
          "On a Mac, open System Settings, Sound, Input, and choose your AirPods. On Windows, open Settings, System, Sound, and select the AirPods under Input. On Windows they can show up as a headset entry, and the headset mode used for calls has noticeably lower sound quality than normal listening. That’s a Bluetooth limit, not a fault.",
          "If your AirPods appear as headphones only, with no microphone in the Input list, remove the device in Bluetooth settings and pair it again.",
        ],
      },
      {
        heading: "Why do AirPods sound muffled on calls?",
        body: [
          "When a Bluetooth headset’s mic is active, it switches to a call mode that sends narrower, lower-quality audio in both directions. Everyone hears this on a Bluetooth headset, and it’s the main reason AirPods mics sound worse than a wired headset or a USB mic.",
          "A blocked microphone opening makes it worse. Clean both AirPods and try again before you assume the hardware is faulty.",
        ],
      },
    ],
    faqs: [
      {
        q: "Why can’t people hear me on calls with my AirPods?",
        a: "The most common reasons are an accidental mute from pressing the stem (iOS 17 and later), call audio going to the iPhone instead of the AirPods, or the Microphone setting being on the side whose AirPod is in the case. Check the mute icon on the call screen, pick your AirPods in the call’s audio menu, and set Microphone to Automatic.",
      },
      {
        q: "How do I test my AirPods mic?",
        a: "Connect them, press “Test my mic” on this page, and speak. Check that the panel shows your AirPods as the microphone and that the meter moves. Then record 5 seconds and play it back. On an iPhone, a Voice Memos recording is another good test.",
      },
      {
        q: "Why can’t people hear me on my AirPods?",
        a: "The AirPods may not be selected as the microphone in the app you’re using, the app may not have microphone permission, or the microphone may be blocked by dirt. Check those three, then try the Microphone setting and Automatic Ear Detection in your AirPods settings.",
      },
      {
        q: "Why does my AirPods mic work on some apps but not others?",
        a: "Each app has its own microphone setting and its own permission. Open the failing app’s audio settings, choose the AirPods as the input, and check the app’s microphone permission in your system settings.",
      },
      {
        q: "Do I need both AirPods in for the mic to work?",
        a: "No. One AirPod is enough. The Microphone setting can be Automatic, Always Left or Always Right. If it’s set to a side whose AirPod is in the case, switch it back to Automatic.",
      },
      {
        q: "Is the AirPods mic broken if it still doesn’t work?",
        a: "Not necessarily. First test the AirPods with a different device. If the mic works there, the problem is in your first device’s settings. If it fails everywhere after cleaning and resetting, contact Apple Support, since the AirPod may need repair or replacement.",
      },
    ],
    related: [
      "fix/mic-not-working",
      "mic-test-iphone",
      "mic-test-mac",
      "fix/mic-too-quiet",
      "is-my-mic-working",
      "",
    ],
  },

  {
    slug: "fix/hyperx-mic-not-working",
    updated: "2026-12-04",
    group: "fix",
    tool: "mic",
    nav: "HyperX mic not working",
    blurb: "Fix a HyperX headset mic that’s silent, on Cloud II, Cloud III, Alpha and more.",
    title: "HyperX Cloud 3 & Cloud 2 Mic Not Working? 8 Fixes",
    description:
      "HyperX Cloud 3 or Cloud 2 mic not working? Test it here, then check the mute button, detachable mic, input device, Windows privacy and mic boost.",
    h1: "HyperX Cloud 3 or Cloud 2 mic not working? Here’s the fix",
    lede: "Plug your HyperX headset into your computer and test it below. The result tells you whether the mic is faulty or a setting is in the way.",
    introTitle: "Is it the headset or the settings?",
    intro: [
      "Most HyperX headset mics that “stop working” aren’t broken. The usual causes are a mute switch, a detachable mic that isn’t fully seated, a different device chosen as the input, or a Windows update that changed the microphone privacy settings. The test above separates the two cases quickly. Press “Test my mic”, speak, and check that the panel names your HyperX headset as the microphone. If the meter moves, the headset works and the problem is a setting. If it stays flat, work through the checks below.",
      "These steps apply to the Cloud III (also written Cloud 3), Cloud II (Cloud 2), Cloud Alpha, Cloud Stinger and most other HyperX headsets. Button positions and features differ by model, so check your headset’s manual if something below doesn’t match what you see.",
    ],
    stepsTitle: "Fix a HyperX headset mic that isn’t working",
    steps: [
      {
        title: "Test the headset on this page",
        body: "Connect the headset to a computer, press “Test my mic” above, and speak. Look at the “Your microphone” panel. If it shows your HyperX headset and the meter moves, the mic works. If you can’t see your headset in the list, it isn’t connected as a microphone yet.",
      },
      {
        title: "Check every mute control",
        body: "Look for a mute switch on the headset, on the in-line remote or on the USB control box, and make sure it isn’t in the mute position. On the wired Cloud III, press the mic mute button to toggle mute, where the LED on means muted. Also check that the mic isn’t muted inside the app you’re using.",
      },
      {
        title: "Push the detachable mic and cable in fully",
        body: "Many HyperX headsets have a detachable boom mic and a detachable cable. If either isn’t pushed in all the way, the mic can fail or crackle. HyperX advises pushing the cable firmly into the ear cup until it’s fully seated, with no gap or grey part of the plug showing. Do the same with the boom mic, and make sure it’s pointing toward your mouth.",
      },
      {
        title: "Use the right connection",
        body: "A 3.5 mm headset on a PC either needs a combined headset jack or the splitter cable with separate mic and headphone plugs. Plugging a headset with one plug into a headphone-only jack gives you sound but no mic. For USB models, try a different USB port directly on the computer, not a hub. On wireless models, check the dongle is connected and the headset is paired.",
      },
      {
        title: "Select the headset as the default input",
        body: "On Windows 11, open Settings, System, Sound, and under Input choose your HyperX headset. On older versions, open the Sound control panel, go to the Recording tab, right-click your headset, and choose Set as Default Device. On a Mac, open System Settings, Sound, Input and pick the headset. In Discord, Zoom or a game, also choose it in that app’s audio settings.",
      },
      {
        title: "Check Windows microphone privacy",
        body: "A Windows update can switch microphone access off. Open Settings, Privacy & security, Microphone, and turn on Microphone access and “Let desktop apps access your microphone”. On a Mac, open Privacy & Security, Microphone and allow your app.",
      },
      {
        title: "Set the input volume and check mic boost",
        body: "In the same Sound settings, open your HyperX microphone’s properties and make sure the input volume is up. If the mic sounds noisy or hissy, the Windows microphone boost can be set too high, so lower it. If it sounds too quiet instead, raise the volume gently.",
      },
      {
        title: "Update drivers and the headset’s software",
        body: "If the mic stopped after a Windows update, check your computer or motherboard maker for the latest audio driver, or use Update driver in Device Manager. HyperX’s NGENUITY software and firmware updates cover supported models. On some wireless models a firmware update can break the connection to the dongle, so re-pair the headset to it.",
      },
    ],
    guide: [
      {
        heading: "HyperX Cloud III (Cloud 3) mic not working",
        body: [
          "The Cloud III has a detachable boom mic and a mic mute button on the ear cup with an LED. On the wired Cloud III, the LED is on when the mic is muted. So if the light is on, press the button once and test again. Then push the boom mic firmly into its jack until no gap shows, since a half-seated mic is the most common cause of a silent Cloud III.",
          "- Mute button not working: first look at the LED. If it changes when you press the button but people still can’t hear you, the headset is fine and you’re muted somewhere else, in the app, in Windows or on a controller. If the LED never changes, try the other connection, USB or 3.5 mm, to see whether one of them works, then contact HyperX support.",
          "- Microphone not detected: over USB, the Cloud III should appear as its own device under Input in Sound settings. If it doesn’t, try another USB port directly on the computer, not a hub, and reconnect any adapter firmly. Over 3.5 mm, it shares the computer’s headset jack, so a headphone-only jack gives you sound but no mic.",
          "- Wired Cloud III on a PC: with a single 3.5 mm plug and a desktop PC that has separate pink and green jacks, you need a splitter, or use a USB connection instead.",
          "- Mic works but not on Discord: the headset is fine. In Discord, open User Settings, then Voice & Video, and set Input Device to the HyperX headset instead of Default. See [Discord mic not working](/fix/discord-mic-not-working) for the other Discord settings.",
          "If you use the Cloud III Wireless, check that the dongle is plugged in and the headset is paired to it, and update it with NGENUITY if HyperX offers a firmware update.",
        ],
      },
      {
        heading: "HyperX Cloud II (Cloud 2) mic not working",
        body: [
          "The Cloud II has a detachable boom mic, and the usual problem is that the mic isn’t pushed fully into the jack on the left ear cup. If your Cloud II has the USB control box, check its mic mute switch too, and make sure Windows has the control box (not the laptop’s internal mic) selected as the input.",
          "If the Cloud II works with one device but not another, test the headset on a second computer. If it fails everywhere after reseating the mic, the mic or cable may need replacing, and HyperX support can help with that.",
        ],
      },
      {
        heading: "HyperX headset mic not working on Windows 11",
        body: [
          "Windows 11 groups the settings into three places: the Privacy & security page, which controls whether apps can use any microphone, the Sound page, which chooses the input and its volume, and Device Manager, which holds the driver. Work through them in that order, and restart the app you’re using after each change.",
        ],
      },
      {
        heading: "HyperX mic not working on PS5, Xbox or a controller",
        body: [
          "On a console, plug the 3.5 mm headset fully into the controller. Then check the controller or console mute, which is the mute button on a DualSense or the mute setting on an Xbox, and check the chat output and input devices in the console’s sound settings. Our [Xbox mic test](/xbox-mic-test) and [PS5 mic test](/ps5-mic-test) pages cover the steps in detail.",
        ],
      },
    ],
    faqs: [
      {
        q: "Why is my HyperX Cloud 3 mic not working?",
        a: "Usually the mic is muted (on the wired Cloud III, the mute LED is on), the boom mic isn’t pushed in all the way, or the headset isn’t selected as the input device. Press the mute button so the LED goes off, reseat the mic, choose the headset under Input in your sound settings, and test it on this page.",
      },
      {
        q: "Why is my HyperX Cloud 2 mic not working?",
        a: "Most often the detachable mic isn’t pushed in fully, a mute switch is on, or the headset isn’t selected as the input device. Reseat the mic, check every mute control, choose the headset in your sound settings, and test it on this page.",
      },
      {
        q: "Why is my HyperX headset mic not working on Windows 11?",
        a: "Check Settings, Privacy & security, Microphone, to be sure apps can use the mic. Then pick your HyperX headset under Input in Settings, System, Sound, and check that it isn’t disabled and the volume isn’t zero. A recent Windows update can switch the privacy setting off.",
      },
      {
        q: "How do I test my HyperX mic?",
        a: "Connect the headset to a computer and press “Test my mic” on this page. If the panel names your headset and the meter moves when you speak, the mic works. Record 5 seconds and play it back to hear how it sounds.",
      },
      {
        q: "My HyperX mic works but sounds quiet or full of static. What should I do?",
        a: "Raise the input volume a little, and lower the microphone boost if the sound is hissy, since a boost that’s too high adds noise. Check that the boom mic is close to your mouth, and reseat it in case it’s loose.",
      },
      {
        q: "How do I know whether my HyperX mic is muted?",
        a: "It depends on the model. Look for a mute switch or button on the headset, the in-line remote or the USB control box. On the wired Cloud III, the mute button’s LED is on when the mic is muted. Also check whether the app you’re using has muted you.",
      },
      {
        q: "Can I use my HyperX mic when it’s connected by wire on a wireless model?",
        a: "It depends on the model. HyperX notes that on some wireless headsets, the wired connection doesn’t carry microphone audio. Use the wireless dongle or the connection your manual says supports the mic.",
      },
    ],
    related: [
      "fix/mic-not-working",
      "fix/mic-too-quiet",
      "xbox-mic-test",
      "ps5-mic-test",
      "mic-test-windows-11",
      "fix/discord-mic-not-working",
    ],
  },

  {
    slug: "fix/xbox-mic-not-working",
    group: "fix",
    tool: "mic",
    nav: "Xbox mic not working",
    blurb: "Fix an Xbox headset mic nobody can hear in party chat or games.",
    title: "Xbox Mic Not Working? 8 Fixes for Party Chat and Games",
    description:
      "Xbox mic not working? Test your headset here, then check mute, the controller connection, privacy settings, chat mixer and controller updates on Xbox One and Series X|S.",
    h1: "Xbox mic not working? Here’s how to fix it",
    lede: "Test your headset on a computer or phone below first. If the mic works here, the problem is a setting on your Xbox.",
    introTitle: "Headset or console?",
    intro: [
      "When nobody can hear you on Xbox, the headset is usually fine. The common causes are a mute switch, a plug that isn’t fully in, privacy settings that block voice, or controller software that needs an update. The test above tells you which side the problem is on. Plug the headset into a computer or phone and press “Test my mic”. If the meter moves when you speak, the mic works.",
      "The steps below apply to Xbox One, Xbox Series X and Xbox Series S. Menu names shift a little between system updates, so if a label looks different, look for the closest match in the same menu. For a basic check of your mic on the console, see the [Xbox mic test](/xbox-mic-test).",
    ],
    stepsTitle: "Fix an Xbox mic that isn’t working",
    steps: [
      {
        title: "Test the headset off the console",
        body: "Plug the headset into a computer or phone and press “Test my mic” above. If the meter stays flat there too, the headset, its cable or its mic is the problem. Some wireless Xbox headsets only connect to the console, so skip this step for those.",
      },
      {
        title: "Check every mute control",
        body: "Look for a mute switch or button on the headset, on its in-line remote and on any Xbox headset adapter. On many headsets a light shows when the mic is muted. Also open the guide with the Xbox button, go to Party & chats, and check that you haven’t muted yourself there.",
      },
      {
        title: "Push the plug in fully",
        body: "A 3.5 mm plug must go all the way into the controller’s jack. A plug that’s only partly in often gives you game sound with no microphone. Unplug it, push it back in firmly, and try another headset if you have one.",
      },
      {
        title: "Check privacy and voice settings",
        body: "Open Settings, then Account, then Privacy & online safety, and check that you can communicate with voice and text. On a child account, a parent may need to allow voice chat in the Xbox Family Settings app.",
      },
      {
        title: "Check the audio output and chat mixer",
        body: "Open Settings, then General, then Volume & audio output. Make sure party chat output is set to the headset, and check that the headset volume and the chat mixer aren’t set so low that you can’t hear others. Turn up Mic monitoring to hear yourself in the headset.",
      },
      {
        title: "Update the controller",
        body: "Outdated controller software can stop a headset mic working. Open Settings, then Devices & connections, then Accessories, select your controller and check for an update. Keep the controller connected while it updates.",
      },
      {
        title: "Check the game’s voice settings",
        body: "Many games have their own voice chat settings, with options such as open mic, push to talk, or voice chat turned off entirely. If you can talk in a party but not in one game, look in that game’s audio settings.",
      },
      {
        title: "Power cycle the console",
        body: "Hold the power button on the front of the console for about 10 seconds until it turns off, then turn it on again. This fully restarts the console and clears audio glitches that a normal restart may not.",
      },
    ],
    faqs: [
      {
        q: "Why can’t anyone hear me on Xbox?",
        a: "Check the headset’s mute switch, then make sure you haven’t muted yourself in Party & chats. Push the plug fully into the controller, check that voice is allowed under Privacy & online safety, and update the controller under Devices & connections.",
      },
      {
        q: "Why does my Xbox headset work for sound but not the mic?",
        a: "Usually the plug isn’t fully in, the headset’s mic is muted, or voice chat is blocked in privacy settings. Test the headset on a computer on this page. If the mic works there, the problem is on the console.",
      },
      {
        q: "How do I check if my Xbox mic is muted?",
        a: "Look at the headset’s mute switch or light first. Then open the guide with the Xbox button, go to Party & chats and look at the microphone icon next to your gamertag. A crossed-out mic means you’re muted.",
      },
      {
        q: "My Xbox mic stopped working after an update. What should I do?",
        a: "Update the controller under Settings, Devices & connections, Accessories, then power cycle the console by holding the power button for about 10 seconds. Reconnect the headset afterwards.",
      },
      {
        q: "How do I test my mic on Xbox?",
        a: "Start a party chat by yourself and watch the indicator next to your gamertag when you speak, or turn up Mic monitoring to hear yourself. The Xbox mic test page covers both.",
      },
    ],
    related: [
      "xbox-mic-test",
      "fix/ps5-mic-not-working",
      "fix/hyperx-mic-not-working",
      "fix/razer-mic-not-working",
      "fix/mic-not-working",
      "fix/hear-my-mic-in-headphones",
    ],
  },

  {
    slug: "fix/ps5-mic-not-working",
    group: "fix",
    tool: "mic",
    nav: "PS5 mic not working",
    blurb: "Fix a PS5 headset or controller mic nobody can hear.",
    title: "PS5 Mic Not Working? 8 Fixes for Headsets and the DualSense",
    description:
      "PS5 mic not working? Test your headset here, then check the DualSense mute button, input device, mic level, privacy settings and controller updates.",
    h1: "PS5 mic not working? Here’s how to fix it",
    lede: "Test your headset on a computer or phone below first. If the mic works here, the problem is a setting on your PS5.",
    introTitle: "Headset, controller or settings?",
    intro: [
      "When nobody can hear you on PS5, the usual causes are the DualSense mute button, the wrong input device, a mic level that’s too low, or a game’s own voice settings. The test above tells you whether the headset itself works. Plug it into a computer or phone and press “Test my mic”. If the meter moves when you speak, the mic is fine and the problem is on the console.",
      "Menu names change a little between system updates, so if a label looks different, look for the closest match in the same menu. For a basic check of your mic on the console, see the [PS5 mic test](/ps5-mic-test).",
    ],
    stepsTitle: "Fix a PS5 mic that isn’t working",
    steps: [
      {
        title: "Test the headset off the console",
        body: "Plug the headset into a computer or phone and press “Test my mic” above. If the meter stays flat there too, the headset or its cable is the problem. Some wireless headsets only connect to the console, so skip this step for those.",
      },
      {
        title: "Check the DualSense mute button",
        body: "The button under the touchpad on the DualSense lights up orange when your mic is muted. Press it once to unmute. Also check any mute switch on the headset itself.",
      },
      {
        title: "Choose the right input device",
        body: "Open Settings, then Sound, then Microphone, and check the input device. If a headset is connected, make sure it’s selected, not the controller’s built-in mic. If you don’t use a headset, choose the controller’s mic.",
      },
      {
        title: "Raise the microphone level",
        body: "In the same Microphone menu, adjust the microphone level and speak. Watch the meter. If it barely moves, raise the level. A level that’s too low makes you sound silent to others.",
      },
      {
        title: "Check the mic status when you log in",
        body: "In Settings, Sound, Microphone, check the setting for microphone status when you log in. If it’s set to muted, your mic starts muted every time you turn on the console.",
      },
      {
        title: "Check privacy and parental controls",
        body: "Open Settings, then Users and Accounts, then Privacy, and check who can communicate with you. On a child account, a parent may need to allow voice chat in the family settings.",
      },
      {
        title: "Update the controller",
        body: "Outdated controller software can cause mic problems. Open Settings, then Accessories, then Controllers, and update the wireless controller’s device software. Connect the controller with a USB cable while it updates.",
      },
      {
        title: "Check the party and game settings",
        body: "In a party, check that you haven’t muted yourself. In games, look for voice chat options such as open mic or push to talk, or a voice chat setting that’s turned off. If party chat works but one game doesn’t, the game’s settings are the cause.",
      },
    ],
    faqs: [
      {
        q: "Why can’t anyone hear me on PS5?",
        a: "Check the DualSense mute button first, which glows orange when muted. Then check the input device and microphone level under Settings, Sound, Microphone, and make sure you haven’t muted yourself in the party.",
      },
      {
        q: "Why does my headset work for sound but not the mic on PS5?",
        a: "Usually the plug isn’t fully in, the input device is set to the controller’s mic, or the headset’s mic is muted. Push the plug in fully, choose the headset under Settings, Sound, Microphone, and check the headset’s mute switch.",
      },
      {
        q: "Why does my PS5 mic start muted every time?",
        a: "The console has a setting for microphone status when you log in. Open Settings, Sound, Microphone and set it to unmuted.",
      },
      {
        q: "How do I test my mic on PS5?",
        a: "Open Settings, then Sound, then Microphone, and adjust the microphone level while you speak. A meter shows whether the console hears you. The PS5 mic test page covers this step by step.",
      },
      {
        q: "Does a PS5 controller update fix mic problems?",
        a: "Sometimes. Outdated controller software can affect headset audio. Update it under Settings, Accessories, Controllers, with the controller connected by USB.",
      },
    ],
    related: [
      "ps5-mic-test",
      "ps4-mic-test",
      "fix/xbox-mic-not-working",
      "fix/steelseries-mic-not-working",
      "fix/mic-not-working",
      "fix/mic-too-quiet",
    ],
  },

  {
    slug: "fix/razer-mic-not-working",
    group: "fix",
    tool: "mic",
    nav: "Razer mic not working",
    blurb: "Fix a Razer headset mic on Kraken, BlackShark, Barracuda and more.",
    title: "Razer Mic Not Working? 8 Fixes for Kraken, BlackShark and More",
    description:
      "Razer mic not working? Test it here, then check the mute button, the mic boom, default input, Windows privacy and Razer Synapse. Kraken, BlackShark and Barracuda.",
    h1: "Razer mic not working? Here’s how to fix it",
    lede: "Plug your Razer headset into your computer and test it below. The result tells you whether the mic is faulty or a setting is in the way.",
    introTitle: "Is it the headset or the settings?",
    intro: [
      "Most Razer headset mics that seem broken are muted, not fully connected, or not selected as the input. Press “Test my mic” above, speak, and check that the panel names your Razer headset. If the meter moves, the mic works and the problem is a setting in Windows, Razer Synapse or your app. If it stays flat, work through the checks below.",
      "These steps apply to the Kraken, BlackShark, Barracuda and most other Razer headsets. Mic designs differ by model: some are retractable, some detach and some are built in. Check your headset’s manual if something below doesn’t match.",
    ],
    stepsTitle: "Fix a Razer headset mic that isn’t working",
    steps: [
      {
        title: "Test the headset on this page",
        body: "Connect the headset, press “Test my mic” above and speak. If your Razer headset isn’t listed as the microphone, choose it from the Microphone menu. If it isn’t in the list at all, the computer doesn’t see it as a mic yet.",
      },
      {
        title: "Check the mute button and the mic boom",
        body: "Look for a mic mute button or dial on the ear cup or the in-line control. On models with a retractable mic, such as many Kraken headsets, pull the mic out fully. On models with a detachable mic, such as the BlackShark V2, push the mic firmly into its jack.",
      },
      {
        title: "Use the right connection",
        body: "A 3.5 mm headset with one plug needs a combined headset jack. If your PC has separate mic and headphone jacks, use a splitter or the USB sound card that comes with some Razer headsets. For USB and wireless models, try another USB port directly on the computer and check the dongle is connected.",
      },
      {
        title: "Select the headset as the default input",
        body: "On Windows 11, open Settings, System, Sound, and under Input choose your Razer headset. On older versions, open the Sound control panel, go to the Recording tab and set the headset as the default device. On a Mac, choose it in System Settings, Sound, Input.",
      },
      {
        title: "Check Windows microphone privacy",
        body: "Open Settings, Privacy & security, Microphone, and turn on Microphone access and “Let desktop apps access your microphone”. Updates sometimes turn these off.",
      },
      {
        title: "Check the mic settings in Razer Synapse",
        body: "If your headset uses Razer Synapse, open it and check the mic volume, mic mute and any voice enhancement or noise reduction settings. A mic volume of zero or a mute in Synapse silences the mic everywhere. Turning effects off for a moment helps tell whether they’re the cause.",
      },
      {
        title: "Set the volume and mic boost",
        body: "In Windows Sound settings, open your Razer microphone’s properties and check the input volume. If the mic sounds noisy, lower any mic boost. If it sounds quiet, raise the volume a little.",
      },
      {
        title: "Update drivers, Synapse and firmware",
        body: "Update Razer Synapse and check for firmware updates for your headset. If the mic stopped after a Windows update, update your audio driver from Device Manager or your computer maker’s website, then restart.",
      },
    ],
    faqs: [
      {
        q: "Why is my Razer Kraken mic not working?",
        a: "On most Kraken models the mic is retractable, so make sure it’s pulled out fully, and check the mute button on the ear cup. Then choose the Kraken as the input in Windows and test it on this page.",
      },
      {
        q: "Why is my Razer BlackShark V2 mic not working?",
        a: "Push the detachable mic firmly into its jack, and if you use the USB sound card, check that the headset is selected as the input in Windows and that Synapse hasn’t muted or turned down the mic.",
      },
      {
        q: "Does Razer Synapse affect my mic?",
        a: "Yes, for headsets that use it. Synapse can mute the mic, change its volume and add voice effects. Check those settings if the mic works on another computer but not on yours.",
      },
      {
        q: "My Razer mic is very quiet. What can I do?",
        a: "Move the mic closer to your mouth, raise the input volume in Windows and in Synapse, and check that you’re using the headset’s mic rather than a laptop mic. The mic too quiet guide has more fixes.",
      },
    ],
    related: [
      "fix/hyperx-mic-not-working",
      "fix/steelseries-mic-not-working",
      "fix/logitech-mic-not-working",
      "fix/corsair-mic-not-working",
      "fix/mic-too-quiet",
      "mic-test-windows-11",
    ],
  },

  {
    slug: "fix/steelseries-mic-not-working",
    group: "fix",
    tool: "mic",
    nav: "SteelSeries mic not working",
    blurb: "Fix a SteelSeries Arctis mic, including Sonar and Game/Chat device mix-ups.",
    title: "SteelSeries Mic Not Working? Arctis and Arctis Nova Fixes",
    description:
      "SteelSeries Arctis mic not working? Test it here, then check the retractable mic, mute button, Sonar devices, Windows input and SteelSeries GG settings.",
    h1: "SteelSeries mic not working? Here’s how to fix it",
    lede: "Plug in your Arctis headset and test it below. The panel shows which microphone your computer is actually using.",
    introTitle: "Why SteelSeries mics seem to stop working",
    intro: [
      "SteelSeries Arctis headsets have a few causes that other headsets don’t: a retractable mic that has to be pulled out, a mute button with a light on the mic, and SteelSeries Sonar, which adds its own virtual microphone. If Sonar is on and your app uses the wrong device, the mic can look dead even though it works.",
      "Press “Test my mic” above and look at the microphone name in the panel. If the meter moves, the headset works and the problem is a setting. These steps apply to the Arctis, Arctis Nova and most other SteelSeries headsets, but details vary by model.",
    ],
    stepsTitle: "Fix a SteelSeries mic that isn’t working",
    steps: [
      {
        title: "Pull out the mic and check mute",
        body: "On Arctis models with a retractable mic, pull it out fully. Press the mic mute button on the ear cup and watch the mic: on many Arctis models, a light on the mic shows when it’s muted. Make sure it’s unmuted.",
      },
      {
        title: "Test it on this page",
        body: "Press “Test my mic”, choose your SteelSeries headset or the Sonar microphone from the Microphone menu, and speak. Try each SteelSeries entry in the list to see which one moves the meter.",
      },
      {
        title: "Pick the right device when Sonar is on",
        body: "With SteelSeries Sonar turned on, your apps should use the Sonar microphone device, not the headset directly, and Sonar itself should be set to use your headset as its mic. Check both in SteelSeries GG. If you don’t use Sonar, turn it off and choose the headset in Windows and your app.",
      },
      {
        title: "Use the Chat device on older Arctis models",
        body: "Some older Arctis headsets show up as two devices, such as Game and Chat. The microphone belongs to the Chat device. Set it as the input in Windows and in Discord, Zoom or your game.",
      },
      {
        title: "Check the connection",
        body: "For wireless models, check the base station or dongle is connected and the headset is paired. For wired models, push the cable in fully and try another USB port directly on the computer, or the 3.5 mm cable if your model has one.",
      },
      {
        title: "Check Windows input and privacy",
        body: "Open Settings, System, Sound, and choose the right input with a volume that isn’t zero. Then open Privacy & security, Microphone, and turn on Microphone access and access for desktop apps.",
      },
      {
        title: "Update SteelSeries GG and firmware",
        body: "Update SteelSeries GG and install any firmware update it offers for your headset. Restart the computer afterwards so Windows picks up the devices again.",
      },
    ],
    faqs: [
      {
        q: "Why is my SteelSeries Arctis mic not working?",
        a: "Pull out the retractable mic fully and check the mute button, since many Arctis mics show a light when muted. Then make sure Windows and your app use the right device, which is the Sonar microphone if Sonar is on, or the Chat device on some older models.",
      },
      {
        q: "What is SteelSeries Sonar and does it affect my mic?",
        a: "Sonar is the audio software in SteelSeries GG. It adds virtual devices, including a microphone, and processes your voice. When it’s on, apps should use the Sonar microphone, and Sonar should be set to use your headset. A mismatch makes the mic look silent.",
      },
      {
        q: "How do I know if my Arctis mic is muted?",
        a: "On many Arctis models, a light on the end of the mic turns on when it’s muted. Press the mute button on the ear cup to toggle it, and test on this page to confirm.",
      },
      {
        q: "My Arctis mic works on PS5 but not on PC. Why?",
        a: "On PC, the input device and Sonar settings decide which mic is used. Check Windows Sound settings, your app’s input and SteelSeries GG. Choosing the Chat or Sonar microphone device usually fixes it.",
      },
    ],
    related: [
      "fix/razer-mic-not-working",
      "fix/hyperx-mic-not-working",
      "fix/corsair-mic-not-working",
      "fix/ps5-mic-not-working",
      "fix/discord-mic-not-working",
      "mic-test-windows-11",
    ],
  },

  {
    slug: "fix/logitech-mic-not-working",
    group: "fix",
    tool: "mic",
    nav: "Logitech mic not working",
    blurb: "Fix a Logitech G headset mic, including G HUB and Blue VO!CE settings.",
    title: "Logitech Mic Not Working? Fixes for G Pro, G733, G435 and More",
    description:
      "Logitech headset mic not working? Test it here, then check the mute button, detachable mic, default input, Windows privacy and Logitech G HUB settings.",
    h1: "Logitech mic not working? Here’s how to fix it",
    lede: "Connect your Logitech headset and test it below. The result tells you whether the mic is faulty or a setting is in the way.",
    introTitle: "Is it the headset or the settings?",
    intro: [
      "Most Logitech headset mics that stop working are muted, not fully plugged in, or not chosen as the input device. Logitech G HUB can also change the mic’s volume and effects. Press “Test my mic” above and check that the panel names your Logitech headset. If the meter moves, the mic works and the problem is a setting.",
      "These steps apply to Logitech G headsets such as the G Pro X, G733, G535 and G435, and to most other Logitech headsets. Some models, such as the G435, use built-in microphones instead of a boom mic, so details vary by model.",
    ],
    stepsTitle: "Fix a Logitech headset mic that isn’t working",
    steps: [
      {
        title: "Test the headset on this page",
        body: "Connect the headset, press “Test my mic” and speak. Choose the Logitech headset in the Microphone menu if a different mic is selected. If it isn’t listed, the computer doesn’t see it as a microphone yet.",
      },
      {
        title: "Check the mute button and mic",
        body: "Press the mic mute button on the ear cup and listen for a tone or check for a light, depending on the model. On models with a detachable mic, such as the G Pro X and G733, push the mic firmly into its jack. Some models mute when you flip the boom up.",
      },
      {
        title: "Check the connection",
        body: "For LIGHTSPEED wireless models, plug the receiver directly into the computer, not a hub, and check the headset is charged and on. For Bluetooth, connect as a headset, not just headphones. For USB, try another port.",
      },
      {
        title: "Select the headset as the default input",
        body: "On Windows 11, open Settings, System, Sound, and choose the Logitech headset under Input. On a Mac, use System Settings, Sound, Input. In Discord, Zoom or your game, choose it in the app’s audio settings too.",
      },
      {
        title: "Check Windows microphone privacy",
        body: "Open Settings, Privacy & security, Microphone, and turn on Microphone access and “Let desktop apps access your microphone”.",
      },
      {
        title: "Check the mic in Logitech G HUB",
        body: "Open G HUB, select your headset and look at the microphone settings. Make sure the mic isn’t muted and the volume isn’t at zero. If you use Blue VO!CE or other mic effects, turn them off briefly to see whether they’re the cause.",
      },
      {
        title: "Update G HUB and firmware",
        body: "Update G HUB and install any firmware it offers for the headset and receiver. Then unplug the headset or receiver, plug it back in and restart your app.",
      },
    ],
    faqs: [
      {
        q: "Why is my Logitech G Pro X mic not working?",
        a: "Push the detachable mic fully into its jack, check the mute control, and choose the headset as the input in Windows. If you use the USB adapter, check the mic settings and Blue VO!CE in G HUB too.",
      },
      {
        q: "Why is my Logitech G733 mic not working?",
        a: "Push the detachable mic in firmly, press the mic mute button to make sure it’s unmuted, and plug the LIGHTSPEED receiver directly into the computer. Then check G HUB’s mic volume and the Windows input device.",
      },
      {
        q: "Does Logitech G HUB affect my mic?",
        a: "Yes. G HUB can mute the mic, change its volume and apply Blue VO!CE effects. Check those settings if the mic works on another computer but not on yours.",
      },
      {
        q: "Where is the mic on the Logitech G435?",
        a: "The G435 has no boom mic. It uses built-in microphones in the headset, so speak normally and check that the headset is selected as the input. Built-in mics pick up more room noise than a boom mic.",
      },
    ],
    related: [
      "fix/razer-mic-not-working",
      "fix/corsair-mic-not-working",
      "fix/hyperx-mic-not-working",
      "fix/blue-yeti-not-working",
      "fix/mic-too-quiet",
      "mic-test-windows-11",
    ],
  },

  {
    slug: "fix/corsair-mic-not-working",
    group: "fix",
    tool: "mic",
    nav: "Corsair mic not working",
    blurb: "Fix a Corsair headset mic on HS80, Virtuoso, Void and more.",
    title: "Corsair Mic Not Working? Fixes for HS80, Virtuoso and More",
    description:
      "Corsair headset mic not working? Test it here, then check flip-to-mute, the detachable mic, default input, Windows privacy and Corsair iCUE settings.",
    h1: "Corsair mic not working? Here’s how to fix it",
    lede: "Connect your Corsair headset and test it below. The result tells you whether the mic is faulty or a setting is in the way.",
    introTitle: "Is it the headset or the settings?",
    intro: [
      "Corsair headset mics that seem broken are usually muted, not fully connected, or not chosen as the input. Several Corsair models mute the mic when you flip the boom up, which is easy to forget. Press “Test my mic” above and check that the panel names your Corsair headset. If the meter moves, the mic works and the problem is a setting.",
      "These steps apply to the HS series, Virtuoso, Void and most other Corsair headsets, but mic designs and buttons vary by model. Check your headset’s manual if something below doesn’t match.",
    ],
    stepsTitle: "Fix a Corsair headset mic that isn’t working",
    steps: [
      {
        title: "Lower the boom and check mute",
        body: "On models with flip-to-mute, such as many HS headsets, the mic is muted while the boom is up, so lower it toward your mouth. Check any mic mute button on the ear cup as well. On models with a detachable mic, such as the Virtuoso, push the mic firmly into its jack.",
      },
      {
        title: "Test the headset on this page",
        body: "Press “Test my mic” and speak. If a different mic is selected, choose your Corsair headset from the Microphone menu. If the headset isn’t listed, the computer doesn’t see it as a microphone yet.",
      },
      {
        title: "Check the connection",
        body: "For wireless models, plug the USB receiver directly into the computer and check the headset is paired and charged. For 3.5 mm models, use a combined headset jack or a splitter. For USB models, try another port.",
      },
      {
        title: "Select the headset as the default input",
        body: "On Windows 11, open Settings, System, Sound, and choose the Corsair headset under Input. On a Mac, use System Settings, Sound, Input. Choose it in your app’s audio settings too.",
      },
      {
        title: "Check Windows microphone privacy",
        body: "Open Settings, Privacy & security, Microphone, and turn on Microphone access and “Let desktop apps access your microphone”.",
      },
      {
        title: "Check the mic in Corsair iCUE",
        body: "Open iCUE, select the headset and check the microphone level, mute and any mic effects. Turn effects off for a moment to see if they’re the cause. Sidetone settings in iCUE control how much of your voice you hear, not what others hear.",
      },
      {
        title: "Update iCUE and firmware",
        body: "Update iCUE and install any firmware update for the headset and receiver. Restart the computer afterwards, and reconnect the headset.",
      },
    ],
    faqs: [
      {
        q: "Why is my Corsair HS80 mic not working?",
        a: "The HS80 uses flip-to-mute, so the mic is muted while the boom is raised. Lower it fully, then check that the HS80 is selected as the input in Windows and that iCUE hasn’t muted or turned down the mic.",
      },
      {
        q: "Why is my Corsair Virtuoso mic not working?",
        a: "Push the detachable mic firmly into its jack, check the mute button, and choose the Virtuoso as the input device. For wireless use, plug the receiver directly into the computer.",
      },
      {
        q: "Does Corsair iCUE affect my mic?",
        a: "Yes. iCUE can change the mic level, mute it and apply effects. If the mic works on another computer but not on yours, check iCUE’s microphone settings.",
      },
      {
        q: "How can I hear myself in my Corsair headset?",
        a: "Turn up sidetone in iCUE, which feeds a little of your voice back into the headset. You can also use the hear yourself live switch on this page for a quick check.",
      },
    ],
    related: [
      "fix/logitech-mic-not-working",
      "fix/razer-mic-not-working",
      "fix/steelseries-mic-not-working",
      "fix/hear-my-mic-in-headphones",
      "fix/mic-not-working",
      "mic-test-windows-11",
    ],
  },

  {
    slug: "fix/blue-yeti-not-working",
    group: "fix",
    tool: "mic",
    nav: "Blue Yeti not working",
    blurb: "Fix a Blue Yeti that’s silent, muted, quiet or picking up the wrong side.",
    title: "Blue Yeti Not Working? Fixes for No Sound, Muting and Low Volume",
    description:
      "Blue Yeti not working? Test it here, then check the mute button, gain knob, pickup pattern, the side you speak into, USB connection and Windows input settings.",
    h1: "Blue Yeti not working? Here’s how to fix it",
    lede: "Plug in your Yeti and test it below. The meter shows straight away whether it’s picking up your voice.",
    introTitle: "The Yeti’s most common problems",
    intro: [
      "The Blue Yeti is a USB microphone with its own controls, and most problems come from those controls rather than a fault. The mute button, the gain knob and the pickup pattern can all make the Yeti sound silent or quiet. Many people also speak into the top of the mic, but the Yeti picks up best from the front, the side with the logo and the mute button.",
      "Press “Test my mic” above, choose the Yeti from the Microphone menu if needed, and speak into the front. If the meter moves, the mic works, and the steps below help you get the sound right.",
    ],
    stepsTitle: "Fix a Blue Yeti that isn’t working",
    steps: [
      {
        title: "Check the mute button",
        body: "The button on the front of the Yeti shows a steady red light when the mic is live and a flashing red light when it’s muted. Press it once to unmute.",
      },
      {
        title: "Speak into the front, not the top",
        body: "The Yeti is a side-address microphone. Point the front, with the logo and mute button, toward your mouth, and speak from about a hand’s width away. Speaking into the top makes you sound distant and quiet.",
      },
      {
        title: "Set the pickup pattern to cardioid",
        body: "The pattern knob on the back chooses how the Yeti picks up sound. For one person speaking, use cardioid, shown by the heart-shaped symbol. Other patterns pick up more of the room or the back of the mic, which can make you sound faint.",
      },
      {
        title: "Turn up the gain",
        body: "The gain knob on the back sets the mic’s sensitivity. If the meter barely moves, turn it up. If it hits the top and sounds distorted, turn it down. Start around the middle.",
      },
      {
        title: "Check the USB connection",
        body: "Plug the Yeti directly into the computer, not into a hub or a front panel port, and try another port and cable if the light doesn’t turn on. If the light is off, the Yeti isn’t getting power.",
      },
      {
        title: "Select the Yeti as the input",
        body: "On Windows 11, open Settings, System, Sound, and choose the Yeti under Input with the volume up. On a Mac, use System Settings, Sound, Input. Then choose the Yeti in your app’s audio settings, since apps don’t always follow the default.",
      },
      {
        title: "Check privacy and the software",
        body: "On Windows, open Settings, Privacy & security, Microphone, and allow microphone access for apps. If you use Logitech G HUB with your Yeti, check that the mic isn’t muted there and turn off Blue VO!CE effects briefly to see if they’re the cause.",
      },
    ],
    faqs: [
      {
        q: "Why is my Blue Yeti not picking up my voice?",
        a: "Check that the mute light is steady, not flashing. Then speak into the front of the mic, set the pattern to cardioid and turn up the gain. Finally, make sure the Yeti is selected as the input on your computer and in your app.",
      },
      {
        q: "Why is my Blue Yeti so quiet?",
        a: "Usually you’re speaking into the top, the gain is low, or the pattern isn’t cardioid. Turn the front of the mic toward your mouth, move a little closer and raise the gain knob on the back.",
      },
      {
        q: "What does the flashing red light on my Yeti mean?",
        a: "A flashing red light means the Yeti is muted. Press the button on the front once and the light turns steady when the mic is live.",
      },
      {
        q: "Why can I hear myself through my Yeti’s headphone jack?",
        a: "The Yeti’s headphone jack plays your mic back to you with no delay, so you can monitor your voice. The volume knob on the front controls the headphone volume.",
      },
      {
        q: "My Yeti isn’t detected by my computer. What should I do?",
        a: "Plug it directly into the computer with a different USB cable and port. If the front light doesn’t turn on, the Yeti isn’t getting power. Try it on another computer to rule out the cable or the mic itself.",
      },
    ],
    related: [
      "fix/mic-too-quiet",
      "fix/logitech-mic-not-working",
      "mic-test-with-playback",
      "fix/mic-echo",
      "mic-test-windows-11",
      "how-to-test-mic-on-pc",
    ],
  },
];
