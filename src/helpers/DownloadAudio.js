import { createReverbImpulseResponse, generateCompressorSettings, makeDistortionCurve } from "./constants";
import * as Tone from 'tone';


// Helper function to fetch audio files and decode them
export const fetchAudioFiles = async (audioArray = [], setAudioBuffers, audioContext) => {
    const buffers = await Promise.all(audioArray.map(async (audio) => {
        if (!audio.audioUrl) return null; // Skip if the URL is empty
        try {
            const response = await fetch(audio.audioUrl);
            const arrayBuffer = await response.arrayBuffer();
            const audioBuffer = await audioContext.decodeAudioData(arrayBuffer);
            return { buffer: audioBuffer, volume: audio?.volume, playbackRate: audio?.playbackRate, compressorThreshold: audio?.compress, distortionAmount: audio?.distortion, bassAmount: audio?.bass, gain: audio?.gain, balance: audio?.balance, pitch: audio?.pitch, reverbCheck: audio?.reverb, delayCheck: audio?.delay, equalizationCheck: audio?.equalization, startPosition: audio?.startPosition, noEffect: audio?.noEffect, flangerCheck: audio?.flanger, chorusCheck: audio?.chorus };
        } catch (error) {
            console.error('Error fetching or decoding audio file:', error);
            return null;
        }
    }));
    setAudioBuffers(buffers.filter(buffer => buffer !== null)); // Filter out null values
};

