// Original waltz in D major. Each bar is a bass note, two harmony notes,
// and six eighth-note melody slots. A zero holds the previous note.
const verse = [
  [50, 57, 66, 74,0,78,81,78,74],
  [45, 61, 64, 76,0,73,76,81,0],
  [47, 59, 66, 83,81,78,0,74,78],
  [42, 57, 61, 76,0,73,0,69,0],
  [43, 59, 62, 71,74,79,0,83,0],
  [50, 57, 66, 81,78,74,0,78,81],
  [40, 55, 59, 79,76,71,76,79,83],
  [45, 61, 67, 81,0,0,0,73,76],
];
const refrain = [
  [43, 59, 62, 83,0,86,85,83,81],
  [50, 57, 66, 78,0,81,0,74,0],
  [40, 55, 59, 76,79,83,0,81,79],
  [45, 61, 64, 76,0,73,0,69,0],
  [47, 59, 66, 74,78,83,81,78,74],
  [43, 59, 62, 79,0,76,0,71,74],
  [45, 61, 67, 73,76,81,79,76,73],
  [50, 57, 66, 74,0,0,0,0,0],
];

// Render once, so changing pages or throttling timers won't interrupt the rhythm.
async function renderWaltz() {
  const score = [...verse, ...refrain, ...verse, ...refrain];
  const beat = 60 / 116;
  const length = score.length * 3 * beat;
  const rate = 32000;
  const ctx = new OfflineAudioContext(1, Math.round(rate*length), rate);
  const piano = ctx.createPeriodicWave(new Float32Array(7), new Float32Array([0,1,.36,.17,.06,.045,.02]));
  function play(key:number, start:number, duration:number, level:number) {
    const tone = ctx.createOscillator();
    tone.setPeriodicWave(piano);
    tone.frequency.value = 440 * 2 ** ((key-69)/12);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0,start);
    gain.gain.linearRampToValueAtTime(level,start+.012);
    gain.gain.exponentialRampToValueAtTime(level*.32,start+.17);
    gain.gain.exponentialRampToValueAtTime(.00001,Math.min(length,start+duration));
    tone.connect(gain).connect(ctx.destination);
    tone.start(start);
    tone.stop(start+duration);
  }
  score.forEach(([bass,low,high,...tune],bar)=>{
    const time = bar*3*beat;
    play(bass,time,1.48,.105);
    for(const offbeat of [1,2]){
      play(low,time+beat*offbeat,.57,.044);
      play(high,time+beat*offbeat+.013,.62,.041);
    }
    tune.forEach((key,i)=>{
      if(!key) return;
      const start=time+i*beat/2;
      play(key,start,tune[i+1]? .86 : 1.4,i===0?.115:.092);
      if(bar>=16 && i%2===0) play(key-12,start+.02,.84,.034);
    });
  });
  return ctx.startRendering();
}

export function setupMusic(button: HTMLButtonElement) {
  let player: AudioContext | undefined;
  let recording: Promise<AudioBuffer> | undefined;
  function update() {
    button.setAttribute("aria-pressed",String(!!player));
    button.title = player ? "Stop classical music" : "Play classical music";
    button.setAttribute("aria-label",button.title);
  }
  button.onclick = async () => {
    if (player) {
      player.close();
      player = undefined;
      update();
      return;
    }
    const ctx = new AudioContext();
    player = ctx;
    update();
    try {
      await ctx.resume();
      recording ??= renderWaltz();
      const buffer = await recording;
      if (ctx !== player) return;
      const source = ctx.createBufferSource();
      source.buffer = buffer;
      source.loop = true;
      source.connect(ctx.destination);
      source.start();
    } catch {
      if (ctx !== player) return;
      ctx.close();
      player = undefined;
      recording = undefined;
      update();
      button.title = "Music unavailable. Click to retry.";
    }
  };
}
