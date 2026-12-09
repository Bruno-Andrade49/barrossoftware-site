"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const Stage = dynamic(() => import("./ParticleStage").then((m) => m.ParticleStage), { ssr: false });

function hasRealGpu() {
  try {
    const gl = document.createElement("canvas").getContext("webgl2", { failIfMajorPerformanceCaveat: true });
    if (!gl) return false;
    const info = gl.getExtension("WEBGL_debug_renderer_info");
    const name = info ? String(gl.getParameter(info.UNMASKED_RENDERER_WEBGL)) : "";
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    return !/swiftshader|llvmpipe|softpipe|software|basic render/i.test(name);
  } catch {
    return false;
  }
}

function checkGpu(done: (ok: boolean) => void) {
  let worker: Worker;
  try {
    worker = new Worker("/gpu-check.js");
  } catch {
    done(hasRealGpu());
    return () => {};
  }
  worker.onmessage = (e: MessageEvent<boolean | null>) => {
    worker.terminate();
    done(e.data ?? hasRealGpu());
  };
  worker.onerror = () => {
    worker.terminate();
    done(hasRealGpu());
  };
  return () => worker.terminate();
}

export function ParticleStage() {
  const [on, setOn] = useState(false);

  useEffect(() => {
    let idle = 0;
    let timer = 0;
    let stop = () => {};
    const show = () => {
      stop = checkGpu((ok) => ok && setOn(true));
    };
    const start = () => {
      const ric = window.requestIdleCallback;
      if (ric) idle = ric(show, { timeout: 1500 });
      else timer = window.setTimeout(show, 200);
    };
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    return () => {
      window.removeEventListener("load", start);
      if (idle) window.cancelIdleCallback(idle);
      clearTimeout(timer);
      stop();
    };
  }, []);

  return on ? <Stage /> : null;
}
