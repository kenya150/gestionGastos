"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { Download, X } from "lucide-react";

type BeforeInstallPromptEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
};

type InstallPromptListener = (event: BeforeInstallPromptEvent | null) => void;

const installPromptListeners = new Set<InstallPromptListener>();
let deferredInstallPrompt: BeforeInstallPromptEvent | null = null;

if (typeof window !== "undefined") {
  window.addEventListener("beforeinstallprompt", (event) => {
    event.preventDefault();
    deferredInstallPrompt = event as BeforeInstallPromptEvent;
    for (const listener of installPromptListeners) {
      listener(deferredInstallPrompt);
    }
  });

  window.addEventListener("appinstalled", () => {
    deferredInstallPrompt = null;
    for (const listener of installPromptListeners) {
      listener(null);
    }
  });
}

function subscribeDisplayMode(callback: () => void): () => void {
  const mq = window.matchMedia("(display-mode: standalone)");
  mq.addEventListener("change", callback);
  window.addEventListener("appinstalled", callback);
  return () => {
    mq.removeEventListener("change", callback);
    window.removeEventListener("appinstalled", callback);
  };
}

function getStandaloneSnapshot(): boolean {
  if (typeof window === "undefined") return false;
  const nav = window.navigator as Navigator & { standalone?: boolean };
  return (
    window.matchMedia("(display-mode: standalone)").matches ||
    nav.standalone === true
  );
}

function subscribeClientMount(): () => void {
  return () => {};
}

interface InstallPromptProps {
  fullWidth?: boolean;
}

