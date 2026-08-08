"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mic, PhoneOff, Loader2, AlertTriangle, Volume2 } from "lucide-react";
import { getVapiClient, getAssistantId } from "@/lib/vapi";

// idle | connecting | active | ended | error
export default function CallWidget() {
  const [status, setStatus] = useState("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [assistantSpeaking, setAssistantSpeaking] = useState(false);
  const [volume, setVolume] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const vapiRef = useRef(null);
  const timerRef = useRef(null);

  useEffect(() => {
    const vapi = getVapiClient();
    vapiRef.current = vapi;
    if (!vapi) return;

    const onCallStart = () => {
      setStatus("active");
      setSeconds(0);
      timerRef.current = setInterval(() => setSeconds((s) => s + 1), 1000);
    };
    const onCallEnd = () => {
      setStatus("ended");
      setAssistantSpeaking(false);
      if (timerRef.current) clearInterval(timerRef.current);
    };
    const onSpeechStart = () => setAssistantSpeaking(true);
    const onSpeechEnd = () => setAssistantSpeaking(false);
    const onVolume = (v) => setVolume(v);
    const onError = (e) => {
      console.error("[VoicePilot demo] call error", e);
      setStatus("error");
      setErrorMsg(
        "We couldn't connect the call. Please check microphone permissions and try again."
      );
      if (timerRef.current) clearInterval(timerRef.current);
    };

    vapi.on("call-start", onCallStart);
    vapi.on("call-end", onCallEnd);
    vapi.on("speech-start", onSpeechStart);
    vapi.on("speech-end", onSpeechEnd);
    vapi.on("volume-level", onVolume);
    vapi.on("error", onError);

    return () => {
      vapi.off("call-start", onCallStart);
      vapi.off("call-end", onCallEnd);
      vapi.off("speech-start", onSpeechStart);
      vapi.off("speech-end", onSpeechEnd);
      vapi.off("volume-level", onVolume);
      vapi.off("error", onError);
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  const startCall = async () => {
    const vapi = vapiRef.current;
    const assistantId = getAssistantId();

    if (!vapi || !assistantId) {
      setStatus("error");
      setErrorMsg(
        "The live demo isn't configured yet. Add your Vapi public key and assistant ID to enable it."
      );
      return;
    }

    try {
      setStatus("connecting");
      setErrorMsg("");
      await vapi.start(assistantId);
    } catch (err) {
      console.error("[VoicePilot demo] failed to start", err);
      setStatus("error");
      setErrorMsg(
        "We couldn't start the call. Please allow microphone access and try again."
      );
    }
  };

  const endCall = () => {
    vapiRef.current?.stop();
    setStatus("ended");
    if (timerRef.current) clearInterval(timerRef.current);
  };

  const mins = String(Math.floor(seconds / 60)).padStart(2, "0");
  const secs = String(seconds % 60).padStart(2, "0");

  return (
    <div className="relative mx-auto w-full max-w-md">
      <div className="absolute -inset-8 rounded-[3rem] bg-gradient-to-br from-signal/25 via-accent/15 to-transparent blur-3xl" />

      <div className="relative rounded-[2rem] border border-line bg-white/95 glass shadow-2xl shadow-ink/10 overflow-hidden">
        <div className="flex items-center justify-between border-b border-line bg-mist/60 px-6 py-4">
          <div>
            <p className="text-sm font-bold text-ink">Global Security &amp; Communication</p>
            <p className="font-mono-tag text-[11px] text-ink-faint">VoicePilot Demo Line</p>
          </div>
          <StatusPill status={status} />
        </div>

        <div className="flex flex-col items-center gap-6 px-8 py-12">
          <div className="relative flex h-32 w-32 items-center justify-center">
            <AnimatePresence>
              {status === "active" && (
                <>
                  <motion.span
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 0.25, scale: 1 + volume * 0.6 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="absolute h-full w-full rounded-full bg-signal"
                  />
                  <motion.span
                    animate={{ scale: [1, 1.15, 1] }}
                    transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute h-24 w-24 rounded-full bg-signal/15"
                  />
                </>
              )}
            </AnimatePresence>

            <div
              className={`relative flex h-20 w-20 items-center justify-center rounded-full transition-colors duration-300 ${
                status === "active"
                  ? "bg-signal text-white"
                  : status === "connecting"
                  ? "bg-mist text-signal"
                  : status === "error"
                  ? "bg-red-50 text-red-500"
                  : "bg-mist text-ink-soft"
              }`}
            >
              {status === "connecting" && <Loader2 className="h-7 w-7 animate-spin" />}
              {status === "error" && <AlertTriangle className="h-7 w-7" />}
              {(status === "idle" || status === "ended") && <Mic className="h-7 w-7" />}
              {status === "active" && (
                assistantSpeaking ? (
                  <Volume2 className="h-7 w-7" />
                ) : (
                  <Mic className="h-7 w-7" />
                )
              )}
            </div>
          </div>

          <div className="text-center">
            {status === "idle" && (
              <p className="text-sm text-ink-faint">
                Tap below to speak with VoicePilot, live.
              </p>
            )}
            {status === "connecting" && (
              <p className="text-sm font-medium text-ink-soft">Connecting your call…</p>
            )}
            {status === "active" && (
              <div>
                <p className="text-sm font-semibold text-ink">
                  {assistantSpeaking ? "VoicePilot is speaking…" : "Listening…"}
                </p>
                <p className="font-mono-tag mt-1 text-xs text-ink-faint">
                  {mins}:{secs}
                </p>
              </div>
            )}
            {status === "ended" && (
              <p className="text-sm font-medium text-ink-soft">
                Call ended. Thanks for trying VoicePilot!
              </p>
            )}
            {status === "error" && (
              <p className="max-w-xs text-sm text-red-500">{errorMsg}</p>
            )}
          </div>

          {status === "active" ? (
            <button
              onClick={endCall}
              className="inline-flex items-center gap-2 rounded-full bg-red-500 px-6 py-3 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5 hover:bg-red-600"
            >
              <PhoneOff className="h-4 w-4" />
              End Call
            </button>
          ) : (
            <button
              onClick={startCall}
              disabled={status === "connecting"}
              className="inline-flex items-center gap-2 rounded-full bg-ink px-7 py-3.5 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5 hover:bg-signal-deep disabled:opacity-60 disabled:hover:translate-y-0"
            >
              <Mic className="h-4 w-4" />
              {status === "ended" ? "Call Again" : "Talk to VoicePilot"}
            </button>
          )}

          <p className="font-mono-tag text-center text-[11px] text-ink-faint">
            Uses your microphone · No call is placed to a real phone number
          </p>
        </div>
      </div>
    </div>
  );
}

function StatusPill({ status }) {
  const map = {
    idle: { label: "Ready", cls: "bg-mist text-ink-soft" },
    connecting: { label: "Connecting", cls: "bg-signal/10 text-signal" },
    active: { label: "Live", cls: "bg-success/10 text-success" },
    ended: { label: "Ended", cls: "bg-mist text-ink-soft" },
    error: { label: "Unavailable", cls: "bg-red-50 text-red-500" },
  };
  const s = map[status] || map.idle;
  return (
    <span
      className={`font-mono-tag inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-medium ${s.cls}`}
    >
      {status === "active" && (
        <span className="relative flex h-1.5 w-1.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-75" />
          <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-success" />
        </span>
      )}
      {s.label}
    </span>
  );
}
