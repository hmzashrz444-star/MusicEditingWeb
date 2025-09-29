self.onmessage = function (e) {
    try {
        const { numberOfChannels, sampleRate, length, channelData } = e.data;
        const resultLength = length * numberOfChannels * 2 + 44;
        const result = new DataView(new ArrayBuffer(resultLength));

        function writeString(view, offset, string) {
            for (let i = 0; i < string.length; i++) {
                view.setUint8(offset + i, string.charCodeAt(i));
            }
        }

        let offset = 0;
        writeString(result, offset, 'RIFF'); offset += 4;
        result.setUint32(offset, 36 + length * numberOfChannels * 2, true); offset += 4;
        writeString(result, offset, 'WAVE'); offset += 4;
        writeString(result, offset, 'fmt '); offset += 4;
        result.setUint32(offset, 16, true); offset += 4;
        result.setUint16(offset, 1, true); offset += 2;
        result.setUint16(offset, numberOfChannels, true); offset += 2;
        result.setUint32(offset, sampleRate, true); offset += 4;
        result.setUint32(offset, sampleRate * 4, true); offset += 4;
        result.setUint16(offset, numberOfChannels * 2, true); offset += 2;
        result.setUint16(offset, 16, true); offset += 2;
        writeString(result, offset, 'data'); offset += 4;
        result.setUint32(offset, length * numberOfChannels * 2, true); offset += 4;

        for (let i = 0; i < length; i++) {
            for (let channel = 0; channel < numberOfChannels; channel++) {
                const sample = Math.max(-1, Math.min(1, channelData[channel][i]));
                result.setInt16(offset, sample < 0 ? sample * 0x8000 : sample * 0x7FFF, true);
                offset += 2;
            }
        }

        const blob = new Blob([result], { type: 'audio/wav' });
        self.postMessage(blob);
    } catch (error) {
        console.error('Worker processing error:', error);
        self.postMessage({ error: error });
    }
};
