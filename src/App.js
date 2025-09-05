import React, { useState } from "react";
import "./App.css";

const App = () => {
  const [narrative, setNarrative] = useState("");
  const [language, setLanguage] = useState("ST");
  const [generatedCode, setGeneratedCode] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  const languageOptions = [
    { value: "ST", label: "Structured Text (ST)" },
    { value: "FBD", label: "Function Block Diagram (FBD)" },
    { value: "SFC", label: "Sequential Function Chart (SFC)" },
    { value: "IL", label: "Instruction List (IL)" }
  ];

  const handleGenerateCode = async () => {
    setIsLoading(true);
    setError("");
    setGeneratedCode("");

    try {
      const response = await fetch("https://api.openai.com/v1/responses", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${process.env.REACT_APP_OPENAI_API_KEY}`,
        },
        body: JSON.stringify({
          model: "gpt-4o-mini",
          input: `Write IEC 61131-3 ${language} code for: ${narrative}`,
          temperature: 0.2,
          max_output_tokens: 1000,
        }),
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`API error: ${response.status} - ${errorText}`);
      }

      const result = await response.json();
      console.log("OpenAI Response:", result);

      const generatedText =
        result.output_text || result.output?.[0]?.content?.[0]?.text || "";

      if (generatedText) {
        const codeMatch = generatedText.match(/```(?:\w+)?\s*([\s\S]*?)```/);
        setGeneratedCode(codeMatch ? codeMatch[1] : generatedText);
      } else {
        setError("No text returned by model.");
      }
    } catch (err) {
      console.error(err);
      setError(`Error: ${err.message}`);
    } finally {
      setIsLoading(false);
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generatedCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const getLanguageIcon = (lang) => {
    switch(lang) {
      case "ST": return "fas fa-code";
      case "FBD": return "fas fa-project-diagram";
      case "SFC": return "fas fa-stream";
      case "IL": return "fas fa-list-ol";
      default: return "fas fa-code";
    }
  };

  const getLanguageName = (lang) => {
    return languageOptions.find(opt => opt.value === lang)?.label || lang;
  };

  return (
    <div className="app">
      <div className="container">
        <header>
          <div className="logo">
            <div className="logo-icon">
              <span className="code-icon">&lt;/&gt;</span>
            </div>
            <h1>CodeGenerator</h1>
          </div>
          <p className="tagline">
            Transform natural language logic into IEC 61131-3 code
          </p>
        </header>

        <main>
          <div className="card">
            <h2 className="card-title">
              <i className="fas fa-pencil-alt" /> Describe Your Logic
            </h2>
            <textarea
              className="narrative-input"
              value={narrative}
              onChange={(e) => setNarrative(e.target.value)}
              placeholder="e.g. 'Create a function block that calculates the average of three analog inputs...'"
            />
            
            <div className="language-selector">
              <label htmlFor="language-select">
                <i className="fas fa-language" /> Select Language:
              </label>
              <select 
                id="language-select"
                value={language} 
                onChange={(e) => setLanguage(e.target.value)}
                className="language-dropdown"
              >
                {languageOptions.map(option => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="btn-center">
            <button
              className={`btn ${isLoading ? "loading" : ""}`}
              onClick={handleGenerateCode}
              disabled={isLoading || !narrative.trim()}
            >
              {isLoading ? (
                <>
                  <i className="fas fa-spinner spinner" /> Generating…
                </>
              ) : (
                <>
                  <i className="fas fa-bolt" /> Generate {language} Code
                </>
              )}
            </button>
          </div>

          <div className="card output-container">
            <h2 className="card-title">
              <i className={getLanguageIcon(language)} /> Generated {getLanguageName(language)} Code
            </h2>

            {error && (
              <div className="alert alert-error">
                <i className="fas fa-exclamation-circle" /> {error}
              </div>
            )}

            <div className="output-content">
              {generatedCode ? (
                <>
                  <pre className="code-block">{generatedCode}</pre>
                  <button className="copy-btn" onClick={copyToClipboard}>
                    <i className={copied ? "fas fa-check" : "fas fa-copy"} />
                    {copied ? "Copied!" : "Copy"}
                  </button>
                </>
              ) : (
                <div className="placeholder">
                  <i className={getLanguageIcon(language)} />
                  <p>Your generated {language} code will appear here</p>
                </div>
              )}
            </div>
          </div>
        </main>

        <footer>
          <p>CodeGenerator – Transforming ideas into industrial code</p>
        </footer>
      </div>
    </div>
  );
};

export default App;