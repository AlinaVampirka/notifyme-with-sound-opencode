import { Plugin } from "@opencode/plugin"
import { execFile } from "node:child_process"
import { unlink, readFile } from "node:fs/promises"
import { openSync, closeSync } from "node:fs"
import { fileURLToPath } from "node:url"

const SOUND_FILE = fileURLToPath(new URL("./eft.wav", import.meta.url))
const CONFIG_FILE = fileURLToPath(new URL("./config.json", import.meta.url))
const LOCK_FILE = fileURLToPath(new URL("./eft-done-sound.lock", import.meta.url))
const DEFAULT_TOPIC = "https://ntfy.sh/opencode-a75b12c47e71"

async function getTopic(): Promise<string> {
  try {
    const raw = await readFile(CONFIG_FILE, "utf8")
    const config = JSON.parse(raw)
    if (typeof config.ntfyTopic === "string" && config.ntfyTopic.trim()) return config.ntfyTopic.trim()
  } catch {}
  return DEFAULT_TOPIC
}

/** Atomic cross-instance lock: only the first caller gets true. */
function tryLock(): boolean {
  try {
    closeSync(openSync(LOCK_FILE, "wx"))
    return true
  } catch {
    return false
  }
}

export default Plugin.define({
  id: "eft-done-sound",
  async setup(ctx) {
    // Clear a stale lock left by a crashed previous run
    await unlink(LOCK_FILE).catch(() => {})
    const topic = await getTopic()
    const controller = new AbortController()

    void (async () => {
      for await (const event of ctx.event.subscribe({
        signal: controller.signal,
        types: ["session.execution.succeeded"],
      })) {
        try {
          if (!tryLock()) continue

          execFile(
            "powershell.exe",
            ["-NoLogo", "-NoProfile", "-NonInteractive", "-Command", `(New-Object Media.SoundPlayer '${SOUND_FILE}').PlaySync()`],
            { windowsHide: true },
            () => {},
          )

          void fetch(topic, {
            method: "POST",
            body: "OpenCode: задача выполнена ✅",
            headers: { Title: "OpenCode" },
          }).catch(() => {})

          // Release the lock after 1.5s (sound duration window)
          setTimeout(() => void unlink(LOCK_FILE).catch(() => {}), 1500)
        } catch {}
      }
    })().catch(() => {})

    return () => controller.abort()
  },
})