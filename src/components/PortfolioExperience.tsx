"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { TOUR_STOPS } from "@/data/profile";
import { useLoFiRadio } from "@/hooks/useLoFiRadio";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import {
  createInitialTelemetry,
  HERO_CAMERA_POSE,
  type LightingPhase,
  type SceneTelemetry,
} from "./3d/scene-state";
import DeskFallback from "./3d/DeskFallback";
import CustomCursor from "./ui/CustomCursor";
import LoadingScreen from "./ui/LoadingScreen";
import NavbarAndDrawer from "./ui/NavbarAndDrawer";
import HeroSection from "./sections/HeroSection";
import WorkSection from "./sections/WorkSection";
import SkillsBookSection from "./sections/SkillsBookSection";
import RetroMiniGame from "./sections/RetroMiniGame";
import ResumeSection from "./sections/ResumeSection";
import JourneySection from "./sections/JourneySection";
import ContactSection from "./sections/ContactSection";
import { AchievementsProvider, useAchievements } from "./ui/AchievementsContext";

gsap.registerPlugin(ScrollTrigger);

const DeskCanvas = dynamic(() => import("./3d/DeskCanvas"), { ssr: false });
const CloudDevOpsModal = dynamic(() => import("./3d/CloudDevOpsModal"), { ssr: false });
const QuantumModal = dynamic(() => import("./3d/QuantumModal"), { ssr: false });
const OdishaHeritageModal = dynamic(() => import("./3d/OdishaHeritageModal"), { ssr: false });
const MonitorTerminal = dynamic(() => import("./3d/MonitorTerminal"), { ssr: false });
const PadlockModal = dynamic(() => import("./3d/PadlockModal"), { ssr: false });
const RobotCompanion = dynamic(() => import("./3d/RobotCompanion"), { ssr: false });
import BeyondCodeSection from "./sections/BeyondCodeSection";

const VAULT_UNLOCKED_KEY = "nihar_vault_unlocked_v1";

function detectLowEndDevice(): boolean {
  if (typeof window === "undefined") return false;
  try {
    if (window.innerWidth < 768) return true;
    const testCanvas = document.createElement("canvas");
    const gl = testCanvas.getContext("webgl2") || testCanvas.getContext("webgl");
    if (!gl) return true;
    const cores = navigator.hardwareConcurrency ?? 4;
    const mem = (navigator as { deviceMemory?: number }).deviceMemory ?? 4;
    if (cores <= 2 || mem <= 2) return true;
  } catch {
    return true;
  }
  return false;
}

function getLocalLightingPhase(): LightingPhase {
  const hour = new Date().getHours();
  if (hour >= 6 && hour < 17) return "day";
  if (hour >= 17 && hour < 20) return "evening";
  return "night";
}

