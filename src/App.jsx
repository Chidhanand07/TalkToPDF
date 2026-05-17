import React, { useState } from 'react';
import ParticleBackground from './ParticleBackground';
import FileUpload from './FileUpload';
import VoiceButton from './VoiceButton';
import ChatWindow from './ChatWindow';
import AudioVisualizer from './AudioVisualizer'; // Using WaveSurfer.js audio visualizer

const App = () => {
  const [pdfUploaded, setPdfUploaded] = useState(false);
  const [transcription, setTranscription] = useState('');
  const [audioUrl, setAudioUrl] = useState('');
  const [chatHistory, setChatHistory] = useState([]);


  const handlePdfUpload = (data) => {
    setPdfUploaded(true);
    alert(data.message); // Show message after PDF upload
  };

  const handleTranscription = (transcriptionText) => {
    setTranscription(transcriptionText);
    setChatHistory((prevHistory) => [
      ...prevHistory,
      { text: transcriptionText, isUser: true },
    ]);
  };

  const handleAudioResponse = (audioBase64) => {
    console.log('audioBase64: ', audioBase64)
    const audio = new Audio('data:audio/wav;base64,' + audioBase64);
    audio.play();
    setAudioUrl(audioBase64);
  };

  const handleBotResponse = (botResponseText) => {
    setChatHistory((prevHistory) => [
      ...prevHistory,
      { text: botResponseText, isUser: false },
    ]);
  };

  return (
    <div className="app" style={{ height: '100vh', width: '100vw' }}>
      <ParticleBackground />
      <div
        style={{
          display: 'flex',
          justifyContent: 'center',

        }}
      >
        <div style={{ fontSize: "40px", fontWeight: "bold" }}>
          Welcome to AudioAtlas
        </div>
      </div>


      <div
        style={{
          width: '96vw',
          display: 'flex',
          flexDirection: 'row',
          padding: '20px',
          justifyContent:'space-between'
        }}
      >

        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            width:"30%"
          }}
        >
          <FileUpload onFileUpload={handlePdfUpload} />
        </div>


        {/* Chat section */}

        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            width:'60%'
          }}
        >
          
          <div
            style={{

              overflowY: 'auto',
              marginBottom: '20px',
              paddingRight: '10px',
              paddingLeft: '10px',
              borderRadius: '10px',
              
            }}
          >
            <ChatWindow chatHistory={chatHistory} />
          </div>
          <div
            style={{
              marginTop: '20px',
              display: 'flex',
              justifyContent: 'center',
            }}
          >
            <VoiceButton
              onTranscription={handleTranscription}
              onAudioResponse={handleAudioResponse}
              onBotResponse={handleBotResponse}
            />
          </div>
        </div>
      </div>


    </div>
  );
};

export default App;
