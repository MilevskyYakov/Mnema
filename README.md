<div align="center">

<img src="docs/readme/header.svg" width="100%" alt="Mnema: local-first transcription for macOS"/>

<a href="https://github.com/MilevskyYakov/Mnema/releases/latest"><img src="https://img.shields.io/github/v/release/MilevskyYakov/Mnema?style=for-the-badge&label=download&color=fcee0a&labelColor=0d0b03" alt="Latest release"/></a>
<img src="https://img.shields.io/badge/macOS-Apple_Silicon-00f0ff?style=for-the-badge&logo=apple&logoColor=00f0ff&labelColor=0d0b03" alt="macOS Apple Silicon"/>
<img src="https://img.shields.io/badge/Windows-x64-00f0ff?style=for-the-badge&labelColor=0d0b03" alt="Windows x64"/>
<a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-ff003c?style=for-the-badge&labelColor=0d0b03" alt="MIT"/></a>

</div>

**Mnema turns meeting recordings into a clean, speaker-labelled transcript, without sending audio anywhere.** Drop an audio or video file, and the desktop app transcribes it on your Mac, splits the speakers, writes a short summary and saves the result as Markdown, DOCX, PDF, SRT or JSON.

<img src="docs/screenshots/issue-25/issue-25-after-saved.png" width="100%" alt="Mnema app: a finished transcript with two speakers, saved Markdown and artifacts"/>

## Why

Calls, interviews and voice notes often hold things that should not go to a cloud API. Mnema keeps the whole pipeline local: models are downloaded once, then everything runs offline on Apple Silicon.

## What it does

- **Local speech-to-text.** Whisper large-v3 and NVIDIA Parakeet V3 via ONNX, with a built-in model manager.
- **Speakers.** Automatic diarization; labels appear only when the split is reliable, otherwise you get an honest chronological transcript instead of made-up names.
- **Almost verbatim.** No literary rewriting: only light cleanup of spaces, punctuation and segments, with the raw text kept alongside.
- **Batch and history.** Several files at once, background jobs, retry of a single item, searchable history.
- **Exports.** `md`, `txt`, `docx`, `pdf`, `srt`, `json`, plus a short extractive summary.
- **Native app.** Tauri desktop app that starts its own local backend, sends macOS notifications and updates itself with signed releases.

Input: `mp3`, `wav`, `m4a`, `aac`, `flac`, `ogg`, `mp4`, `mov`, `mkv`, `avi`, `webm`.

## How it works

```text
file ─► ffmpeg normalize ─► ASR ─► alignment ─► diarization ─► speaker merge ─► cleanup ─► summary ─► export
```

Each stage is a separate layer behind a local HTTP API, so a model or backend can be swapped without rewriting the app. The UI never touches the speech pipeline directly.

| Layer | Stack |
|---|---|
| Desktop shell | Tauri v2 (Rust), signed updater |
| UI | React, TypeScript, Vite |
| Backend | Python 3.11, local `http.server` API, CLI |
| Speech | openai-whisper, onnx-asr (Parakeet), Resemblyzer, scikit-learn, librosa, ffmpeg |

## Download

Get the latest build from [Releases](https://github.com/MilevskyYakov/Mnema/releases/latest): `Mnema.app.tar.gz` for macOS Apple Silicon or the `x64-setup.exe` installer for Windows.

Builds are signed for the in-app updater; macOS may still ask you to confirm the first launch in System Settings → Privacy & Security.

Please do not attach private recordings, transcripts or keys to public Issues. See [SECURITY.md](SECURITY.md).

## For developers

The app also ships a CLI (`mnema run | batch | dir | watch | serve`) and a browser dashboard for debugging.

- [Development guide](docs/DEVELOPMENT.md): setup, CLI, packaging and release (in Russian)
- [Test plan](docs/test-plan.md) and [updater runbook](docs/mac-updater.md)
- [Agent instructions](AGENTS.md)

---

<div align="center">

Built by [Yakov Milevsky](https://github.com/MilevskyYakov) together with AI agents · MIT License

</div>
