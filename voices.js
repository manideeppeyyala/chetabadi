// Written by the recording studio. The owner's own recordings.
for (const [id, src] of Object.entries({})) {
  const line = id.replace(/-[mf]$/, '');
  if (line === id) { delete VOICES[id + '-m']; delete VOICES[id + '-f']; }
  VOICES[id] = src; delete CUES[line];
}
