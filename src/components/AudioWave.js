// import { memo, useEffect, useState } from 'react'
// import WavesurferPlayer from '@wavesurfer/react'

// const AudioWave = ({ index, setSelectedTrackIndex, audio, zoom = 10, setLoader }) => {
//     const [wavesurfer, setWavesurfer] = useState(null)

//     const onReady = (ws) => {
//         setWavesurfer(ws)
//         ws.zoom(zoom)
//         setLoader(false)
//     }

//     const onPlayPause = () => {
//         wavesurfer && wavesurfer.playPause()
//         setSelectedTrackIndex(index)
//     }

//     useEffect(() => {
//         if (wavesurfer) {
//             wavesurfer && wavesurfer.setVolume(audio?.volume)
//             wavesurfer && wavesurfer.setPlaybackRate(audio?.playbackRate);
//         }
//     }, [wavesurfer, audio])

//     useEffect(() => {
//         if (wavesurfer) {
//             wavesurfer && wavesurfer.zoom(zoom);
//         }
//     }, [wavesurfer, zoom])

//     return (
//         <div className='bg-gradient-to-r min-h-[63px] from-gradientBlue49 via-gradientIndigo950 to-gradientPurple3b w-full rounded-[10px] overflow-hidden px-2 py-1'>
//             <WavesurferPlayer
//                 height={55}
//                 width={'100%'}
//                 progressColor="#853198"
//                 waveColor='#746ae3'
//                 barWidth={1.35}
//                 barGap={1}
//                 url={audio?.audioUrl}
//                 onReady={onReady}
//                 normalize
//                 // minPxPerSec={zoom}
//                 hideScrollbar={true}
//                 onInteraction={() => onPlayPause()}
//             />
//         </div>
//     )
// }

// export default AudioWave;



//delay effect

// const delay = new Tone.Delay({
//     delayTime: audio?.delayTime ? 0.7 :0,
//     wet: 0.3
// }).toDestination();

// newPlayer.connect(delay);

// setdelaytime(delaytime => delaytime + 0.7)


//fadein fade out
// fadeIn(1); // Fade in over 1 second
// // Schedule fade-out just before the end
// const fadeOutDuration = 1; // 1 second fade-out
// const fadeOutStartTime = player.buffer.duration - fadeOutDuration;
// Tone.Transport.scheduleOnce(() => {
//     fadeOut(fadeOutDuration);
// }, fadeOutStartTime - currentPosition);




import { useEffect, useState, useRef } from 'react';
import WavesurferPlayer from '@wavesurfer/react';
import * as Tone from 'tone';
import { generateCompressorSettings } from '@/helpers/constants';