// // Function to merge audio buffers and download the merged audio
export const mergeAndDownload = async (audioBuffers, audioContext, setLoader) => {
    try {
        if (audioBuffers.length > 0 && audioContext) {
            const maxChannels = Math.max(...audioBuffers.map(item => item.buffer.numberOfChannels));
            const maxLength = Math.max(...audioBuffers.map(item => item.buffer.length));
            const sampleRate = audioContext.sampleRate;

            const offlineContext = new OfflineAudioContext(maxChannels, maxLength, sampleRate);

            audioBuffers.forEach(({ buffer, volume, playbackRate, compressorThreshold, distortionAmount, bassAmount, gain, balance, pitch, reverbCheck, delayCheck, equalizationCheck, startPosition, noEffect, flangerCheck, chorusCheck }) => {
                const bufferSource = offlineContext.createBufferSource();
                bufferSource.buffer = buffer;
                if (!noEffect) {
                    bufferSource.playbackRate.value = playbackRate;

                    // Adjust pitch using the detune property
                    bufferSource.detune.value = pitch * 100;

                    // Create a gain node to adjust volume
                    // const gainNode = offlineContext.createGain(); // volume without managing gain (old)
                    // gainNode.gain.value = volume;

                    // Create a gain node to adjust volume
                    const volumeGainNode = offlineContext.createGain();
                    volumeGainNode.gain.value = volume; // Set volume based on your Tone.js utility

                    // Create another gain node for separate gain control
                    const gainNode = offlineContext.createGain();
                    gainNode.gain.value = Tone.gainToDb(Math.max(gain ?? 1, 0.0001)); // Ensure gain is non-zero

                    // Create a dynamics compressor node for compression
                    const compressorSettings = generateCompressorSettings(compressorThreshold);
                    const compressor = offlineContext.createDynamicsCompressor();

                    // Static compression settings
                    compressor.threshold.value = compressorSettings?.threshold;
                    compressor.knee.value = compressorSettings?.knee;
                    compressor.ratio.value = compressorSettings?.ratio;
                    compressor.attack.value = compressorSettings?.attack;
                    compressor.release.value = compressorSettings?.release;

                    //distortion
                    const distortion = offlineContext.createWaveShaper();
                    distortion.curve = makeDistortionCurve(distortionAmount * 125);
                    distortion.oversample = '2x'; // Adjust oversample if needed

                    // base adjustment - Create filters for bass, mid, and high frequencies
                    const bassFilter = offlineContext.createBiquadFilter();
                    bassFilter.type = 'lowshelf';
                    bassFilter.gain.value = (bassAmount / 12) * 20;
                    bassFilter.frequency.value = 400; // Frequency below which the bass will be adjusted

                    let midFilter;
                    if (equalizationCheck) {
                        midFilter = offlineContext.createBiquadFilter();
                        midFilter.type = 'peaking';
                        midFilter.Q.value = 1;
                        midFilter.frequency.value = 1000; // Adjust the center frequency for mid-range
                        midFilter.gain.value = 5; // Adjust gain for mid-range
                    }

                    // Create a panner node for balance control
                    const panner = offlineContext.createStereoPanner();
                    panner.pan.value = balance;

                    // Create a delay node
                    const delay = offlineContext.createDelay();
                    delay.delayTime.value = delayCheck ? 1 : 0

                    // Create a feedback loop for the delay
                    const feedbackGain = offlineContext.createGain();
                    feedbackGain.gain.value = delayCheck ? 0.5 : 0 // Default feedback to 50% if not provided

                    // Create and configure reverb
                    let reverbNode;
                    let wetGain;
                    let dryGain
                    if (reverbCheck) {
                        reverbNode = offlineContext.createConvolver();
                        const reverbImpulse = createReverbImpulseResponse(offlineContext, 1.5, 2, false);
                        reverbNode.buffer = reverbImpulse;
                        // Create gain nodes for wet/dry mix
                        // wetGain = offlineContext.createGain();
                        // dryGain = offlineContext.createGain();
                        // wetGain.gain.value = 1;  // Adjust to control the wet signal level
                        // dryGain.gain.value = 1;  // Adjust to control the dry signal level
                    }

                    // Chorus
                    let chorus;
                    if (chorusCheck) {
                        chorus = offlineContext.createDelay();
                        chorus.delayTime.value = 3.5;
                        const chorusFeedback = offlineContext.createGain();
                        chorusFeedback.gain.value = 0.7;
                        chorus.connect(chorusFeedback);
                        chorusFeedback.connect(chorus);
                    }

                    // Flanger
                    let flanger;
                    if (flangerCheck) {
                        flanger = offlineContext.createDelay();
                        flanger.delayTime.value = 0.005; // Very short delay for flanger effect
                        const flangerFeedback = offlineContext.createGain();
                        flangerFeedback.gain.value = 0.95;
                        flanger.connect(flangerFeedback);
                        flangerFeedback.connect(flanger);
                    }

                    // Connect nodes: buffer source -> gain node -> compressor -> distortion -> bass filter -> panner -> destination
                    bufferSource.connect(volumeGainNode);
                    // gainNode.connect(compressor);
                    volumeGainNode.connect(gainNode); // Connect to separate gain node
                    gainNode.connect(compressor);
                    compressor.connect(distortion);
                    distortion.connect(bassFilter);
                    if (equalizationCheck) {
                        bassFilter.connect(midFilter);
                        midFilter.connect(panner);
                    } else {
                        bassFilter.connect(panner);
                    }
                    panner.connect(delay);
                    delay.connect(feedbackGain);
                    feedbackGain.connect(delay);

                    // Conditionally connect chorus and flanger if both are enabled
                    if (chorusCheck && flangerCheck) {
                        delay.connect(chorus);
                        chorus.connect(flanger);
                        flanger.connect(reverbCheck ? reverbNode : offlineContext.destination);
                    } else if (chorusCheck) {
                        delay.connect(chorus);
                        chorus.connect(reverbCheck ? reverbNode : offlineContext.destination);
                    } else if (flangerCheck) {
                        delay.connect(flanger);
                        flanger.connect(reverbCheck ? reverbNode : offlineContext.destination);
                    } else {
                        delay.connect(reverbCheck ? reverbNode : offlineContext.destination);
                    }

                    if (reverbCheck) {
                        // delay.connect(dryGain);
                        delay.connect(reverbNode);
                        reverbNode.connect(offlineContext.destination);
                        // wetGain.connect(offlineContext.destination);
                        // dryGain.connect(offlineContext.destination);
                    } else {
                        delay.connect(offlineContext.destination);
                    }
                }


                if (noEffect) {
                    const gainNode = offlineContext.createGain();
                    gainNode.gain.value = 1;
                    bufferSource.connect(gainNode);
                    gainNode.connect(offlineContext.destination);
                }


                bufferSource.start(startPosition);
            });

            const renderedBuffer = await offlineContext.startRendering();
            const recordedBlob = await bufferToWaveBlob(renderedBuffer);
            setLoader && setLoader(false)

            const link = document.createElement('a');
            link.href = URL.createObjectURL(recordedBlob);
            link.download = 'merged-audio.wav';
            link.click();
        }
    } catch (error) {
        setLoader && setLoader(false)
        console.error('Error merging and downloading audio:', error);
        alert('An error occurred while processing the audio. Please try again.');
    }
};

// // Function to convert a buffer to a WAV blob through worker to prevent from main thread unresponsive
export const bufferToWaveBlob = (buffer) => {
    return new Promise((resolve, reject) => {
        const worker = new Worker(new URL("../worker/Worker.js", import.meta.url))

        worker.onmessage = function (e) {
            resolve(e.data);
            worker.terminate();
        };

        worker.onerror = function (e) {
            console.error('Worker error:', e);
            reject(e);
            worker.terminate();
        };

        // Extract raw audio data from AudioBuffer
        const numberOfChannels = buffer.numberOfChannels;
        const sampleRate = buffer.sampleRate;
        const length = buffer.length;
        const channelData = [];
        for (let i = 0; i < numberOfChannels; i++) {
            channelData.push(buffer.getChannelData(i));
        }

        // Send raw data to the worker
        worker.postMessage({ numberOfChannels, sampleRate, length, channelData });
    });
};
