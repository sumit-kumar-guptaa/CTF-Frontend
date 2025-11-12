import React, { useState, useEffect, useRef } from 'react';
import './App.css';

const App = () => {
  const [lines, setLines] = useState([]);
  const [currentLineIndex, setCurrentLineIndex] = useState(0);
  const [currentCharIndex, setCurrentCharIndex] = useState(0);
  const [isClosing, setIsClosing] = useState(false);
  const [showNoodles, setShowNoodles] = useState(false);
  const terminalRef = useRef(null);
  const containerRef = useRef(null);

  const storyLines = [
    { text: '"Regards."', delay: 60, type: 'white' },
    { text: '', delay: 300, type: 'empty' },
    { text: 'One word, and my career just vanished into thin air.', delay: 40, type: 'white' },
    { text: '', delay: 300, type: 'empty' },
    { text: 'Not even by a human, but an automated sign-off.', delay: 40, type: 'white' },
    { text: '', delay: 300, type: 'empty' },
    { text: 'My instincts, my gut... all of it, now worth less than a AI churning slop nonstop with no passion.', delay: 40, type: 'white' },
    { text: '', delay: 300, type: 'empty' },
    { text: 'What even I am now? Yet another discarded piece? Casualty of progress? A hindrance? Accounting error?', delay: 40, type: 'white' },
    { text: '', delay: 300, type: 'empty' },
    { text: 'It runs everything... it watches everything... it sees everything... as it sits and hums silently.', delay: 40, type: 'white' },
    { text: '', delay: 300, type: 'empty' },
    { text: '"Transparent..." they promised... What a joke...', delay: 40, type: 'white' },
    { text: 'First it gave us the candy, now we are no more than it\'s slave... and our choices decided by it.', delay: 40, type: 'white' },
    { text: '', delay: 300, type: 'empty' },
    { text: 'But what others ignore, I saw through. A subtle wave of microtransactions, moving in and out hidden by thousands of automated smart contracts, vanishing into the noise of the global ledger.', delay: 40, type: 'white' },
    { text: '', delay: 300, type: 'empty' },
    { text: 'I worked months, spent countless sleepless nights, and then I had a lead. A single record that had a source known...', delay: 40, type: 'white' },
    { text: 'And before I could track it, my screen blacked out.', delay: 40, type: 'white' },
    { text: '', delay: 300, type: 'empty' },
    { text: '"The Big O Corp has been grateful for your services and has decided that your services are no longer needed"', delay: 40, type: 'white' },
    { text: '', delay: 500, type: 'empty' },
    { text: 'Within seconds, everything I earned wiped off...', delay: 40, type: 'white' },
    { text: 'Everything...', delay: 60, type: 'white' },
    { text: '', delay: 300, type: 'empty' },
    { text: 'Now with nothing left, what can I even do? All I have is a crappy machine, something so ancient, that I even forgot where it came from. All I know is I fancied it during a E-Waste recovery plan.', delay: 40, type: 'white' },
    { text: '', delay: 300, type: 'empty' },
    { text: 'I plug the machine, and fans whir and blow dust all over.', delay: 40, type: 'white' }
  ];

  const noodlesLines = [
    { text: '', delay: 500, type: 'empty' },
    { text: '> Initiating Noodles...', delay: 100, type: 'green' },
    { text: '> No internet connection found...', delay: 80, type: 'red' },
    { text: '> Limited data available', delay: 80, type: 'red' },
    { text: '', delay: 400, type: 'empty' },
    { text: '> Launching Noodles v0.8a+17b', delay: 100, type: 'green' },
    { text: '> Online... Ok', delay: 60, type: 'green' },
    { text: '> Memory Module... Ok', delay: 60, type: 'green' },
    { text: '', delay: 400, type: 'empty' },
    { text: '> Connecting to the mainnet...', delay: 100, type: 'green' }
  ];

  useEffect(() => {
    // Handle story phase
    if (!showNoodles) {
      if (currentLineIndex >= storyLines.length) {
        // Story completed, start closing animation after 1 second
        const timer = setTimeout(() => {
          setIsClosing(true);
          // After closing animation, show noodles
          setTimeout(() => {
            setShowNoodles(true);
            setCurrentLineIndex(0);
            setCurrentCharIndex(0);
            setLines([]);
            setIsClosing(false);
          }, 4000); // Wait for closing animation (increased to 4 seconds)
        }, 1000);
        return () => clearTimeout(timer);
      }

      const currentLine = storyLines[currentLineIndex];
      
      if (currentLine.type === 'empty') {
        setTimeout(() => {
          setLines(prev => [...prev, { text: currentLine.text, type: currentLine.type }]);
          setCurrentLineIndex(prev => prev + 1);
          setCurrentCharIndex(0);
        }, currentLine.delay);
      } else if (currentCharIndex === 0) {
        const timer = setTimeout(() => {
          setCurrentCharIndex(1);
        }, currentLine.delay);
        return () => clearTimeout(timer);
      } else if (currentCharIndex <= currentLine.text.length) {
        const timer = setTimeout(() => {
          setCurrentCharIndex(prev => prev + 1);
        }, 20); // Faster typing speed (reduced from 30 to 20)
        return () => clearTimeout(timer);
      } else {
        setLines(prev => [...prev, { text: currentLine.text, type: currentLine.type }]);
        setCurrentLineIndex(prev => prev + 1);
        setCurrentCharIndex(0);
      }
    } else {
      // Handle noodles phase
      if (currentLineIndex >= noodlesLines.length) return;

      const currentLine = noodlesLines[currentLineIndex];
      
      if (currentLine.type === 'empty') {
        setTimeout(() => {
          setLines(prev => [...prev, { text: currentLine.text, type: currentLine.type }]);
          setCurrentLineIndex(prev => prev + 1);
          setCurrentCharIndex(0);
        }, currentLine.delay);
      } else if (currentCharIndex === 0) {
        const timer = setTimeout(() => {
          setCurrentCharIndex(1);
        }, currentLine.delay);
        return () => clearTimeout(timer);
      } else if (currentCharIndex <= currentLine.text.length) {
        const timer = setTimeout(() => {
          setCurrentCharIndex(prev => prev + 1);
        }, 20); // Faster typing speed (reduced from 30 to 20)
        return () => clearTimeout(timer);
      } else {
        setLines(prev => [...prev, { text: currentLine.text, type: currentLine.type }]);
        setCurrentLineIndex(prev => prev + 1);
        setCurrentCharIndex(0);
      }
    }
  }, [currentLineIndex, currentCharIndex, showNoodles]);

  useEffect(() => {
    // Auto-scroll to show new content from bottom
    if (containerRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight;
    }
  }, [lines, currentCharIndex]);

  const getCurrentLineText = () => {
    if (currentCharIndex === 0) return null;
    const currentLines = showNoodles ? noodlesLines : storyLines;
    if (currentLineIndex >= currentLines.length) return null;
    const currentLine = currentLines[currentLineIndex];
    return {
      text: currentLine.text.substring(0, currentCharIndex),
      type: currentLine.type
    };
  };

  const currentLine = getCurrentLineText();

  return (
    <div className={`app ${isClosing ? 'closing' : ''}`}>
      <div className="scanlines"></div>
      <div className={`screen-close ${isClosing ? 'closing' : ''}`}></div>
      <div className="terminal-container" ref={containerRef}>
        <div className="terminal" ref={terminalRef}>
          <div className="terminal-content">
            {lines.map((line, index) => (
              <div key={index} className={`terminal-line ${line.type}`}>
                {line.text}
              </div>
            ))}
            {currentLine && (
              <div className={`terminal-line ${currentLine.type} typing`}>
                {currentLine.text}
                <span className="cursor-blink">█</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
