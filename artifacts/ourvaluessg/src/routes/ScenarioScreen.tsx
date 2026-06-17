import { useRef, useState } from "react";
import { useLocation } from "wouter";
import { scenarios } from "../data/scenarios";
import { scenarioImages } from "../data/scenarioImages";
import { getTodaysScenario } from "../services/engine";
import { useSession } from "../context/SessionContext";
import { useT, useLang } from "../context/LangContext";
import { Button } from "../components/Button";
import { ImagePlaceholder } from "../components/ImagePlaceholder";

export function ScenarioScreen() {
  const [, setLocation] = useLocation();
  const { setScenario, setPendingCustomInput } = useSession();
  const t = useT();
  const { lang } = useLang();

  const featured = getTodaysScenario();
  const others = scenarios.filter((s) => s.id !== featured.id);

  const [showAddOwn, setShowAddOwn] = useState(false);
  const [pasteText, setPasteText] = useState("");
  const [fileName, setFileName] = useState<string | null>(null);
  const [addOwnMode, setAddOwnMode] = useState<"paste" | "upload" | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  function start(id: string) {
    setScenario(id);
    setLocation("/play/parent");
  }

  function submitPaste() {
    if (!pasteText.trim()) return;
    setPendingCustomInput(pasteText.trim(), "text");
    setLocation("/custom/check");
  }

  function submitUpload() {
    if (!fileName) return;
    setPendingCustomInput(fileName, "image");
    setLocation("/custom/check");
  }

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (file) setFileName(file.name);
  }

  return (
    <div className="flex-1 flex flex-col overflow-y-auto pb-8">

      {/* ── Featured scenario ─────────────────────────────── */}
      <div className="flex items-center justify-between mb-4">
        <p className="font-sans text-[10px] uppercase tracking-widest text-primary">
          {t.scenario.engineLabel}
        </p>
        <span className="font-sans text-[9px] uppercase tracking-widest text-foreground/25 border border-foreground/12 rounded-full px-2.5 py-1">
          {t.scenario.refreshedLabel}
        </span>
      </div>

      <p className="font-sans text-xs text-foreground/40 leading-relaxed mb-5">
        {t.scenario.engineSub}
      </p>

      {/* Featured card */}
      <div
        data-testid={`scenario-card-${featured.id}`}
        className="bg-card text-card-foreground rounded-[24px] soft-shadow overflow-hidden mb-3"
      >
        <div className="relative">
          <ImagePlaceholder
            label={featured.imagePlaceholder}
            height={200}
            src={scenarioImages[featured.id]}
            className="rounded-none"
          />
          {/* Gradient fade from image into card */}
          <div
            className="absolute bottom-0 left-0 right-0 h-12 pointer-events-none"
            style={{
              background: "linear-gradient(to bottom, transparent, hsl(40 36% 91%))",
            }}
          />
        </div>
        <div className="px-6 pt-4 pb-6 flex flex-col gap-3">
          <p className="font-serif text-xl text-card-foreground leading-snug">
            {lang === "zh" ? featured.titleZh : featured.title}
          </p>
          <p className="font-sans text-sm text-muted-foreground leading-relaxed">
            {lang === "zh" ? featured.setupZh : featured.setup}
          </p>
        </div>
      </div>

      <Button
        variant="primary"
        fullWidth
        onClick={() => start(featured.id)}
        data-testid="button-start-featured"
      >
        {t.scenario.engineCta}
      </Button>

      {/* ── Other scenarios ───────────────────────────────── */}
      <div className="flex items-center gap-3 mt-10 mb-6">
        <div className="flex-1 h-[1px] bg-foreground/8" />
        <span className="font-sans text-[10px] uppercase tracking-widest text-foreground/25 shrink-0">
          {t.scenario.otherHeading}
        </span>
        <div className="flex-1 h-[1px] bg-foreground/8" />
      </div>

      <div className="flex flex-col gap-3">
        {others.map((scenario) => (
          <button
            key={scenario.id}
            data-testid={`scenario-card-${scenario.id}`}
            onClick={() => start(scenario.id)}
            className="w-full text-left bg-card/70 text-card-foreground rounded-[20px] overflow-hidden active:scale-[0.985] transition-transform border border-foreground/6"
          >
            <ImagePlaceholder
              label={scenario.imagePlaceholder}
              height={110}
              src={scenarioImages[scenario.id]}
              className="rounded-none"
            />
            <div className="px-5 pt-3 pb-4 flex flex-col gap-1">
              <span className="font-sans text-[10px] uppercase tracking-widest text-muted-foreground">
                {lang === "zh" ? scenario.titleZh : scenario.title}
              </span>
              <span className="font-sans text-sm text-card-foreground/70 leading-relaxed line-clamp-2">
                {lang === "zh" ? scenario.setupZh : scenario.setup}
              </span>
            </div>
          </button>
        ))}
      </div>

      {/* ── Custom input — secondary / demoted ────────────── */}
      <div className="mt-8 flex flex-col gap-4">
        {!showAddOwn ? (
          <button
            data-testid="button-add-own"
            onClick={() => setShowAddOwn(true)}
            className="font-sans text-sm text-foreground/35 hover:text-foreground/60 transition-colors text-center py-3"
          >
            {t.scenario.addOwn}{" "}
            <span className="text-primary font-semibold">{t.scenario.addOwnCta} →</span>
          </button>
        ) : (
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <div className="flex-1 h-[1px] bg-foreground/8" />
              <span className="font-sans text-[10px] uppercase tracking-widest text-foreground/25 shrink-0">
                {t.customInput.divider}
              </span>
              <div className="flex-1 h-[1px] bg-foreground/8" />
            </div>

            {/* Mode tabs */}
            <div className="flex gap-2">
              {(["paste", "upload"] as const).map((mode) => (
                <button
                  key={mode}
                  onClick={() => setAddOwnMode((prev) => (prev === mode ? null : mode))}
                  className={[
                    "flex-1 rounded-[14px] border-2 py-3 font-sans text-sm font-semibold transition-all",
                    addOwnMode === mode
                      ? "border-primary text-primary bg-card"
                      : "border-foreground/12 text-foreground/45 hover:border-foreground/25",
                  ].join(" ")}
                >
                  {mode === "paste" ? t.customInput.pasteLabel.split(" ")[0] : t.customInput.chooseFile}
                </button>
              ))}
            </div>

            {addOwnMode === "paste" && (
              <div className="flex flex-col gap-3">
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

            {addOwnMode === "upload" && (
              <div className="flex flex-col gap-3">
                <p className="font-sans text-xs text-foreground/45 leading-relaxed">
                  {t.customInput.uploadHint}
                </p>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => fileInputRef.current?.click()}
                    className="shrink-0 font-sans text-sm font-semibold px-4 py-3 rounded-full border-2 border-primary text-primary hover:bg-primary/10 transition-colors min-h-[48px]"
                    data-testid="button-choose-file"
                  >
                    {t.customInput.chooseFile}
                  </button>
                  <span className="font-sans text-sm text-foreground/45 truncate">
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

            <button
              onClick={() => { setShowAddOwn(false); setAddOwnMode(null); }}
              className="font-sans text-xs text-foreground/25 hover:text-foreground/45 transition-colors text-center py-1"
            >
              {t.nav.back}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
