import React, { useEffect, useRef, useState } from 'react';
import GradientLine from './GradientLine';
import { useDispatch, useSelector } from 'react-redux';
import { setPlayedChordList } from '@/redux/Slice';

const KeyboardChords = ({ animateClass, showKeyboardChords, invisibleKeyboard, setEditList }) => {
    const { multiTrackCurrentTime, playedChordList } = useSelector(state => state.user)
    const dispatch = useDispatch()
    const [pressedKey, setPressedKey] = useState(null);
    const startTimeRef = useRef(0)
    const playedChordRef = useRef(null)

    const initializeKeyboardHandler = () => {
        const audioFiles = {
            A: new Audio('/audio/pianoChords/aircraft.mp3'),
            C: new Audio('/audio/pianoChords/animal.mp3'),
            E: new Audio('/audio/pianoChords/bass.mp3'),
            T: new Audio('/audio/pianoChords/digital.mp3'),
            J: new Audio('/audio/pianoChords/hud.mp3'),
            N: new Audio('/audio/pianoChords/electricity.mp3'),
            P: new Audio('/audio/pianoChords/lasergun.mp3'),
            G: new Audio('/audio/pianoChords/machinery.mp3'),
            B: new Audio('/audio/pianoChords/metallic.mp3'),
            K: new Audio('/audio/pianoChords/nature.mp3'),
            V: new Audio('/audio/pianoChords/radio.mp3'),
            O: new Audio('/audio/pianoChords/robotic.mp3'),
        };

        const playAudio = (key) => {
            const audio = audioFiles[key];
            if (audio) {
                audio.currentTime = 0; // Rewind to start
                audio.play();
                const playedAudioPath = audio?.currentSrc.substring(audio?.currentSrc.indexOf("/", audio?.currentSrc.indexOf("//") + 2))
                setEditList((prev) => [...prev, { audioUrl: playedAudioPath, startPosition: startTimeRef.current, noEffect: true, volume: 1 }])
                dispatch(setPlayedChordList(playedChordRef.current ? [...playedChordRef.current, { audioUrl: playedAudioPath, startPosition: startTimeRef.current, noEffect: true, volume: 1 }] : [{ audioUrl: playedAudioPath, startPosition: startTimeRef.current, noEffect: true, volume: 1 }]))
            }
        };

        const handleKeyDown = (event) => {
            const key = event.key.toUpperCase();
            playAudio(key);
            setPressedKey(key);

        };


        window.addEventListener('keydown', handleKeyDown);

        return () => {
            window.removeEventListener('keydown', handleKeyDown);
        };
    };

    useEffect(() => {

        if (showKeyboardChords) {
            const cleanup = initializeKeyboardHandler(setPressedKey, setEditList, startTimeRef.current);
            return () => cleanup();
        }

    }, [showKeyboardChords]);

    useEffect(() => {
        if (pressedKey) {
            const timeout = setTimeout(() => setPressedKey(null), 200);
            return () => clearTimeout(timeout);
        }
    }, [pressedKey]);

    useEffect(() => {
        startTimeRef.current = multiTrackCurrentTime
    }, [multiTrackCurrentTime])

    useEffect(() => {
        playedChordRef.current = playedChordList
    }, [playedChordList])



    const chords = [
        ['A', 'C', 'E', 'T', 'J', 'N', 'P', 'G', 'B', 'K', 'V', 'O'],
        ['C', 'C#', 'D', 'Eb', 'E', 'F', 'F#', 'G', 'A', 'Ab', 'B', 'Bb'],
        ['C', 'C#', 'D', 'Eb', 'E', 'F', 'F#', 'G', 'A', 'Ab', 'B', 'Bb']
    ];

    return (
        <div className={`relative h-auto mb-4 rounded-[10px] ${!invisibleKeyboard && 'invisible'} ${animateClass} overflow-hidden`}>
            <div className={`z-10 relative bg-gradient-to-r from-gradientBlue9e to-gradientPurple8f rounded-[10px]`}>
                <p className='text-xs font-medium px-4 py-1'>Keyboard Chord Integration</p>
                <GradientLine from={'from-gradientPurplea6'} via={'via-gradientIndigoe7'} to={'to-gradientBluee7'} />

                {chords.map((chordRow, rowIndex) => (
                    <div key={rowIndex}>
                        <div className={`grid grid-cols-12 ${rowIndex == 2 && 'bg-white bg-opacity-20'} ${rowIndex === 0 ? 'border-gradient-row' : ''}`}>
                            {chordRow.map((item, index) => (
                                <div key={index} className={`flex justify-center items-center ${rowIndex === 0 ? 'border-gradient-cell' : 'border-gradient-cell'}`}>
                                    <div className={`${rowIndex === 0 ? 'bg-[url("../assets/icons/chordBg.svg")] bg-no-repeat bg-cover' : ''} mx-1.5 my-2 flex items-center justify-center h-5 w-5 ${pressedKey === item ? 'scale-125 transition-transform duration-200' : ''}`}>
                                        <p className='text-xs font-medium text-center'>{item}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
            <div className="absolute -inset-[1px] bg-gradient-to-r from-gradientBlue0 via-gradientIndigo36 to-gradientPurple100 rounded-[10px]"></div>
        </div>
    );
}

export default KeyboardChords;
