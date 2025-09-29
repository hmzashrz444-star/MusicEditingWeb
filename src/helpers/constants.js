import { svgImages } from "@/assets/utils/utils";

export const sidebarList = [
  //dont change id of any object just add new field and give it new and unique id 
  {
    id: 0,
    name: 'Edit Audio',
    icon: svgImages.editIcon,
    dropdown: true,
    dropdownItem: [
      {
        name: 'Cut',
        apply: [false, false, false]
      },
      {
        name: 'Copy',
        apply: [false, false, false]
      },
      {
        name: 'Paste',
        apply: [false, false, false]
      },
      // {
      //   name: 'Fade in/Out',
      //   value: 0,
      //   slider: true,
      //   range: [0, 1]
      // },
      {
        name: 'Volume',
        value: [1, 1, 1],
        defaultValue:1,
        slider: true,
        range: [0, 1],
        step: 0.1
      },
    ]
  },
  {
    id: 1,
    name: 'Effects / Filters',
    icon: svgImages.effectIcon,
    dropdown: true,
    dropdownItem: [
      {
        name: 'Reverb',
        apply: [false, false, false]
      },
      {
        name: 'Delay',
        apply: [false, false, false]
      },
      {
        name: 'Equalization',
        apply: [false, false, false]
      },
      {
        name: 'Compress',
        value: [0, 0, 0],
        defaultValue:0,
        slider: true,
        range: [-100, 0],
        step: 1
      },
      {
        name: 'Distortion',
        value: [0, 0, 0],
        defaultValue:0,
        slider: true,
        range: [0, 1],
        step: 0.1
      },
    ]
  },
  {
    id: 2,
    name: 'Pitch Shifting',
    icon: svgImages.pitchIcon,
    dropdown: true,
    dropdownItem: [
      {
        name: 'Pitch',
        slider: true,
        value: [0, 0, 0],
        defaultValue:0,
        level: 'High',
        range: [-12, 12],
        step: 0.1
      },
      // {
      //   name: 'Volume',
      //   slider: true,
      //   value: 0,
      //   level: 'Med',
      //   speed: '1.5x',
      //   range: [0, 1]
      // },
      {
        name: 'Speed',
        slider: true,
        value: [1, 1, 1],
        defaultValue:1,
        level: 'Low',
        speed: '3x',
        range: [1, 3],
        step: 0.5
      },
    ]
  },
  // {
  //   id: 3,
  //   name: 'Loop & Sample Playback',
  //   icon: svgImages.loopIcon,
  //   dropdown: false,
  // },
  // {
  //   id: 4,
  //   name: 'Noise Reduction',
  //   icon: svgImages.noiseIcon,
  //   dropdown: true,
  //   dropdownItem: [{
  //     name: 'Reduce Background Noise:',
  //     slider: true,
  //     value: 0,
  //     range: [0, 1]
  //   }]
  // },
  // {
  //   id: 5,
  //   name: 'Merging Audios',
  //   icon: svgImages.mergeIcon,
  //   dropdown: false,
  // },
  // {
  //   id: 6,
  //   name: 'Sound Layering',
  //   icon: svgImages.layeringIcon,
  //   dropdown: false,
  // },
  {
    id: 7,
    name: 'Beats',
    icon: svgImages.beatIcon,
    dropdown: true,
    dropdownItem: [
      {
        name: '',
        slider: true,
        value: [0, 0, 0],
        defaultValue:0,
        speed: 'Bass',
        range: [-12, 12],
        step: 1

      },
      {
        name: '',
        slider: true,
        value: [0.5,0.5,0.5],
        defaultValue:0.5,
        speed: 'Gain',
        range: [0, 1],
        step:0.1
      },
      {
        name: '',
        slider: true,
        value: [0, 0, 0],
        defaultValue:0,
        speed: 'Balance',
        range: [-1, 1],
        step: 1

      },
      // {
      //   name: '',
      //   slider: true,
      //   value: 0,
      //   speed: 'Loudness',
      //   range: [0, 1]

      // },
    ]
  },
  {
    id: 8,
    name: 'Keyboard Chord',
    icon: svgImages.chordIcon,
    dropdown: false,
  },
  // {
  //   id: 9,
  //   name: 'Tone Detection',
  //   icon: svgImages.toneIcon,
  //   dropdown: false,
  // },
  {
    id: 10,
    name: 'Export Music',
    icon: svgImages.exportIcon,
    dropdown: false,
  },
  // {
  //   id: 11,
  //   name: 'Open Modal',
  //   icon: svgImages.equilizarBar,
  //   dropdown: false,
  // }
]

