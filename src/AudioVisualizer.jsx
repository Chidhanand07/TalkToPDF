import React, { useEffect, useRef } from 'react';
import WaveSurfer from 'wavesurfer.js';

const AudioVisualizer = ({ audioUrl }) => {
  const wavesurferRef = useRef(null);

  useEffect(() => {
    if (audioUrl) {
      // Create a WaveSurfer instance
      const wavesurfer = WaveSurfer.create({
        container: '#waveform', // The div container for the visualizer
        waveColor: '#ddd', // Color of the wave
        progressColor: '#f39c12', // Color of the progress bar
        height: 150, // Height of the waveform
      });

      // Load audio from the base64 URL
      wavesurfer.load(`data:audio/wav;base64,${audioUrl}`);

      // Store the instance in the ref for cleanup
      wavesurferRef.current = wavesurfer;

      // Cleanup when the component is unmounted
      return () => wavesurfer.destroy();
    }
  }, [audioUrl]);

  return (
    <div>
      <div id="waveform" style={{ marginTop: '20px' }}></div>
      {audioUrl && (
        <button onClick={() => wavesurferRef.current.playPause()}>
          Play/Pause Audio
        </button>
      )}
    </div>
  );
};

export default AudioVisualizer;
