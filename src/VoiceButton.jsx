import React, { useState, useRef } from 'react';

const VoiceButton = ({ onTranscription, onAudioResponse, onBotResponse  }) => {
  const [isRecording, setIsRecording] = useState(false);
  const [audioUrl, setAudioUrl] = useState(null);
  const mediaRecorderRef = useRef(null);
  const audioChunksRef = useRef([]);

  const startRecording = () => {
    // Clear previous audio chunks before starting a new recording
    audioChunksRef.current = [];

    if (navigator.mediaDevices) {
      navigator.mediaDevices.getUserMedia({ audio: true })
        .then((stream) => {
          mediaRecorderRef.current = new MediaRecorder(stream);
          mediaRecorderRef.current.ondataavailable = (event) => {
            audioChunksRef.current.push(event.data);
          };

          mediaRecorderRef.current.onstop = () => {
            const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/wav' });
            const audioUrl = URL.createObjectURL(audioBlob);
            setAudioUrl(audioUrl);
            handleAudioStop(audioBlob);  // Send the audio to the backend
          };

          mediaRecorderRef.current.start();
          setIsRecording(true);
        })
        .catch((err) => {
          console.error("Error accessing media devices.", err);
        });
    }
  };

  const stopRecording = () => {
    mediaRecorderRef.current.stop();
    setIsRecording(false);
  };

  const handleAudioStop = async (audioBlob) => {
    const formData = new FormData();
    formData.append('file', audioBlob);

    try {
      const response = await fetch('http://127.0.0.1:5000/transcribe', {
        method: 'POST',
        body: formData,
      });

      if (response.ok) {
        const data = await response.json();
        console.log("response data: ", data)
        onTranscription(data.transcription); // Show the transcription
        onAudioResponse(data.audio);
        onBotResponse(data.response) // Play the audio response
      } else {
        const data = await response.json();
        alert(data.error || 'Failed to process audio');
      }
    } catch (error) {
      console.error("Error transcribing audio:", error);
    }
  };

  return (
    <div>
      <button onClick={isRecording ? stopRecording : startRecording}>
        {isRecording ? 'Stop Recording' : 'Start Recording'}
      </button>
      {audioUrl && <audio controls src={audioUrl} />}
    </div>
  );
};

export default VoiceButton;