function PortfolioShell() {
  const telemetryRef = useRef<SceneTelemetry>(createInitialTelemetry());
  const lenisRef = useRef<Lenis | null>(null);
  const tourCancelRef = useRef<(() => void) | null>(null);

  const reducedMotion = useReducedMotion();

  const {
    unlockedIds,
    unlock,
    panelOpen: achievementsOpen,
    setPanelOpen: setAchievementsOpen,
  } = useAchievements();

  const [lightsOff, setLightsOff] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [lightingChoice, setLightingChoice] = useState<"auto" | LightingPhase>("auto");
  const [autoPhase, setAutoPhase] = useState<LightingPhase>("night");
  const [lowEndMode, setLowEndMode] = useState(false);
  const [shouldMountCanvas, setShouldMountCanvas] = useState(false);
  const [sceneReady, setSceneReady] = useState(false);
  const [loaderDone, setLoaderDone] = useState(false);
  const [bookOpenedManually, setBookOpenedManually] = useState(false);
  const [isTouring, setIsTouring] = useState(false);
  const [tourLabel, setTourLabel] = useState("");

  // Interactive prop panel states
  const [cloudOpen, setCloudOpen] = useState(false);
  const [quantumOpen, setQuantumOpen] = useState(false);
  const [odishaKind, setOdishaKind] = useState<"konark" | "pattachitra" | null>(null);
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [padlockOpen, setPadlockOpen] = useState(false);
  const [vaultUnlocked, setVaultUnlocked] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);

  const { playing: radioPlaying, toggle: toggleRadioRaw } = useLoFiRadio(() =>
    unlock("lofi_vibes")
  );

  const resolvedPhase: LightingPhase = lightingChoice === "auto" ? autoPhase : lightingChoice;

  // Theme switches to light when lights are ON and effective room phase is "day";
  // keeps dark cozy desk style in evening/night or whenever Lights off is toggled.
  const isLightTheme = !lightsOff && resolvedPhase === "day";

  useEffect(() => {
    document.documentElement.dataset.theme = isLightTheme ? "light" : "dark";
  }, [isLightTheme]);

  // Detect local time lighting, persisted vault padlock, and lazy-load 3D scene after initial paint
  useEffect(() => {
    let fallbackTimer: ReturnType<typeof setTimeout> | null = null;
    let detachListeners: (() => void) | null = null;

    const rafId = requestAnimationFrame(() => {
      setAutoPhase(getLocalLightingPhase());
      try {
        if (localStorage.getItem(VAULT_UNLOCKED_KEY) === "1") {
          setVaultUnlocked(true);
        }
      } catch {
        // Ignore storage errors
      }
      const lowEnd = detectLowEndDevice() || reducedMotion;
      if (lowEnd) {
        setLowEndMode(true);
        setSceneReady(true);
        setLoaderDone(true);
      } else {
        const triggerCanvasLoad = () => {
          setShouldMountCanvas(true);
          if (fallbackTimer) clearTimeout(fallbackTimer);
          detachListeners?.();
        };

        const events = ["pointermove", "pointerdown", "scroll", "keydown", "touchstart"] as const;
        events.forEach((ev) =>
          window.addEventListener(ev, triggerCanvasLoad, { once: true, passive: true })
        );
        detachListeners = () => {
          events.forEach((ev) => window.removeEventListener(ev, triggerCanvasLoad));
        };
        fallbackTimer = setTimeout(triggerCanvasLoad, 4500);
      }
    });

    return () => {
      cancelAnimationFrame(rafId);
      if (fallbackTimer) clearTimeout(fallbackTimer);
      detachListeners?.();
    };
  }, [reducedMotion]);

  const handleSceneReady = useCallback(() => setSceneReady(true), []);
  const handleLoaderFinished = useCallback(() => setLoaderDone(true), []);

  // Mouse parallax tracking without React re-renders
  useEffect(() => {
    if (reducedMotion) return;
    const onPointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = -((e.clientY / window.innerHeight) * 2 - 1);
      telemetryRef.current.mouseX = nx;
      telemetryRef.current.mouseY = ny;
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", onPointerMove);
  }, [reducedMotion]);

  // Initialize Lenis smooth scroll & GSAP ScrollTrigger camera choreography (active when 3D desktop scene runs)
  useEffect(() => {
    if (lowEndMode || reducedMotion) {
      return;
    }

    const lenis = new Lenis({
      lerp: 0.085,
      smoothWheel: true,
    });
    lenisRef.current = lenis;
    lenis.on("scroll", ScrollTrigger.update);

    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const ctx = gsap.context(() => {
      const tel = telemetryRef.current;

      ScrollTrigger.create({
        trigger: "#main-content",
        start: "top top",
        end: "bottom bottom",
        scrub: true,
        onUpdate: (self) => {
          tel.scrollProgress = self.progress;
        },
      });

      // 1. Hero -> Work Monitor Zoom-In
      gsap
        .timeline({
          scrollTrigger: {
            trigger: "#work",
            start: "top bottom",
            end: "top 15%",
            scrub: 0.9,
          },
        })
        .fromTo(
          tel.cameraPos,
          { ...HERO_CAMERA_POSE.pos },
          { x: 0.16, y: 0.94, z: 1.08, ease: "none" }
        )
        .fromTo(
          tel.cameraTarget,
          { ...HERO_CAMERA_POSE.target },
          { x: 0.16, y: 0.88, z: -0.66, ease: "none" },
          0
        );

      gsap
        .timeline({
          scrollTrigger: {
            trigger: "#projects",
            start: "top 80%",
            end: "bottom 45%",
            scrub: 0.9,
          },
        })
        .to(tel.cameraPos, { x: 0.18, y: 1.24, z: 2.35, ease: "none", immediateRender: false })
        .to(
          tel.cameraTarget,
          { x: 0.14, y: 0.76, z: -0.42, ease: "none", immediateRender: false },
          0
        );

      // 2. Skills Book Slide-in & 3D Page-Flip
      gsap
        .timeline({
          scrollTrigger: {
            trigger: "#skills",
            start: "top 92%",
            end: "top 22%",
            scrub: 0.85,
          },
        })
        .to(tel.cameraPos, { x: -0.74, y: 1.32, z: 1.82, ease: "none", immediateRender: false })
        .to(
          tel.cameraTarget,
          { x: -0.82, y: 0.34, z: 0.78, ease: "none", immediateRender: false },
          0
        )
        .to(tel, { bookSlideProgress: 1, ease: "none", immediateRender: false }, 0)
        .to(tel, { bookOpenProgress: 1, ease: "none", immediateRender: false }, 0.2);

      // 3. Second Monitor Retro Mini-Game
      gsap
        .timeline({
          scrollTrigger: {
            trigger: "#arcade",
            start: "top 92%",
            end: "top 22%",
            scrub: 0.9,
          },
        })
        .to(tel.cameraPos, { x: 1.4, y: 0.92, z: 1.18, ease: "none", immediateRender: false })
        .to(
          tel.cameraTarget,
          { x: 2.16, y: 0.82, z: -0.18, ease: "none", immediateRender: false },
          0
        )
        .to(
          tel,
          {
            arcadeFocus: 1,
            bookOpenProgress: 0,
            bookSlideProgress: 0,
            ease: "none",
            immediateRender: false,
          },
          0
        );

      // 4. Glowing Résumé Paper Sheet
      gsap
        .timeline({
          scrollTrigger: {
            trigger: "#resume",
            start: "top 92%",
            end: "top 22%",
            scrub: 0.9,
          },
        })
        .to(tel.cameraPos, { x: 0.96, y: 1.04, z: 1.98, ease: "none", immediateRender: false })
        .to(
          tel.cameraTarget,
          { x: 1.38, y: 0.56, z: 0.72, ease: "none", immediateRender: false },
          0
        )
        .to(tel, { resumeFocus: 1, arcadeFocus: 0, ease: "none", immediateRender: false }, 0);

      // 5. Journey Panorama & Beyond Code
      gsap
        .timeline({
          scrollTrigger: {
            trigger: "#journey",
            start: "top 92%",
            end: "top 22%",
            scrub: 0.9,
          },
        })
        .to(tel.cameraPos, { x: -0.78, y: 2.08, z: 4.12, ease: "none", immediateRender: false })
        .to(tel.cameraTarget, { x: 0.1, y: 0.52, z: -0.2, ease: "none", immediateRender: false }, 0)
        .to(
          tel,
          {
            resumeFocus: 0,
            bookOpenProgress: 0,
            bookSlideProgress: 0,
            ease: "none",
            immediateRender: false,
          },
          0
        );

      // 6. Contact Rotating 3D Blue Business Card
      gsap
        .timeline({
          scrollTrigger: {
            trigger: "#contact",
            start: "top 92%",
            end: "bottom bottom",
            scrub: 0.9,
          },
        })
        .to(tel.cameraPos, { x: -0.22, y: 0.96, z: 2.85, ease: "none", immediateRender: false })
        .to(
          tel.cameraTarget,
          { x: -0.42, y: 0.72, z: 1.02, ease: "none", immediateRender: false },
          0
        )
        .to(tel, { contactFocus: 1, resumeFocus: 0, ease: "none", immediateRender: false }, 0);

      const reveals = gsap.utils.toArray<HTMLElement>(".reveal-blur");
      reveals.forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 24, filter: "blur(8px)" },
          {
            opacity: 1,
            y: 0,
            filter: "blur(0px)",
            duration: 0.75,
            ease: "power3.out",
            clearProps: "filter,transform",
            scrollTrigger: {
              trigger: el,
              start: "top 90%",
              once: true,
            },
          }
        );
      });
    });

    return () => {
      ctx.revert();
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [lowEndMode, reducedMotion]);

  const stopTour = useCallback(() => {
    if (tourCancelRef.current) {
      tourCancelRef.current();
      tourCancelRef.current = null;
    }
    setIsTouring(false);
    setTourLabel("");
  }, []);

  const navigateTo = useCallback(
    (targetId: string) => {
      stopTour();
      const targetEl = document.getElementById(targetId);
      if (!targetEl) return;

      if (lenisRef.current && !reducedMotion) {
        lenisRef.current.scrollTo(targetEl, { offset: -84, duration: 1.35 });
      } else {
        targetEl.scrollIntoView({ behavior: "auto" });
      }
    },
    [reducedMotion, stopTour]
  );

  const handleToggleTour = useCallback(() => {
    if (isTouring) {
      stopTour();
      return;
    }

    let cancelled = false;
    let timerId: ReturnType<typeof setTimeout> | null = null;

    const cleanup = () => {
      cancelled = true;
      if (timerId) clearTimeout(timerId);
      window.removeEventListener("wheel", onUserInterrupt);
      window.removeEventListener("touchstart", onUserInterrupt);
      window.removeEventListener("keydown", onEscInterrupt);
    };

    const onUserInterrupt = () => stopTour();
    const onEscInterrupt = (e: KeyboardEvent) => {
      if (e.key === "Escape") stopTour();
    };

    window.addEventListener("wheel", onUserInterrupt, { passive: true, once: true });
    window.addEventListener("touchstart", onUserInterrupt, { passive: true, once: true });
    window.addEventListener("keydown", onEscInterrupt);

    tourCancelRef.current = cleanup;
    setIsTouring(true);

    const runStep = (idx: number) => {
      if (cancelled || idx >= TOUR_STOPS.length) {
        if (!cancelled) stopTour();
        return;
      }

      const stop = TOUR_STOPS[idx];
      setTourLabel(`${stop.label} (${idx + 1}/${TOUR_STOPS.length})`);
      const el = document.getElementById(stop.id);
      if (el) {
        if (lenisRef.current && !reducedMotion) {
          lenisRef.current.scrollTo(el, { offset: -84, duration: 1.65 });
        } else {
          el.scrollIntoView({ behavior: "auto" });
        }
      }

      timerId = setTimeout(() => runStep(idx + 1), reducedMotion ? 1600 : 2800);
    };

    runStep(0);
  }, [isTouring, reducedMotion, stopTour]);

  const handleToggleLowEnd = useCallback(() => {
    setLowEndMode((prev) => {
      const next = !prev;
      if (!next) setShouldMountCanvas(true);
      return next;
    });
    setSceneReady(true);
  }, []);

  const openCloud = useCallback(() => {
    setCloudOpen(true);
    unlock("cloud_rack");
  }, [unlock]);

  const openQuantum = useCallback(() => {
    setQuantumOpen(true);
    unlock("quantum_drag");
  }, [unlock]);

  const openOdisha = useCallback(
    (kind: "konark" | "pattachitra") => {
      setOdishaKind(kind);
      unlock("odisha_heritage");
    },
    [unlock]
  );

  const openTerminal = useCallback(() => {
    setTerminalOpen(true);
  }, []);

  const openBeyond = useCallback(() => {
    navigateTo("beyond");
  }, [navigateTo]);

  return (
    <div
      data-theme={isLightTheme ? "light" : "dark"}
      className="relative min-h-[100dvh] bg-[var(--bg-void)] text-[var(--text-main)] transition-colors duration-500"
    >
      {!loaderDone && shouldMountCanvas && !lowEndMode && (
        <LoadingScreen
          sceneReady={sceneReady}
          reducedMotion={reducedMotion}
          onFinished={handleLoaderFinished}
        />
      )}

      <CustomCursor reducedMotion={reducedMotion} />

      {lowEndMode || !sceneReady ? (
        <DeskFallback lightsOff={lightsOff} lightingPhase={resolvedPhase} />
      ) : null}

      {!lowEndMode && shouldMountCanvas ? (
        <DeskCanvas
          telemetry={telemetryRef}
          lightsOff={lightsOff}
          lightingPhase={resolvedPhase}
          reducedMotion={reducedMotion}
          bookOpenedManually={bookOpenedManually}
          paused={
            cloudOpen ||
            quantumOpen ||
            odishaKind !== null ||
            terminalOpen ||
            padlockOpen ||
            chatOpen ||
            achievementsOpen ||
            menuOpen
          }
          onSceneReady={handleSceneReady}
          onOpenCloud={openCloud}
          onOpenQuantum={openQuantum}
          onOpenTerminal={openTerminal}
          onOpenOdisha={openOdisha}
          onToggleRadio={toggleRadioRaw}
          onOpenBeyond={openBeyond}
          radioPlaying={radioPlaying}
        />
      ) : null}

      <div className="night-vignette pointer-events-none fixed inset-0 z-[5]" aria-hidden="true" />
      <div
        className="film-grain-overlay pointer-events-none fixed inset-0 z-[60]"
        aria-hidden="true"
      />

      <div
        aria-hidden="true"
        className={`pointer-events-none fixed -top-40 left-[15%] z-[4] h-[520px] w-[520px] rounded-full bg-[#f5a54a]/10 blur-[130px] transition-opacity duration-700 ${
          lightsOff ? "opacity-0" : "opacity-100"
        }`}
      />

      <NavbarAndDrawer
        lightsOff={lightsOff}
        menuOpen={menuOpen}
        lightingChoice={lightingChoice}
        resolvedPhase={resolvedPhase}
        onChangeLighting={(choice) => {
          setLightingChoice(choice);
          if (choice === "day") setLightsOff(false);
        }}
        onPullCord={() => {
          const next = !lightsOff;
          setLightsOff(next);
          if (!next) {
            setLightingChoice("day");
          }
        }}
        onTurnLightsOn={() => {
          setLightsOff(false);
          setLightingChoice("day");
        }}
        onCloseMenu={() => setMenuOpen(false)}
        onOpenMenu={() => setMenuOpen(true)}
        isTouring={isTouring}
        tourLabel={tourLabel}
        onToggleTour={handleToggleTour}
        onNavigate={navigateTo}
        lowEndMode={lowEndMode}
        onToggleLowEnd={handleToggleLowEnd}
        unlockedCount={unlockedIds.length}
        onOpenAchievements={() => setAchievementsOpen(true)}
        radioPlaying={radioPlaying}
        onToggleRadio={toggleRadioRaw}
        onOpenTerminal={openTerminal}
        onOpenCloud={openCloud}
        onOpenQuantum={openQuantum}
      />

      <main
        id="main-content"
        tabIndex={-1}
        className="pointer-events-none relative z-10 outline-none"
      >
        <HeroSection
          onNavigate={navigateTo}
          onOpenTerminal={openTerminal}
          onOpenCloud={openCloud}
          onOpenQuantum={openQuantum}
          onOpenOdisha={() => openOdisha("konark")}
          onToggleRadio={toggleRadioRaw}
          radioPlaying={radioPlaying}
        />
        <WorkSection
          reducedMotion={reducedMotion}
          vaultUnlocked={vaultUnlocked}
          onOpenPadlock={() => setPadlockOpen(true)}
        />
        <div className="pointer-events-auto">
          <SkillsBookSection
            bookOpenedManually={bookOpenedManually}
            onToggleBook={() => setBookOpenedManually((prev) => !prev)}
          />
          <RetroMiniGame reducedMotion={reducedMotion} />
          <ResumeSection />
          <JourneySection reducedMotion={reducedMotion} />
        </div>
        <BeyondCodeSection radioPlaying={radioPlaying} onToggleRadio={toggleRadioRaw} />
        <div className="pointer-events-auto">
          <ContactSection
            lowEndMode={lowEndMode}
            reducedMotion={reducedMotion}
            onToggleLowEnd={handleToggleLowEnd}
            onInspectGlobe={() => unlock("first_visit")}
          />
        </div>
      </main>

      {/* Lazy-Loaded Interactive Prop Overlays & Robot Companion */}
      <CloudDevOpsModal open={cloudOpen} onClose={() => setCloudOpen(false)} />
      <QuantumModal open={quantumOpen} onClose={() => setQuantumOpen(false)} />
      <OdishaHeritageModal kind={odishaKind} onClose={() => setOdishaKind(null)} />
      <MonitorTerminal
        open={terminalOpen}
        onClose={() => setTerminalOpen(false)}
        vaultUnlocked={vaultUnlocked}
        onCommandRun={() => unlock("terminal_hacker")}
        reducedMotion={reducedMotion}
      />
      <PadlockModal
        open={padlockOpen}
        onClose={() => setPadlockOpen(false)}
        onUnlocked={() => {
          setVaultUnlocked(true);
          try {
            localStorage.setItem(VAULT_UNLOCKED_KEY, "1");
          } catch {
            // Ignore storage errors
          }
          unlock("cipher_cracker");
        }}
      />
      <RobotCompanion
        reducedMotion={reducedMotion}
        chatOpen={chatOpen}
        onOpenChat={() => {
          setChatOpen(true);
          unlock("robot_chat");
        }}
        onCloseChat={() => setChatOpen(false)}
      />
    </div>
  );
}

export default function PortfolioExperience() {
  return (
    <AchievementsProvider>
      <PortfolioShell />
    </AchievementsProvider>
  );
}
