/* eslint-disable no-unused-vars */
import { useState } from "react";
import api from "../services/api";

export default function VoiceAssistant() {
  const [listening, setListening] = useState(false);
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");

  let recognition;

  // BROWSER SPEECH RECOGNITION
  if ("webkitSpeechRecognition" in window) {
    recognition = new window.webkitSpeechRecognition();
    recognition.lang = "hi-IN"; // Hindi + English mix
    recognition.continuous = false;

    recognition.onresult = (event) => {
      const text = event.results[0][0].transcript;
      setQuestion(text);
      sendToAI(text);
    };

    recognition.onerror = (e) => console.log("Speech error:", e);
  } else {
    console.log("❌ Speech Recognition not supported");
  }

  const startListening = () => {
    setListening(true);
    recognition.start();
  };

  const stopListening = () => {
    setListening(false);
    recognition.stop();
  };

  const speak = (text) => {
    const speech = new SpeechSynthesisUtterance(text);
    speech.lang = "hi-IN";
    window.speechSynthesis.speak(speech);
  };

  const sendToAI = async (text) => {
    try {
      const res = await api.post("/ai/voice", { question: text });
      setAnswer(res.data.answer);
      speak(res.data.answer);
    } catch (err) {
      setAnswer("Error, please try again.");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-100 to-lime-200 p-8">
      <div className="max-w-xl mx-auto bg-white/80 rounded-3xl shadow-xl p-6 text-center">

        <h1 className="text-3xl font-bold text-green-800 mb-4">
          🎤 Smart AI Voice Assistant
        </h1>

        <p className="text-gray-600 mb-6">
          Speak your farming questions in Hindi or English.
          AI will reply instantly.
        </p>

        {/* MIC BUTTON */}
        <button
          onMouseDown={startListening}
          onMouseUp={stopListening}
          className={`px-8 py-4 rounded-full shadow-xl text-white text-xl ${
            listening ? "bg-red-500" : "bg-green-600"
          }`}
        >
          {listening ? "🛑 Listening..." : "🎙 Press & Hold to Speak"}
        </button>

        {/* TEXT OUTPUT */}
        <div className="mt-6 text-left">
          <p className="text-gray-700"><b>You asked:</b> {question}</p>
          <p className="text-green-800 mt-3">
            <b>AI Answer:</b> {answer}
          </p>
        </div>

      </div>
    </div>
  );
}
