# Chrome Web Store submission: HearMyMic – Mic & Webcam Test

Files in this folder:
- `hearmymic-extension-1.1.0.zip`: upload this as the package
- `screenshot-1.png` … `screenshot-4.png`: screenshots (1280×800), upload all four in order
- `TRANSLATIONS.md`: the description in 7 more languages
- `promo-small-440x280.png`: small promo tile
- Store icon (128×128): use `../extension/icons/icon128.png`

## 1. One-time setup (about 10 minutes)
1. Go to https://chrome.google.com/webstore/devconsole and sign in with the Google account you want to own the extension (hearmymicsupport@gmail.com fits best).
2. Pay the one-time **$5** registration fee.
3. Fill in the developer profile: publisher name **HearMyMic**, contact email, and verify the email.
4. **Trader / non-trader declaration (EU):** a free extension with no payments usually means *non-trader*. You run ads on the website, though, so read Google's description of each option and choose the one that fits you.

## 2. Upload
Click **New item**, then upload `hearmymic-extension-1.1.0.zip`.

The package already contains the extension's name and short summary in 8 languages, so Chrome shows them in each user's language automatically.

## 3. Store listing tab

**Name** (taken from the package): HearMyMic – Mic & Webcam Test

**Summary** (taken from the package): Check your microphone, webcam and speakers in one click. Live mic meter, record and play back, camera preview. Nothing is uploaded.

**Description** (paste this):

```
Is your microphone working before that call, class or stream? Click the HearMyMic icon and find out in a second.

WHAT IT DOES
Mic, Camera and Speakers tabs, right inside the popup:
• Live mic level meter that tells you "Your mic is working", or warns you if the sound is too loud
• Pick any microphone connected to your computer and switch between them
• Record 5 seconds and play it back, to hear how you sound
• "Hear myself" mode to listen to your own mic (headphones recommended)
• Microphone details: sample rate, channels, echo cancellation, noise suppression and auto gain
• Webcam preview with the camera's resolution and frame rate
• Left / right speaker and headphone test
• Keyboard shortcut: Alt+Shift+M (⌥⇧M on a Mac) opens it instantly
• Plug in a headset and it switches to it automatically

PRIVATE BY DESIGN
• Everything runs inside your browser. Audio and video are never uploaded.
• Recordings exist only until you close the page.
• No account, no tracking, no ads in the extension.
• Chrome only asks for microphone or camera access when you start a test. The first time, a tab opens once to ask (Chrome can't show its prompt inside a popup); after that, everything runs in the popup.
• Light and dark mode.

WHEN SOMETHING IS WRONG
If the mic is blocked, missing or used by another app, the extension tells you which one it is. If you blocked access by mistake, one button opens the right Chrome settings page, and step-by-step fixes are a click away on hearmymic.com.

Works on Windows, macOS, Linux and ChromeOS.
```

**Category:** Tools
**Language:** English
**Graphic assets:** store icon 128×128, the 4 screenshots, small promo tile 440×280. Leave the marquee tile empty.

**Other languages:** in the listing, use the language dropdown (top of the Store listing tab) to add German, Spanish, French, Italian, Japanese, Korean and Portuguese (Brazil), and paste each description from `TRANSLATIONS.md`. The same screenshots work for every language.
**Official URL / Homepage URL:** https://hearmymic.com
**Support URL:** https://hearmymic.com/contact

## 4. Privacy tab

**Single purpose description:**
```
Test the user's microphone, webcam and speakers: show a live input level, record and play back a short clip locally, preview the camera and play left/right test tones.
```

**Permission justifications:** the extension requests **no** permissions in its manifest, so there's nothing to justify. Chrome asks for microphone or camera access only when the user starts a test.

**Remote code:** No, I am not using remote code. (All JavaScript is inside the package.)

**Data usage:** tick **none** of the data types. Audio and video are processed locally and never collected or sent anywhere. Then tick all three certifications:
- I do not sell or transfer user data to third parties…
- I do not use or transfer user data for purposes unrelated to my item's single purpose
- I do not use or transfer user data to determine creditworthiness or for lending purposes

**Privacy policy URL:** https://hearmymic.com/privacy

## 5. Distribution tab
- Visibility: **Public**
- Regions: **All regions**
- Price: Free

## 6. Submit
Click **Submit for review**. Reviews usually take a few days, sometimes up to 2–3 weeks for a new developer account. Google emails you the result.

## After it's approved
- Add the Chrome Web Store link to the website (footer and mic test page). Wait until after 26 Dec for this.
- Publish the same zip to **Microsoft Edge Add-ons** (free: https://partner.microsoft.com/dashboard/microsoftedge). It works without changes.
- Visits from the extension show up in Google Analytics as source `chrome-extension`.

## Updating later
Change `"version"` in `extension/manifest.json` (for example 1.1.1), zip the folder again, and upload it under **Package → Upload new package**.
