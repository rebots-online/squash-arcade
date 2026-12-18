// Portraits exist for the page lifetime only. Never serialize these into match state.
const slots = {
  p1: { image: null, listeners: new Set() },
  p2: { image: null, listeners: new Set() }
};

export function subscribePortrait(slot, callback) {
  const state = slots[slot];
  state.listeners.add(callback);
  callback(state.image);
  return () => state.listeners.delete(callback);
}

export function setPortrait(slot, image) {
  const state = slots[slot];
  state.image = image;
  for (const callback of state.listeners) callback(image);
}
