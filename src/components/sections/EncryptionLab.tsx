"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { portfolioData } from "@/data/portfolio";
import { runHybridEncryption, type HybridEncryptionResult } from "@/lib/crypto-lab";
import { loadGsap } from "@/lib/gsap";
import { useReducedMotion } from "@/lib/use-reduced-motion";

type DisplayMode = "plaintext" | "ciphertext";

export function EncryptionLab() {
  const { encryptionLab } = portfolioData;
  const reducedMotion = useReducedMotion();

  const [message, setMessage] = useState(encryptionLab.defaultMessage);
  const [result, setResult] = useState<HybridEncryptionResult | null>(null);
  const [displayMode, setDisplayMode] = useState<DisplayMode>("plaintext");
  const [statusMessage, setStatusMessage] = useState(
    "Ready. Enter a message and run local Web Crypto encryption.",
  );
  const [phase, setPhase] = useState<"idle" | "encrypting" | "transit" | "verified" | "error">(
    "idle",
  );
  const [errorText, setErrorText] = useState<string | null>(null);

  const detailsRef = useRef<HTMLDetailsElement>(null);
  const readoutRef = useRef<HTMLDivElement>(null);
  const packetRef = useRef<SVGGElement>(null);
  const pathRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    const details = detailsRef.current;
    if (details && window.matchMedia("(max-width: 639px)").matches) {
      details.open = false;
    }
  }, []);

  useEffect(() => {
    if (!result && readoutRef.current) {
      readoutRef.current.textContent = message || encryptionLab.defaultMessage;
    }
  }, [message, result, encryptionLab.defaultMessage]);

  const scrambleTo = async (targetText: string) => {
    const el = readoutRef.current;
    if (!el) return;
    if (reducedMotion) {
      el.textContent = targetText;
      return;
    }
    const { gsap } = await loadGsap();
    if (!readoutRef.current) return;
    gsap.to(el, {
      duration: 0.65,
      ease: "none",
      scrambleText: {
        text: targetText,
        chars: "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/=",
        revealDelay: 0.08,
        speed: 0.6,
      },
      overwrite: "auto",
    });
  };

  const handleEncrypt = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = message.trim();
    if (!trimmed) {
      setErrorText("Enter at least one character to encrypt.");
      setStatusMessage("Encryption stopped: message input is empty.");
      return;
    }

    setErrorText(null);
    setPhase("encrypting");
    setStatusMessage("Generating AES-256-GCM key and wrapping with RSA-OAEP-2048.");

    try {
      const cryptoResult = await runHybridEncryption(trimmed);
      setResult(cryptoResult);
      setDisplayMode("ciphertext");

      if (reducedMotion || !packetRef.current || !pathRef.current) {
        if (readoutRef.current) {
          readoutRef.current.textContent = cryptoResult.ciphertextPreview;
        }
        setPhase("verified");
        setStatusMessage(
          `Encrypted ${cryptoResult.payloadBytes} bytes and verified round-trip decrypt locally.`,
        );
        return;
      }

      const { gsap } = await loadGsap();
      const packet = packetRef.current;
      const path = pathRef.current;
      if (!packet || !path) return;

      void scrambleTo(cryptoResult.ciphertextPreview);
      setPhase("transit");
      gsap.set(packet, { opacity: 1 });
      gsap.to(packet, {
        duration: 1.05,
        ease: "power2.inOut",
        motionPath: {
          path,
          align: path,
          alignOrigin: [0.5, 0.5],
          autoRotate: false,
        },
        onComplete: () => {
          setPhase("verified");
          setStatusMessage(
            `Packet delivered and decrypted. Integrity verified in ${cryptoResult.elapsedMs} ms.`,
          );
          gsap.to(packet, { opacity: 0.35, duration: 0.35 });
        },
      });
    } catch (err) {
      const detail =
        err instanceof Error ? err.message : "Web Crypto API failed in this environment.";
      setPhase("error");
      setErrorText(detail);
      setStatusMessage(`Encryption failed: ${detail}`);
    }
  };

  const handleToggleMode = () => {
    if (!result) return;
    const nextMode: DisplayMode = displayMode === "ciphertext" ? "plaintext" : "ciphertext";
    setDisplayMode(nextMode);
    void scrambleTo(nextMode === "ciphertext" ? result.ciphertextPreview : result.decryptedText);
    setStatusMessage(
      nextMode === "ciphertext"
        ? "Showing AES-256-GCM ciphertext preview."
        : "Showing verified decrypted plaintext.",
    );
  };

  const handleReset = () => {
    setResult(null);
    setErrorText(null);
    setDisplayMode("plaintext");
    setPhase("idle");
    setStatusMessage("Reset complete. Ready for a new message.");
    if (readoutRef.current) {
      readoutRef.current.textContent = message.trim() || encryptionLab.defaultMessage;
    }
    if (packetRef.current) {
      const packet = packetRef.current;
      void loadGsap().then(({ gsap }) => {
        gsap.killTweensOf(packet);
        gsap.set(packet, { opacity: 0, x: 0, y: 0 });
      });
    }
  };

  return (
    <aside
      aria-labelledby="encryption-lab-title"
      className="card-surface spot-card w-full min-w-0 p-5 sm:p-6"
    >
      <div className="flex items-start justify-between gap-3 border-b border-[var(--line)] pb-4">
        <div>
          <h2
            id="encryption-lab-title"
            className="font-display text-lg font-semibold leading-snug text-[var(--fg)]"
          >
            {encryptionLab.heading}
          </h2>
          <p className="mt-1.5 text-sm leading-relaxed text-[var(--muted)]">
            {encryptionLab.description}
          </p>
        </div>
        <span
          className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold ${
            phase === "verified"
              ? "bg-[var(--status)] text-[var(--status-ink)]"
              : "border border-[var(--line-strong)] bg-[var(--soft-bg)] text-[var(--fg)]"
          }`}
        >
          {phase === "verified"
            ? "Verified"
            : phase === "transit"
              ? "In transit"
              : phase === "encrypting"
                ? "Sealing"
                : phase === "error"
                  ? "Error"
                  : "Local"}
        </span>
      </div>

      <details ref={detailsRef} open className="group">
        <summary className="soft-card pressable mt-4 flex min-h-[44px] cursor-pointer list-none items-center justify-between gap-2 px-3.5 text-sm font-semibold text-[var(--fg)] hover:border-[var(--accent)] sm:hidden [&::-webkit-details-marker]:hidden">
          <span>Encryption demo</span>
          <svg
            aria-hidden="true"
            width="14"
            height="14"
            viewBox="0 0 14 14"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            className="transition-transform group-open:rotate-180"
          >
            <polyline points="2.5,5 7,9.5 11.5,5" />
          </svg>
        </summary>

        <form onSubmit={handleEncrypt} className="mt-4 space-y-3" noValidate>
          <div>
            <label
              htmlFor="encryption-message"
              className="block text-sm font-semibold text-[var(--fg)]"
            >
              {encryptionLab.inputLabel}
            </label>
            <p id="encryption-hint" className="mt-0.5 text-xs text-[var(--muted)]">
              {encryptionLab.inputHint}
            </p>
            <input
              id="encryption-message"
              name="message"
              type="text"
              value={message}
              maxLength={120}
              aria-describedby={errorText ? "encryption-hint encryption-error" : "encryption-hint"}
              aria-invalid={Boolean(errorText)}
              onChange={(e) => {
                setMessage(e.target.value);
                if (errorText) setErrorText(null);
              }}
              className="field mt-2 min-h-[46px] w-full px-3.5 text-base text-[var(--fg)]"
            />
            {errorText && (
              <p id="encryption-error" className="mt-1 text-xs font-medium text-[var(--fg)]">
                {errorText}
              </p>
            )}
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="submit"
              disabled={phase === "encrypting" || phase === "transit"}
              className="btn-primary pressable inline-flex min-h-[44px] items-center justify-center px-5 text-sm font-semibold disabled:opacity-60"
            >
              {phase === "transit" ? "Sending packet..." : "Encrypt & Send"}
            </button>
            <button
              type="button"
              onClick={handleToggleMode}
              disabled={!result}
              className="btn-ghost pressable inline-flex min-h-[44px] items-center justify-center px-4 text-sm font-semibold disabled:opacity-45"
            >
              {displayMode === "ciphertext" ? "Show plaintext" : "Show ciphertext"}
            </button>
            {result && (
              <button
                type="button"
                onClick={handleReset}
                className="pressable inline-flex min-h-[44px] items-center justify-center px-3 text-sm font-medium text-[var(--muted)] hover:text-[var(--fg)]"
              >
                Reset
              </button>
            )}
          </div>
        </form>

        {/* MotionPath transport track: Client -> Server */}
        <div className="soft-card mt-5 px-3.5 py-3">
          <svg
            viewBox="0 0 380 86"
            className="h-auto w-full"
            role="img"
            aria-label="Simulated client to server encrypted packet path"
          >
            <path
              ref={pathRef}
              id="packet-route"
              d="M 78 44 C 145 14, 235 14, 302 44"
              fill="none"
              stroke="var(--line-strong)"
              strokeWidth="1.5"
              strokeDasharray="4 4"
            />

            <rect
              x="10"
              y="24"
              width="68"
              height="40"
              rx="12"
              fill="var(--surface-elevated)"
              stroke="var(--fg)"
              strokeWidth="1.25"
            />
            <text
              x="44"
              y="42"
              textAnchor="middle"
              fill="var(--fg)"
              fontSize="11"
              fontWeight="700"
            >
              Client
            </text>
            <text
              x="44"
              y="56"
              textAnchor="middle"
              fill="var(--muted)"
              fontSize="9"
            >
              AES wrap
            </text>

            <rect
              x="302"
              y="24"
              width="68"
              height="40"
              rx="12"
              fill="var(--surface-elevated)"
              stroke={phase === "verified" ? "var(--status)" : "var(--fg)"}
              strokeWidth="1.5"
            />
            <text
              x="336"
              y="42"
              textAnchor="middle"
              fill="var(--fg)"
              fontSize="11"
              fontWeight="700"
            >
              Server
            </text>
            <text
              x="336"
              y="56"
              textAnchor="middle"
              fill="var(--muted)"
              fontSize="9"
            >
              RSA unwrap
            </text>

            <text
              x="190"
              y="72"
              textAnchor="middle"
              fill="var(--muted)"
              fontSize="9.5"
            >
              {phase === "verified"
                ? "AES-256-GCM payload + RSA-OAEP wrapped key verified"
                : "Ciphertext payload + wrapped session key"}
            </text>

            <g ref={packetRef} opacity="0">
              <rect
                x="-12"
                y="-8"
                width="24"
                height="16"
                rx="5"
                fill="var(--accent)"
                stroke="var(--surface-elevated)"
                strokeWidth="1.5"
              />
              <circle cx="0" cy="0" r="2.5" fill="var(--status)" />
            </g>
          </svg>
        </div>

        {/* ScrambleText readout */}
        <div className="mt-4 border-t border-[var(--line)] pt-4">
          <div className="flex items-center justify-between text-xs text-[var(--muted)]">
            <span className="font-semibold text-[var(--fg)]">
              {displayMode === "ciphertext" && result ? "Ciphertext preview" : "Plaintext buffer"}
            </span>
            <span>{result ? `${result.payloadBytes} bytes · ${result.elapsedMs} ms` : "Unsealed"}</span>
          </div>
          <div
            ref={readoutRef}
            className="soft-card mt-1.5 min-h-[2.75rem] break-all px-3.5 py-2.5 text-sm leading-snug text-[var(--fg)]"
          >
            {encryptionLab.defaultMessage}
          </div>

          {result && (
            <dl className="mt-3 grid gap-2 text-xs sm:grid-cols-2">
              <div className="soft-card p-3">
                <dt className="font-semibold text-[var(--fg)]">RSA-OAEP wrapped key</dt>
                <dd className="mt-0.5 break-all text-[var(--muted)]">{result.wrappedKeyPreview}</dd>
              </div>
              <div className="soft-card p-3">
                <dt className="font-semibold text-[var(--fg)]">AES-GCM IV (96-bit)</dt>
                <dd className="mt-0.5 break-all text-[var(--muted)]">{result.ivBase64}</dd>
              </div>
            </dl>
          )}

          <p className="mt-3 text-xs text-[var(--muted)]">{encryptionLab.disclaimer}</p>
          <p aria-live="polite" className="visually-hidden">
            {statusMessage}
          </p>
        </div>
      </details>
    </aside>
  );
}
