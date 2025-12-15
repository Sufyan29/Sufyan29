import React, { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeHighlight from 'rehype-highlight';
import './App.css';

const defaultMarkdown = `# Welcome to Markdown Editor

This is a live preview editor.

## Features
- **Bold** text
- *Italic* text
- [Links](https://github.com)
- Code blocks:

\`\`\`javascript
console.log('Hello, world!');
\`\`\`

- Tables:

| Syntax | Description |
| ----------- | ----------- |
| Header | Title |
| Paragraph | Text |

- Lists
  1. Item 1
  2. Item 2

> Blockquotes are also supported.
`;

function App() {
  const [markdown, setMarkdown] = useState(defaultMarkdown);

  const handleClear = () => setMarkdown('');
  const handleSample = () => setMarkdown(defaultMarkdown);
  const handleCopy = () => {
    navigator.clipboard.writeText(markdown);
    // In a real app we might show a toast here
    console.log('Copied to clipboard');
  };

  return (
    <div className="app-container">
      <header className="toolbar">
        <h1>Markdown Editor</h1>
        <div className="actions">
          <button onClick={handleClear}>Clear</button>
          <button onClick={handleSample}>Sample Text</button>
          <button onClick={handleCopy}>Copy</button>
        </div>
      </header>
      <div className="editor-container">
        <textarea
          className="editor-pane"
          value={markdown}
          onChange={(e) => setMarkdown(e.target.value)}
          placeholder="Type markdown here..."
        />
        <div className="preview-pane">
          <ReactMarkdown
            remarkPlugins={[remarkGfm]}
            rehypePlugins={[rehypeHighlight]}
            className="markdown-body"
          >
            {markdown}
          </ReactMarkdown>
        </div>
      </div>
    </div>
  );
}

export default App;
