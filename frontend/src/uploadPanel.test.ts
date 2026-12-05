import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import {
  filenameFromPath,
  isSupportedMediaFile,
  UPLOAD_UNSUPPORTED_MEDIA_MESSAGE,
  UploadPanel
} from "./components/UploadPanel";

function renderUploadPanel(notice: string | null): string {
  const noop = () => undefined;
  return renderToStaticMarkup(createElement(UploadPanel, {
    batchFilenames: [],
    canSubmitJob: true,
    isSubmitting: false,
    isDragActive: false,
    isTauri: true,
    mediaFilename: "meeting.webm",
    notice,
    outputDirectory: "/Users/demo/Missing",
    selectedModelIsReady: true,
    selectedModelStatusText: "Модель готова",
    selectedModelTitle: "GigaAM v3",
    title: "Call",
    uploadError: null,
    onChooseFiles: noop,
    onChooseOutputDirectory: noop,
    onClearSelection: noop,
    onFilesSelected: noop,
    onOpenSettings: noop,
    onSubmitJob: noop,
    onTitleChange: noop
  }));
}

describe("upload file validation", () => {
  it("accepts the backend-supported audio and video extensions even without a MIME type", () => {
    for (const name of ["meeting.mp3", "call.WAV", "voice.m4a", "clip.aac", "recording.flac", "audio.ogg"]) {
      expect(isSupportedMediaFile({ name, type: "" }), name).toBe(true);
    }

    for (const name of ["demo.mp4", "phone.MOV", "capture.mkv", "camera.avi", "screen.webm"]) {
      expect(isSupportedMediaFile({ name, type: "" }), name).toBe(true);
    }
  });

  it("accepts browser-provided audio/video MIME types", () => {
    expect(isSupportedMediaFile({ name: "blob", type: "audio/webm" })).toBe(true);
    expect(isSupportedMediaFile({ name: "recording", type: "video/quicktime" })).toBe(true);
  });

  it("rejects unsupported files and folder-like drops", () => {
    expect(isSupportedMediaFile({ name: "notes.txt", type: "text/plain" })).toBe(false);
    expect(isSupportedMediaFile({ name: "Photos", type: "" })).toBe(false);
    expect(UPLOAD_UNSUPPORTED_MEDIA_MESSAGE).toBe(
      "Этот тип файла не поддерживается. Выберите аудио или видео файл."
    );
  });

  it("keeps native path names portable across path separators", () => {
    expect(filenameFromPath("/Users/demo/meeting.m4a")).toBe("meeting.m4a");
    expect(filenameFromPath("C:\\Recordings\\call.mov")).toBe("call.mov");
  });
});

describe("upload panel start errors", () => {
  it("shows a failed start reason on the new transcription screen", () => {
    const message = "Папка сохранения не найдена: /Users/demo/Missing. Выберите другую папку.";
    expect(renderUploadPanel(message)).toContain(`<p class="notice" role="alert">${message}</p>`);
  });

  it("renders no notice block when there is nothing to report", () => {
    expect(renderUploadPanel(null)).not.toContain('class="notice"');
  });
});
