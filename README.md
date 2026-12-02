# notifyme-with-sound-opencode 🔊📱

An OpenCode plugin that plays your own sound at the end of every assistant reply
and sends a push notification to your phone (via [ntfy](https://ntfy.sh)).

Works with OpenCode 2.x (desktop and TUI), **Windows only**.

## Install (for beginners)

1. Close OpenCode completely.
2. Open the folder `C:\Users\YOUR_NAME\.config\opencode\`
   (if the `opencode` folder does not exist, create it).
3. Download this repository as a ZIP (green **Code** button → **Download ZIP**),
   extract it, and copy the extracted folder into `opencode\plugins\`.
   The folder name does not matter. The result should contain `index.ts`, e.g.:
   `C:\Users\YOUR_NAME\.config\opencode\plugins\notifyme-with-sound-opencode\index.ts`
4. Start OpenCode again.
5. Done! Your sound will play at the end of every reply.

## Add your own sound

Put your own file named `eft.wav` inside the `eft-done-sound` folder
(any standard WAV file works). Without it the plugin stays silent.

## Phone notifications (ntfy, free)

1. Install the **ntfy** app on your phone (Android/iOS).
2. In the app, tap **+** and subscribe to the topic:
   `YOUR-TOPIC-HERE`
3. Done — a push arrives on your phone after every reply.

## Your own topic (so nobody else can read it)

Open `config.json` in the plugin folder and set your topic:

```json
{
  "ntfyTopic": "https://ntfy.sh/MY-SECRET-TOPIC-12345"
}
```

Then subscribe to it in the ntfy app. No restart needed.

## How to change the sound

Replace `eft.wav` inside the plugin folder with your own file (same name).

## How to disable

Delete the plugin folder from `plugins` and restart OpenCode.

## Notes

- Do not rename or move `eft.wav` inside the folder — the plugin looks for it next to itself.
- The plugin uses PowerShell for playback, so it works on Windows only.
- Public ntfy topics are free and need no token; anyone who knows the topic name can read messages,
  so make the topic long and random.