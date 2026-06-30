const state = { enabled: false, volume: 0.45 };

export function setSoundEnabled(value) {
  state.enabled = Boolean(value);
}

export function playSound(name) {
  if (!state.enabled) return;
  const audio = new Audio(`/assets/sounds/${name}.mp3`);
  audio.volume = state.volume;
  audio.play().catch(() => {});
}
