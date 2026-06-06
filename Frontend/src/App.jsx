import { useState } from "react";
import axios from "axios";
import "./App.css";
import SignalCard from "./components/SignalCard";

function App() {
  const [transcript, setTranscript] = useState("");
  const [signals, setSignals] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleAnalyze = async () => {
    try {
      setLoading(true);

      const res = await axios.post(
        "https://meeting-signal-analyzer.onrender.com/analyse",
        {
          transcript,
        }
      );

      setSignals(res.data.signals);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <h1>Meeting Signal Analyzer</h1>

      <textarea
        placeholder="Paste transcript here..."
        value={transcript}
        onChange={(e) =>
          setTranscript(e.target.value)
        }
      />

      <button onClick={handleAnalyze}>
        {loading ? "Analyzing..." : "Analyze"}
      </button>

      <div className="results">
        {signals.map((signal, index) => (
          <SignalCard
            key={index}
            signal={signal}
          />
        ))}
      </div>
    </div>
  );
}

export default App;