export function InstallPrompt({ fullWidth = false }: InstallPromptProps = {}) {
  const [promptEvent, setPromptEvent] =
    useState<BeforeInstallPromptEvent | null>(null);
  const [showManualGuide, setShowManualGuide] = useState(false);
  const [isPrompting, setIsPrompting] = useState(false);
  const [installError, setInstallError] = useState<string | null>(null);

  const isClient = useSyncExternalStore(
    subscribeClientMount,
    () => true,
    () => false,
  );

  const isStandalone = useSyncExternalStore(
    subscribeDisplayMode,
    getStandaloneSnapshot,
    () => false,
  );

  const isIosSafari =
    isClient &&
    /iphone|ipad|ipod/i.test(window.navigator.userAgent) &&
    !/crios|fxios|edgios/i.test(window.navigator.userAgent);

  useEffect(() => {
    const syncPromptEvent = (event: BeforeInstallPromptEvent | null) => {
      setPromptEvent(event);
      if (event) {
        setInstallError(null);
      }
    };

    const onInstalled = () => {
      deferredInstallPrompt = null;
      setPromptEvent(null);
      setShowManualGuide(false);
    };

    installPromptListeners.add(syncPromptEvent);
    syncPromptEvent(deferredInstallPrompt);
    window.addEventListener("appinstalled", onInstalled);

    return () => {
      installPromptListeners.delete(syncPromptEvent);
      window.removeEventListener("appinstalled", onInstalled);
    };
  }, []);

  useEffect(() => {
    if (!showManualGuide) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setShowManualGuide(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [showManualGuide]);

  if (!isClient || isStandalone) return null;

  const hasNativePrompt = Boolean(promptEvent);

  const handleInstallClick = async () => {
    if (promptEvent) {
      setIsPrompting(true);
      setInstallError(null);
      try {
        await promptEvent.prompt();
        const choice = await promptEvent.userChoice;
        deferredInstallPrompt = null;
        setPromptEvent(null);
        if (choice.outcome === "accepted") {
          setShowManualGuide(false);
          return;
        }
        setShowManualGuide(true);
      } catch {
        deferredInstallPrompt = null;
        setPromptEvent(null);
        setInstallError(
          "El navegador no pudo abrir la instalación. Comprueba que la app esté actualizada e inténtalo desde el menú del navegador.",
        );
        setShowManualGuide(true);
      } finally {
        for (const listener of installPromptListeners) {
          listener(deferredInstallPrompt);
        }
        setIsPrompting(false);
      }
      return;
    }

    setInstallError(null);
    setShowManualGuide(true);
  };

  return (
    <div className={fullWidth ? "relative w-full" : "relative flex items-center"}>
      <button
        type="button"
        onClick={handleInstallClick}
        disabled={isPrompting}
        data-testid="install-prompt-button"
        aria-label="Instalar aplicación"
        aria-expanded={showManualGuide}
        className={[
          "motion-press inline-flex min-h-10 min-w-10 items-center gap-1.5 rounded-full border px-3.5 py-2 text-[12px] font-extrabold transition-colors disabled:cursor-wait disabled:opacity-70 sm:min-h-11 sm:px-4 sm:text-[13px]",
          fullWidth ? "w-full justify-start" : "justify-center",
          hasNativePrompt
            ? "border-btn-emerald bg-btn-emerald text-btn-emerald-fg shadow-[0_6px_18px_rgba(189,79,61,0.2)] hover:bg-btn-emerald-hover"
            : "border-line-strong bg-surface text-text hover:bg-panel",
        ].join(" ")}
      >
        <Download className="size-4 shrink-0" strokeWidth={2.2} aria-hidden="true" />
        <span>{isPrompting ? "Abriendo…" : "Instalar"}</span>
      </button>

      {showManualGuide ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-text/35 p-4 backdrop-blur-sm">
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Instrucciones para instalar Gestión de Gastos"
            className="motion-curtain-in w-full max-w-md rounded-[1.8rem] border border-line bg-surface p-5 text-sm text-text shadow-[0_24px_70px_rgba(40,36,31,0.24)] sm:p-6"
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-amber-ink">
                  Aplicación web
                </p>
                <h3 className="mt-1 text-lg font-extrabold text-text">
                  {isIosSafari ? "Añadir a tu pantalla de inicio" : "Instalar MisGastos"}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowManualGuide(false)}
                aria-label="Cerrar instrucciones de instalación"
                className="inline-flex size-11 shrink-0 items-center justify-center rounded-full text-muted hover:bg-panel hover:text-text"
              >
                <X className="size-4" strokeWidth={2} aria-hidden="true" />
              </button>
            </div>

            {installError ? (
              <p role="alert" className="mt-3 rounded-2xl bg-danger-soft p-3 text-[13px] font-medium leading-relaxed text-danger-ink">
                {installError}
              </p>
            ) : null}

            {isIosSafari ? (
              <p className="mt-3 text-[13px] leading-relaxed text-muted">
                En Safari, toca <strong className="text-text">Compartir</strong> y elige{" "}
                <strong className="text-text">«Agregar a pantalla de inicio»</strong>.
                Después abre MisGastos desde el nuevo icono.
              </p>
            ) : (
              <div className="mt-3 space-y-3 text-[13px] leading-relaxed text-muted">
                {hasNativePrompt ? (
                  <p>
                    El navegador no terminó la instalación. Puedes volver a intentarlo o
                    usar el menú del navegador.
                  </p>
                ) : (
                  <p>
                    Este navegador no ofreció el diálogo automático. La instalación
                    depende de que el navegador lo permita; no se puede forzar desde una
                    página web.
                  </p>
                )}
                <div className="rounded-2xl bg-canvas p-3.5">
                  <p className="font-bold text-text">Chrome o Edge</p>
                  <p className="mt-1">
                    Abre el menú <strong className="text-text">⋮</strong> y selecciona{" "}
                    <strong className="text-text">«Instalar MisGastos»</strong> o{" "}
                    <strong className="text-text">«Instalar esta página como aplicación»</strong>.
                  </p>
                </div>
                <p>
                  Si esa opción no aparece, abre la versión publicada por HTTPS y espera
                  unos segundos para que el navegador revise el manifiesto y el Service Worker.
                </p>
              </div>
            )}

            <button
              type="button"
              onClick={() => setShowManualGuide(false)}
              className="mt-4 inline-flex min-h-11 items-center rounded-full bg-btn-emerald px-5 py-2 text-[13px] font-bold text-btn-emerald-fg hover:bg-btn-emerald-hover"
            >
              Entendido
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