export const musicData = {
  1: [
    { title: '/audio/song1.wav', artist: 'Queen' },
    { title: '/audio/song2.wav', artist: 'Led Zeppelin' },
    { title: '/audio/song3.wav', artist: 'Eagles' },
    { title: 'Smoke on the Water', artist: 'Deep Purple' },
    { title: 'Sweet Child O\' Mine', artist: 'Guns N\' Roses' },
    { title: 'Born to Run', artist: 'Bruce Springsteen' },
    { title: 'Comfortably Numb', artist: 'Pink Floyd' },
    { title: 'Dream On', artist: 'Aerosmith' },
    { title: 'Free Bird', artist: 'Lynyrd Skynyrd' },
    { title: 'Paint It Black', artist: 'The Rolling Stones' },
  ],
  2: [
    { title: 'Blinding Lights', artist: 'The Weeknd' },
    { title: 'Shape of You', artist: 'Ed Sheeran' },
    { title: 'Levitating', artist: 'Dua Lipa' },
    { title: 'Uptown Funk', artist: 'Mark Ronson ft. Bruno Mars' },
    { title: 'Can\'t Stop the Feeling!', artist: 'Justin Timberlake' },
    { title: 'Bad Guy', artist: 'Billie Eilish' },
    { title: 'Senorita', artist: 'Shawn Mendes & Camila Cabello' },
    { title: 'Havana', artist: 'Camila Cabello' },
    { title: 'Sorry', artist: 'Justin Bieber' },
    { title: 'Shake It Off', artist: 'Taylor Swift' },
  ],
  3: [
    { title: 'So What', artist: 'Miles Davis' },
    { title: 'Take Five', artist: 'Dave Brubeck' },
    { title: 'Blue in Green', artist: 'Bill Evans' },
    { title: 'All Blues', artist: 'Miles Davis' },
    { title: 'In a Sentimental Mood', artist: 'Duke Ellington' },
    { title: 'My Favorite Things', artist: 'John Coltrane' },
    { title: 'Moanin\'', artist: 'Art Blakey' },
    { title: 'Birdland', artist: 'Weather Report' },
    { title: 'A Night in Tunisia', artist: 'Dizzy Gillespie' },
    { title: 'Round Midnight', artist: 'Thelonious Monk' },
  ],
  4: [
    { title: 'Fur Elise', artist: 'Ludwig van Beethoven' },
    { title: 'The Four Seasons', artist: 'Antonio Vivaldi' },
    { title: 'Canon in D', artist: 'Johann Pachelbel' },
    { title: 'Clair de Lune', artist: 'Claude Debussy' },
    { title: 'Moonlight Sonata', artist: 'Ludwig van Beethoven' },
    { title: 'The Blue Danube', artist: 'Johann Strauss II' },
    { title: 'Toccata and Fugue in D minor', artist: 'Johann Sebastian Bach' },
    { title: 'Symphony No. 5', artist: 'Ludwig van Beethoven' },
    { title: 'Swan Lake', artist: 'Pyotr Ilyich Tchaikovsky' },
    { title: 'Carmen', artist: 'Georges Bizet' },
  ],
  5: [
    { title: 'Sicko Mode', artist: 'Travis Scott' },
    { title: 'God\'s Plan', artist: 'Drake' },
    { title: 'HUMBLE.', artist: 'Kendrick Lamar' },
    { title: 'Old Town Road', artist: 'Lil Nas X' },
    { title: 'Rockstar', artist: 'Post Malone' },
    { title: 'Lucid Dreams', artist: 'Juice WRLD' },
    { title: 'Suge', artist: 'DaBaby' },
    { title: 'Bodak Yellow', artist: 'Cardi B' },
    { title: 'Money Trees', artist: 'Kendrick Lamar' },
    { title: 'Nonstop', artist: 'Drake' },
  ],
};





export const fadeIn = (gainNodeRef, duration = 1) => {
  const gainNode = gainNodeRef.current;
  if (gainNode) {
    gainNode.gain.setValueAtTime(0, Tone.now());
    gainNode.gain.linearRampToValueAtTime(1, Tone.now() + duration);
  }
};

export const fadeOut = (gainNodeRef, duration = 1) => {
  const gainNode = gainNodeRef.current;
  if (gainNode) {
    gainNode.gain.setValueAtTime(1, Tone.now());
    gainNode.gain.linearRampToValueAtTime(0, Tone.now() + duration);
  }
};

export const generateCompressorSettings = (threshold) => {
  const ratio = 4 + (-threshold / 20);
  const attack = 0.003 + (-threshold / 10000);
  const release = 0.25 + (-threshold / 1000);
  const knee = 30 + (-threshold / 10);

  return {
    threshold: threshold,
    ratio: ratio,
    attack: attack,
    release: release,
    knee: knee
  };
};


// Create a distortion curve
export const makeDistortionCurve = (amount) => {
  const k = typeof amount === "number" ? amount : 50;
  const n_samples = 44100;
  const curve = new Float32Array(n_samples);
  const deg = Math.PI / 180;

  for (let i = 0; i < n_samples; i++) {
    const x = (i * 2) / n_samples - 1;
    curve[i] = ((3 + k) * x * 20 * deg) / (Math.PI + k * Math.abs(x));
  }
  return curve;
};

export const createReverbImpulseResponse = (context, duration, decay, reverse) => {
  const sampleRate = context.sampleRate;
  const length = sampleRate * duration;
  const impulse = context.createBuffer(2, length, sampleRate);
  const impulseL = impulse.getChannelData(0);
  const impulseR = impulse.getChannelData(1);

  for (let i = 0; i < length; i++) {
    const n = reverse ? length - i : i;
    impulseL[i] = (Math.random() * 2 - 1) * Math.pow(1 - n / length, decay);
    impulseR[i] = (Math.random() * 2 - 1) * Math.pow(1 - n / length, decay);
  }

  return impulse;
};