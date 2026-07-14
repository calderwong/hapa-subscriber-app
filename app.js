// HAPA.AI // Broadcast Terminal JS Orchestrator (Subscriber Node)

document.addEventListener("DOMContentLoaded", () => {

  // DOM Elements
  const video = document.getElementById("livePlayer");
  const fallbackOverlay = document.getElementById("fallbackOverlay");
  const phonePipOverlay = document.getElementById("phonePipOverlay");
  const activeSourceLabel = document.getElementById("activeSourceLabel");
  const streamUrlLabel = document.getElementById("streamUrlLabel");

  const tarotIframe = document.getElementById("tarotIframe");
  const tarotUrlLabel = document.getElementById("tarotUrlLabel");
  const tarotSourceLabel = document.getElementById("tarotSourceLabel");

  const bridgeState = document.getElementById("bridgeState");
  const bridgeLatency = document.getElementById("bridgeLatency");
  const bridgeDevice = document.getElementById("bridgeDevice");

  const deviceMesh = document.getElementById("deviceMesh");

  const valAlpha = document.getElementById("valAlpha");
  const valBeta = document.getElementById("valBeta");
  const valGamma = document.getElementById("valGamma");

  const barAlpha = document.getElementById("barAlpha");
  const barBeta = document.getElementById("barBeta");
  const barGamma = document.getElementById("barGamma");

  const telemetryBitrate = document.getElementById("telemetryBitrate");
  const telemetryUptime = document.getElementById("telemetryUptime");

  const systemLogs = document.querySelector(".system-logs");

  // Stream States
  let hlsInstance = null;
  let currentStreamUrl = "";
  let lastState = null;
  let lastSyncedTarotUrl = "";

  const localFallbackVideoUrl = "/Users/calderwong/Desktop/Documentation_reader/Architecting_Hapa__Building_a_Local-First_Agentic_Operating_Sys.mp4";

  // LOG HELPER
  function addLog(text) {
    const entry = document.createElement("div");
    entry.className = "log-entry";

    const timeSpan = document.createElement("span");
    timeSpan.className = "log-time";
    timeSpan.textContent = `[${telemetryUptime.textContent || "00:00:00"}]`;

    const textSpan = document.createElement("span");
    textSpan.className = "log-text";
    textSpan.textContent = text;

    entry.appendChild(timeSpan);
    entry.appendChild(textSpan);
    systemLogs.appendChild(entry);

    // Auto-scroll logs
    systemLogs.scrollTop = systemLogs.scrollHeight;
  }

  // 1. INLINE HLS/MP4 PLAYER
  function loadStream(url) {
    if (currentStreamUrl === url) return;
    currentStreamUrl = url;

    if (hlsInstance) {
      hlsInstance.destroy();
      hlsInstance = null;
    }

    console.log(`Loading HLS feed: ${url}`);
    const isHls = url.toLowerCase().includes(".m3u8");

    if (isHls && Hls.isSupported()) {
      hlsInstance = new Hls({
        lowLatencyMode: true,
        backBufferLength: 90
      });
      hlsInstance.loadSource(url);
      hlsInstance.attachMedia(video);

      hlsInstance.on(Hls.Events.MANIFEST_PARSED, () => {
        fallbackOverlay.style.opacity = "0";
        setTimeout(() => fallbackOverlay.style.display = "none", 500);
        video.play().catch(e => console.log("Playback blocked:"));
      });

      hlsInstance.on(Hls.Events.ERROR, (event, data) => {
        if (data.fatal) {
          console.warn("HLS fatal error, showing local fallback");
          showOfflineFallback();
        }
      });
    } else {
      video.src = url;
      video.load();
      video.play()
        .then(() => {
          fallbackOverlay.style.opacity = "0";
          setTimeout(() => fallbackOverlay.style.display = "none", 500);
        })
        .catch(err => {
          console.log("Local playback offline:", err);
          showOfflineFallback();
        });
    }
  }

  function showOfflineFallback() {
    if (currentStreamUrl === localFallbackVideoUrl) return;
    currentStreamUrl = localFallbackVideoUrl;

    fallbackOverlay.style.display = "flex";
    setTimeout(() => fallbackOverlay.style.opacity = "1", 50);

    video.src = localFallbackVideoUrl;
    video.loop = true;
    video.muted = true;
    video.play().catch(e => console.log("Local playback loop paused."));
  }

  // 2. LISTEN ON BROADCAST STATE CHANNEL
  const channel = new BroadcastChannel('hapa-live-bridge');

  channel.onmessage = (event) => {
    const state = event.data;
    if (!state) return;

    // A. Sync Stream Sources & Playback
    if (state.isLiveMode) {
      activeSourceLabel.textContent = "LIVE BROADCAST FEED (TEST)";
      streamUrlLabel.textContent = state.streamUrl;
      loadStream(state.streamUrl);
    } else {
      activeSourceLabel.textContent = "LOCAL HLS ENDPOINT";
      streamUrlLabel.textContent = "http://localhost:8000/live/stream.m3u8";
      if (currentStreamUrl !== localFallbackVideoUrl) {
        showOfflineFallback();
      }
    }

    if (state.isPlaying && video.paused) {
      video.play().catch(e => {});
    } else if (!state.isPlaying && !video.paused) {
      video.pause();
    }

    // Sync Tarot Stream URL
    if (state.tarotUrl && state.tarotUrl !== lastSyncedTarotUrl) {
      lastSyncedTarotUrl = state.tarotUrl;
      try {
        const currentUrlObj = new URL(tarotIframe.src);
        const targetUrlObj = new URL(state.tarotUrl);

        // Only load/change src if the origin (port) or target view parameter actually changed
        if (currentUrlObj.origin !== targetUrlObj.origin ||
            currentUrlObj.searchParams.get("view") !== targetUrlObj.searchParams.get("view")) {

          let targetUrl = state.tarotUrl;
          if (!targetUrl.includes('role=subscriber')) {
            targetUrl = targetUrl.includes('?')
              ? `${targetUrl}&role=subscriber`
              : `${targetUrl}?role=subscriber`;
          }
          tarotIframe.src = targetUrl;
          tarotUrlLabel.textContent = state.tarotUrl;
          tarotSourceLabel.textContent = targetUrlObj.port ? `PORT ${targetUrlObj.port}` : targetUrlObj.hostname.toUpperCase();
        } else {
          // If origin and view match, just sync label text content without physical iframe reloads
          tarotUrlLabel.textContent = state.tarotUrl;
          tarotSourceLabel.textContent = targetUrlObj.port ? `PORT ${targetUrlObj.port}` : targetUrlObj.hostname.toUpperCase();
        }
      } catch (e) {
        console.warn("Error comparing Tarot URLs:", e);
      }
    }

    // Log changes
    if (!lastState || lastState.isLiveMode !== state.isLiveMode) {
      addLog(`Stream source flipped: ${state.isLiveMode ? "Live Test HLS Feed" : "Local loopback default"}`);
    }

    // B. Sync Phone Connection Metadata
    if (state.isPhoneConnected) {
      bridgeState.textContent = "CONNECTED (WEBRTC)";
      bridgeState.style.color = "var(--green)";
      bridgeDevice.textContent = "iPhone 15 Pro";
      bridgeLatency.textContent = state.bitrate !== "0.0 Mbps" ? `${Math.floor(10 + Math.random() * 6)} ms` : "-- ms";

      if (state.isPhoneCamActive) {
        phonePipOverlay.style.display = "flex";
      } else {
        phonePipOverlay.style.display = "none";
      }
    } else {
      bridgeState.textContent = "OFFLINE";
      bridgeState.style.color = "var(--ink)";
      bridgeDevice.textContent = "--";
      bridgeLatency.textContent = "-- ms";
      phonePipOverlay.style.display = "none";
    }

    if (!lastState || lastState.isPhoneConnected !== state.isPhoneConnected) {
      addLog(`Phone WebRTC Bridge state: ${state.isPhoneConnected ? "Connected" : "Disconnected"}`);
    }
    if (lastState && lastState.isPhoneCamActive !== state.isPhoneCamActive) {
      addLog(`Phone Cam PIP Overlay: ${state.isPhoneCamActive ? "Enabled" : "Disabled"}`);
    }

    // C. Sync Gyroscope Mesh & Video Panning
    const alpha = state.gyro.alpha;
    const beta = state.gyro.beta;
    const gamma = state.gyro.gamma;

    valAlpha.textContent = `${alpha}°`;
    valBeta.textContent = `${beta}°`;
    valGamma.textContent = `${gamma}°`;

    // Sync HUD progress bars
    barAlpha.style.width = `${(alpha / 360) * 100}%`;
    barBeta.style.width = `${((beta + 180) / 360) * 100}%`;
    barGamma.style.width = `${((gamma + 90) / 180) * 100}%`;

    // Rotate 3D device card in sync
    deviceMesh.style.transform = `rotateX(${beta + 25}deg) rotateY(${gamma - 25}deg) rotateZ(${alpha}deg)`;

    // Mirror gyroscopic panning
    if (state.isPhoneConnected) {
      const panX = (gamma / 90) * 30;
      const panY = (beta / 180) * 30;
      video.style.transform = `scale(1.08) translate(${panX}px, ${panY}px)`;

      if (state.isPhoneCamActive) {
        phonePipOverlay.style.transform = `rotate(${gamma / 3}deg)`;
      }
    } else {
      video.style.transform = "scale(1)";
    }

    // D. Sync Global Telemetry readouts
    telemetryUptime.textContent = state.uptime;
    telemetryBitrate.textContent = state.bitrate;

    lastState = state;
  };

  // Initialize offline default state
  showOfflineFallback();
  addLog("Subscriber Node listening on hapa-live-bridge channel.");
});
