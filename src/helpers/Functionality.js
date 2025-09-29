import * as Tone from 'tone';

// Load the audio file and cut it
export async function cutAudio(audioUrl, cutPoint) {
    // Load the audio buffer using Tone.js
    const audioBuffer = await Tone.getContext().rawContext.decodeAudioData(await fetch(audioUrl).then(res => res.arrayBuffer()));

    // Calculate the start and end times for the two parts
    const sampleRate = audioBuffer.sampleRate;
    const cutSample = Math.floor(cutPoint * sampleRate);

    // Slice the buffer into two parts
    const buffer1 = sliceAudioBuffer(audioBuffer, 0, cutSample);
    const buffer2 = sliceAudioBuffer(audioBuffer, cutSample, audioBuffer.length);

    // Export the buffers as downloadable files
    const part1Url = exportBufferToWav(buffer1);
    const part2Url = exportBufferToWav(buffer2);

    return {
        part1: part1Url,
        part2: part2Url
    };
}

// Function to slice the audio buffer
function sliceAudioBuffer(buffer, start, end) {
    const length = end - start;
    const newBuffer = Tone.getContext().rawContext.createBuffer(
        buffer.numberOfChannels, length, buffer.sampleRate
    );

    for (let i = 0; i < buffer.numberOfChannels; i++) {
        newBuffer.copyToChannel(buffer.getChannelData(i).subarray(start, end), i, 0);
    }

    return newBuffer;
}

// Function to export an AudioBuffer to a WAV file and create a download link
function exportBufferToWav(buffer) {
    const wavArrayBuffer = encodeWav(buffer);
    const blob = new Blob([wavArrayBuffer], { type: 'audio/wav' });
    return URL.createObjectURL(blob);
}

// Simple WAV encoding function
function encodeWav(buffer) {
    const numberOfChannels = buffer.numberOfChannels;
    const sampleRate = buffer.sampleRate;
    const format = 1; // PCM
    const bitDepth = 16;

    let result;
    let offset = 0;
    const recorded = [];

    for (let i = 0; i < numberOfChannels; i++) {
        recorded.push(buffer.getChannelData(i));
    }

    const interleaved = interleave(recorded);
    const bufferLength = interleaved.length * (bitDepth / 8);
    const wavBuffer = new ArrayBuffer(44 + bufferLength);
    const view = new DataView(wavBuffer);

    // RIFF chunk descriptor
    writeString(view, offset, 'RIFF'); offset += 4;
    view.setUint32(offset, 36 + bufferLength, true); offset += 4;
    writeString(view, offset, 'WAVE'); offset += 4;

    // FMT sub-chunk
    writeString(view, offset, 'fmt '); offset += 4;
    view.setUint32(offset, 16, true); offset += 4;
    view.setUint16(offset, format, true); offset += 2;
    view.setUint16(offset, numberOfChannels, true); offset += 2;
    view.setUint32(offset, sampleRate, true); offset += 4;
    view.setUint32(offset, sampleRate * numberOfChannels * (bitDepth / 8), true); offset += 4;
    view.setUint16(offset, numberOfChannels * (bitDepth / 8), true); offset += 2;
    view.setUint16(offset, bitDepth, true); offset += 2;

    // Data sub-chunk
    writeString(view, offset, 'data'); offset += 4;
    view.setUint32(offset, bufferLength, true); offset += 4;

    // Write interleaved audio data
    floatTo16BitPCM(view, 44, interleaved);

    return view.buffer;
}

function interleave(channels) {
    const length = channels[0].length;
    const result = new Float32Array(length * channels.length);
    let index = 0;
    let inputIndex = 0;

    while (index < result.length) {
        for (let i = 0; i < channels.length; i++) {
            result[index++] = channels[i][inputIndex];
        }
        inputIndex++;
    }
    return result;
}

function floatTo16BitPCM(output, offset, input) {
    for (let i = 0; i < input.length; i++, offset += 2) {
        const s = Math.max(-1, Math.min(1, input[i]));
        output.setInt16(offset, s < 0 ? s * 0x8000 : s * 0x7FFF, true);
    }
}

function writeString(view, offset, string) {
    for (let i = 0; i < string.length; i++) {
        view.setUint8(offset + i, string.charCodeAt(i));
    }
}