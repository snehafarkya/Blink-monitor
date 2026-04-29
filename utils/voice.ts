const lines = [
  "Wow. Blinking is optional now?",
  "Even robots blink more than you.",
  "Your eyes are fighting for survival.",
  "This is concerning behavior.",
  "You do know humans are supposed to blink, right?",
  "Your screen is not going anywhere.",
  "At this point you're buffering in real life.",
  "Blink please. I am begging you.",
  // "You stare like a haunted Victorian child.",
  "This is not a staring contest.",
  "Your eyes deserve better treatment.",
];

let lastSpoken = "";

export const speak = () => {
  const available = lines.filter(
    (line) => line !== lastSpoken
  );

  const random =
    available[Math.floor(Math.random() * available.length)];

  lastSpoken = random;

  const utterance = new SpeechSynthesisUtterance(random);

  // Female-ish tuning
  utterance.rate = 1;
  utterance.pitch = 1.2;
  utterance.volume = 1;

  // Get available voices
  const voices = speechSynthesis.getVoices();

  // Try to find female voice
  const femaleVoice =
    voices.find((voice) =>
      voice.name.toLowerCase().includes("female")
    ) ||
    voices.find((voice) =>
      voice.name.toLowerCase().includes("zira")
    ) ||
    voices.find((voice) =>
      voice.name.toLowerCase().includes("samantha")
    ) ||
    voices.find((voice) =>
      voice.name.toLowerCase().includes("google uk english female")
    ) ||
    voices[0];

  if (femaleVoice) {
    utterance.voice = femaleVoice;
  }

  speechSynthesis.cancel();
  speechSynthesis.speak(utterance);
};