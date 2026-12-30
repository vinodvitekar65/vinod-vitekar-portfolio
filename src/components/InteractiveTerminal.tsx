import { useEffect, useRef, useState } from 'react';
import { TerminalSquare } from 'lucide-react';
import { terminalCommands, terminalResponse } from '../data/terminal';
import { projects, type Project } from '../data/projects';

type TerminalLine = { command?: string; output?: string };

export function InteractiveTerminal({ onProject }: { onProject?: (project: Project) => void }) {
  const [history, setHistory] = useState<TerminalLine[]>([{ output: terminalResponse('help') }]);
  const [value, setValue] = useState('');
  const [historyIndex, setHistoryIndex] = useState(-1);
  const outputRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const commandHistory = history.flatMap((line) => line.command ? [line.command] : []);

  useEffect(() => {
    outputRef.current?.scrollTo({ top: outputRef.current.scrollHeight, behavior: 'smooth' });
  }, [history]);

  function runCommand(raw: string) {
    const command = raw.trim().toLowerCase();
    if (!command) return;
    if (command === 'clear') {
      setHistory([]);
    } else {
      setHistory((current) => [...current, { command, output: terminalResponse(command) }]);
    }
    setValue('');
    setHistoryIndex(-1);
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    if (event.key === 'ArrowUp') {
      event.preventDefault();
      const nextIndex = Math.min(historyIndex + 1, commandHistory.length - 1);
      setHistoryIndex(nextIndex);
      setValue(commandHistory[commandHistory.length - 1 - nextIndex] ?? '');
    }
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      const nextIndex = Math.max(historyIndex - 1, -1);
      setHistoryIndex(nextIndex);
      setValue(nextIndex === -1 ? '' : commandHistory[commandHistory.length - 1 - nextIndex] ?? '');
    }
  }

  return (
    <div className="terminal-panel" onClick={() => inputRef.current?.focus()}>
      <div className="terminal-topline"><span className="terminal-dots"><i /><i /><i /></span><span><TerminalSquare className="inline h-4 w-4" /> terminal / interactive</span><span className="ml-auto text-cyan-300">READY</span></div>
      <div ref={outputRef} className="terminal-output" role="log" aria-live="polite">
        {history.map((line, index) => <div key={`${line.command}-${index}`} className="terminal-block">{line.command ? <div><span className="text-cyan-300">vinod@portfolio:~$</span> {line.command}</div> : null}<div className="whitespace-pre-wrap text-slate-300">{line.output}</div>{line.command === 'projects' && onProject ? <div className="terminal-project-links">{projects.map((project) => <button type="button" className="terminal-project-link" key={project.title} onClick={() => onProject(project)}>{project.title} <span>↗</span></button>)}</div> : null}</div>)}
      </div>
      <form className="terminal-form" onSubmit={(event) => { event.preventDefault(); runCommand(value); }}>
        <label htmlFor="terminal-input" className="sr-only">Terminal command</label>
        <span className="text-cyan-300">vinod@portfolio:~$</span>
        <input ref={inputRef} id="terminal-input" value={value} onChange={(event) => setValue(event.target.value)} onKeyDown={handleKeyDown} list="terminal-command-list" autoComplete="off" spellCheck={false} aria-label="Type a terminal command" />
        <span className="terminal-cursor" aria-hidden="true" />
        <button type="submit" className="terminal-run">Run</button>
        <datalist id="terminal-command-list">{[...terminalCommands, 'sudo hire vinod', 'coffee'].map((command) => <option key={command} value={command} />)}</datalist>
      </form>
    </div>
  );
}
