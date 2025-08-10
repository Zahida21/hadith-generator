import { useState } from "react";
import "./App.css";

function App() {
  const [currentHadith, setCurrentHadith] = useState(null);
  const [speech, setSpeech] = useState(null);

  async function fetchRandomHadith() {
    try {
      const res = await fetch("https://random-hadith-generator.vercel.app/bukhari/");
      const data = await res.json();

      // The API returns data in an object, not an array
      setCurrentHadith({
        header: data.data.header,
        // hadith_arabic: data.data.hadith_arabic,
        hadith_english: data.data.hadith_english,
        refno: data.data.refno

        // reference: data.data.reference
      });
    } catch (err) {
      console.error("Error loading hadith:", err);
    }
  }

  function playSpeech() {
    if (!currentHadith || speech) return;

    const utterance = new SpeechSynthesisUtterance(
      `${currentHadith.hadith_english} — Reference: ${currentHadith.refno}`
    );
    utterance.onend = () => setSpeech(null);
    speechSynthesis.speak(utterance);
    setSpeech(utterance);
  }

  function stopSpeech() {
    speechSynthesis.cancel();
    setSpeech(null);
  }

  return (
    <div className="container">
      <h1>Hadith of the Day</h1>

      {currentHadith ? (
        <>
          <p className="hadith-header">{currentHadith.header}</p>
          <p className="hadith-text">{currentHadith.hadith_english}</p>
          <small className="reference">
            <strong>Reference:</strong> {currentHadith.refno}
          </small>
        </>
      ) : (
        <p>Click "New Hadith" to get started</p>
      )}

      <div className="buttons">
        <button onClick={fetchRandomHadith}>New Hadith</button>
        <button onClick={playSpeech}>🔊</button>
        <button onClick={stopSpeech} className="stop">🔇</button>
      </div>
    </div>
  );
}

export default App;