const AudioWave = ({ index, setSelectedTrackIndex, audio, zoom = 10, setLoader, loader }) => {
    const [wavesurfer, setWavesurfer] = useState(null);
    const playerRef = useRef(null);
    const eqRef = useRef(null);
    const distortionRef = useRef(null);
    const compressorRef = useRef(null);
    const pannerRef = useRef(null);
    const pitchShiftRef = useRef(null);
    const reverbRef = useRef(null);
    const delayRef = useRef(null);
    // const gainNodeRef = useRef(null);

    const onReady = (ws) => {
        setWavesurfer(ws);
        ws.zoom(zoom);
    };

    const onPlayPause = () => {
        const player = playerRef.current;
        if (player) {
            setSelectedTrackIndex(index);
            if (player.state === 'started') {
                wavesurfer && wavesurfer.pause();
                player.stop();
            } else {
                wavesurfer.play();
                const currentPosition = wavesurfer ? wavesurfer.getCurrentTime() : 0;
                player.start(undefined, currentPosition);
            }
        }
    };

    useEffect(() => {
        if (wavesurfer) {
            wavesurfer.setVolume(0);

            const newPlayer = new Tone.Player({
                url: audio?.audioUrl,
                loop: false,
                autostart: false
            });
            // if (!loader) {
            //     setLoader(true)
            // }
            wavesurfer && wavesurfer.pause();
            const bassEQ = new Tone.EQ3(audio?.bass, 0, 0)
            const distortion = new Tone.Distortion(audio?.distortion);
            const compressorSettings = generateCompressorSettings(audio?.compress);
            const compressor = new Tone.Compressor(compressorSettings).toDestination();
            const panner = new Tone.Panner(audio?.balance);
            const pitchShift = new Tone.PitchShift(audio?.pitch);
            const reverb = new Tone.Reverb({
                decay: 1.5,
                preDelay: 0.01,
                wet: 0.5
            }).toDestination();
            const delay = new Tone.Delay({
                delayTime: 0,
                wet: 0
            }).toDestination();

            newPlayer.connect(bassEQ);
            bassEQ.connect(distortion);
            distortion.connect(pitchShift);
            pitchShift.connect(reverb);
            reverb.connect(compressor);
            compressor.connect(delay);
            delay.connect(panner);
            panner.toDestination();

            // const gainNode = new Tone.Gain(0).toDestination(); // Start with volume at 0
            // newPlayer.connect(gainNode);

            playerRef.current = newPlayer;
            eqRef.current = bassEQ;
            distortionRef.current = distortion;
            compressorRef.current = compressor;
            pannerRef.current = panner;
            pitchShiftRef.current = pitchShift;
            reverbRef.current = reverb;
            delayRef.current = delay;
            // gainNodeRef.current = gainNode;

            setTimeout(() => {
                setLoader(false);
            }, 1000);

            return () => {
                newPlayer.dispose();
                compressor.dispose();
                distortion.dispose();
                bassEQ.dispose();
                wavesurfer.destroy()
                panner.dispose();
                pitchShift.dispose();
                reverb.dispose();
                delay.dispose();
                // gainNode.dispose();
            };
        }
    }, [wavesurfer]);

    useEffect(() => {
        if (wavesurfer) {
            wavesurfer.zoom(zoom);
        }
    }, [wavesurfer, zoom]);

    useEffect(() => {
        const player = playerRef.current;
        if (player && wavesurfer) {
            player.volume.value = Tone.gainToDb(audio?.volume);
        }
    }, [audio?.volume, playerRef, wavesurfer]); //for volume change

    useEffect(() => {
        const player = playerRef.current;
        if (player && wavesurfer) {
            player.playbackRate = audio?.playbackRate;
        }
    }, [audio?.playbackRate, playerRef, wavesurfer]); // for speed change

    useEffect(() => {
        const ref = eqRef.current;
        if (ref && wavesurfer) {
            ref.low.value = audio?.bass;
        }
    }, [audio?.bass, eqRef, wavesurfer]); // for bass change

    useEffect(() => {
        const ref = distortionRef.current;
        if (ref && wavesurfer) {
            ref.distortion = audio?.distortion;
        }
    }, [audio?.distortion, distortionRef, wavesurfer]); // for distortion change

    useEffect(() => {
        const ref = compressorRef.current;
        if (ref && wavesurfer) {
            const newCompressorSettings = generateCompressorSettings(audio?.compress);
            ref.threshold.value = newCompressorSettings.threshold;
            ref.ratio.value = newCompressorSettings.ratio;

        }
    }, [audio?.compress, compressorRef, wavesurfer]); // for compression change

    useEffect(() => {
        const ref = pannerRef.current;
        if (ref && wavesurfer) {
            ref.pan.value = audio?.balance;
        }
    }, [audio?.balance, pannerRef, wavesurfer]); // for balance change

    useEffect(() => {
        const ref = pitchShiftRef.current;
        if (ref && wavesurfer) {
            ref.pitch = audio?.pitch; // Update pitch shift value
        }
    }, [audio?.pitch, pitchShiftRef, wavesurfer]);

    useEffect(() => {
        const ref = reverbRef.current;
        if (ref && wavesurfer) {
            ref.decay = audio?.reverb ? 20 : 1.5;
            ref.preDelay = audio?.reverb ? 1 : 0.01;
            ref.wet.value = audio?.reverb ? 1 : 0.5;
        }
    }, [audio?.reverb, reverbRef, wavesurfer]);

    useEffect(() => {
        const ref = delayRef.current;
        if (ref && wavesurfer) {
            ref.delayTime.value = audio?.delay ? 0.7 : 0; // Delay time in seconds
            ref.wet = audio?.delay ? 0.2 : 0; // Adjust wet signal based on delay presence
        }
    }, [audio?.delay, delayRef, wavesurfer]);

    useEffect(() => {
        const ref = eqRef.current;
        if (ref && wavesurfer) {
            // Update EQ settings
            ref.low.value = audio?.equalization ? 0 : 0;
            ref.mid.value = audio?.equalization ? 5 : 0;
            ref.high.value = audio?.equalization ? 0 : 0;
        }
    }, [audio?.equalization, eqRef, wavesurfer]);//Equalization effect

    return (
        <div className={`${true ? 'bg-gradient-to-r from-gradientBlue49 via-gradientIndigo950 to-gradientPurple3b' : 'bg-gray-500 opacity-50'} min-h-[63px] w-full rounded-[10px] overflow-hidden px-2 py-1`}>
            <WavesurferPlayer
                height={55}
                width={'100%'}
                progressColor="#853198"
                waveColor='#746ae3'
                barWidth={1.35}
                barGap={1}
                url={audio?.audioUrl}
                onReady={onReady}
                normalize
                hideScrollbar={true}
                onInteraction={onPlayPause}
            />
        </div>
    );
};

export default AudioWave;
