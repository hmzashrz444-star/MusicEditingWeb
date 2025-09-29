export const initializeKeyboardHandler = (onKeyPress, setEditList,startTime) => {
    const audioFiles = {
        A: new Audio('/audio/pianoChords/a-3.mp3'),
        C: new Audio('/audio/pianoChords/a-4.mp3'),
        E: new Audio('/audio/pianoChords/a-5.mp3'),
        T: new Audio('/audio/pianoChords/a3.mp3'),
        J: new Audio('/audio/pianoChords/c5.mp3'),
        N: new Audio('/audio/pianoChords/a4.mp3'),
        P: new Audio('/audio/pianoChords/a5.mp3'),
        G: new Audio('/audio/pianoChords/b3.mp3'),
        B: new Audio('/audio/pianoChords/b4.mp3'),
        K: new Audio('/audio/pianoChords/b5.mp3'),
        V: new Audio('/audio/pianoChords/c-3.mp3'),
        O: new Audio('/audio/pianoChords/c-4.mp3'),
    };

    const playAudio = (key) => {
        const audio = audioFiles[key];
        if (audio) {
            audio.currentTime = 0; // Rewind to start
            audio.play();
            const currentTime = new Date()
            const startPosition = (currentTime - startTime) / 1000
            const playedAudioPath = audio?.currentSrc.substring(audio?.currentSrc.indexOf("/", audio?.currentSrc.indexOf("//") + 2))
            setEditList((prev) => [...prev, { audioUrl: playedAudioPath, startPosition: startPosition, noEffect: true }])
        }
    };

    const handleKeyDown = (event) => {
        const key = event.key.toUpperCase();
        playAudio(key);
        if (onKeyPress) {
            onKeyPress(key);
        }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
        window.removeEventListener('keydown', handleKeyDown);
    };
};
