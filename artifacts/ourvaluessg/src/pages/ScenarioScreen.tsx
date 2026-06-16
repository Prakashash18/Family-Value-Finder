import { useRef, useState } from "react";
import { useLocation } from "wouter";
import { scenarios } from "../data/scenarios";
import { useSession } from "../context/SessionContext";
import { useT, useLang } from "../context/LangContext";
import { Button } from "../components/Button";

type OnRamp = "paste" | "upload" | null;

export function ScenarioScreen() {
  const [, setLocation] = useLocation();
  const { setScenario, setPendingCustomInput } = useSession();
  const t = useT();
  const { lang } = useLang();

  const [onRamp, setOnRamp] = useState<OnRamp>(null);
  const [pasteText, setPasteText] = useState("");
  const [fileName, setFileName] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  function pickBuiltIn(id: string) {
    setScenario(id);
    setLocation("/play/parent");
  }

  function openOnRamp(mode: OnRamp) {
    setOnRamp((prev) => (prev === mode ? null : mode));
    setPasteText("");
    setFileName(null);
  }

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (file) setFileName(file.name);
  }

  function submitPaste() {
    if (!pasteText.trim()) return;
    setPendingCustomInput(pasteText.trim(), "text");
    setLocation("/custom/check");
  }

  function submitUpload() {
    if (!fileName) return;
    // TODO: replace with real OCR — pass image data to safetyCheck
    setPendingCustomInput(fileName, "image");
    setLocation("/custom/check");
  }

  return (
    <div className="flex-1 flex flex-col overflow-y-auto py-2">
      <p className="font-sans text-xs uppercase tracking-widest text-foreground/40 mb-2">
        {t.scenario.label}
      </p>
      <h1 className="font-serif text-3xl text-foreground mb-8 leading-tight">
        {t.scenario.heading}
      </h1>

      <div className="flex flex-col gap-4">
        {scenarios.map((scenario, i) => (
          <button
            key={scenario.id}
            data-testid={`scenario-card-${scenario.id}`}
            onClick={() => pickBuiltIn(scenario.id)}
            className="w-full text-left bg-card text-card-foreground rounded-[24px] soft-shadow p-6 flex flex-col gap-2 active:scale-[0.98] transition-transform"
          >
            <span className="font-sans text-xs uppercase tracking-widest text-muted-foreground">
              {t.scenario.scenarioN(i + 1)}
            </span>
            <span className="font-serif text-xl text-card-foreground leading-snug">
              {lang === "zh" ? scenario.titleZh : scenario.title}
            </span>
            <span className="font-sans text-sm text-muted-foreground leading-relaxed line-clamp-2">
              {lang === "zh" ? scenario.setupZh : scenario.setup}
            </span>
          </button>
        ))}
      </div>

      {/* On-ramp divider */}
      <div className="flex items-center gap-3 my-6">
        <div className="flex-1 h-[1px] bg-foreground/10" />
        <span className="font-sans text-xs uppercase tracking-widest text-foreground/30">
          {t.customInput.divider}
        </span>
        <div className="flex-1 h-[1px] bg-foreground/10" />
      </div>

      {/* Two on-ramp buttons */}
      <div className="flex flex-col gap-3">
        {/* Paste on-ramp */}
        <button
          data-testid="onramp-paste"
          onClick={() => openOnRamp("paste")}
          className={[
            "w-full text-left rounded-[20px] border-2 px-5 py-4 font-sans text-sm transition-all active:scale-[0.98]",
            onRamp === "paste"
              ? "border-primary text-primary bg-card soft-shadow"
              : "border-foreground/15 text-foreground/60 hover:border-foreground/30 hover:text-foreground/80",
          ].join(" ")}
        >
          <span className="font-semibold">{t.customInput.pasteLabel}</span>
        </button>

        {onRamp === "paste" && (
          <div className="flex flex-col gap-3 px-1">
            <textarea
              data-testid="paste-input"
              rows={4}
              value={pasteText}
              onChange={(e) => setPasteText(e.target.value)}
              placeholder={t.customInput.pastePrompt}
              autoFocus
              className={[
                "w-full bg-card text-card-foreground font-sans text-sm leading-relaxed",
                "rounded-[16px] px-4 py-3 resize-none outline-none soft-shadow",
                "placeholder:text-muted-foreground/40",
                "border-2 border-transparent focus:border-primary/50 transition-colors",
              ].join(" ")}
            />
            <Button
              variant="primary"
              fullWidth
              disabled={!pasteText.trim()}
              onClick={submitPaste}
              data-testid="button-submit-paste"
            >
              {t.customInput.submit}
            </Button>
          </div>
        )}

        {/* Upload on-ramp */}
        <button
          data-testid="onramp-upload"
          onClick={() => openOnRamp("upload")}
          className={[
            "w-full text-left rounded-[20px] border-2 px-5 py-4 font-sans text-sm transition-all active:scale-[0.98]",
            onRamp === "upload"
              ? "border-primary text-primary bg-card soft-shadow"
              : "border-foreground/15 text-foreground/60 hover:border-foreground/30 hover:text-foreground/80",
          ].join(" ")}
        >
          <span className="font-semibold">{t.customInput.uploadLabel}</span>
        </button>

        {onRamp === "upload" && (
          <div className="flex flex-col gap-3 px-1">
            <p className="font-sans text-xs text-foreground/50 leading-relaxed">
              {t.customInput.uploadHint}
            </p>
            <div className="flex items-center gap-3">
              <button
                onClick={() => fileInputRef.current?.click()}
                className="shrink-0 font-sans text-sm font-semibold px-4 py-2 rounded-full border-2 border-primary text-primary hover:bg-primary/10 transition-colors"
                data-testid="button-choose-file"
              >
                {t.customInput.chooseFile}
              </button>
              <span className="font-sans text-sm text-foreground/50 truncate">
                {fileName ?? t.customInput.noFileChosen}
              </span>
            </div>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleFileChange}
              data-testid="file-input"
            />
            <Button
              variant="primary"
              fullWidth
              disabled={!fileName}
              onClick={submitUpload}
              data-testid="button-submit-upload"
            >
              {t.customInput.submit}
            </Button>
          </div>
        )}
      </div>

      <div className="mt-8">
        <button
          data-testid="button-back"
          onClick={() => setLocation("/")}
          className="font-sans text-sm text-foreground/40 hover:text-foreground/60 transition-colors"
        >
          {t.nav.back}
        </button>
      </div>
    </div>
  );
}
