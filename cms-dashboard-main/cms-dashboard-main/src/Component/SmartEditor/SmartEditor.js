import React, { useState } from 'react';
import './smarteditor.css';

const SmartEditor = () => {
  const [mode, setMode] = useState('edit');
  const [content, setContent] = useState('Start editing here... Try out the AI-powered features!');

  const wordCount = content.trim() ? content.trim().split(/\s+/).length : 0;
  const charCount = content.length;

  return (
    <div className="smarteditor-page">
      <div className="smarteditor-card">
        <div className="smarteditor-title">Intelligent Editor Demo</div>
        <div className="smarteditor-subtitle">Try out our AI-powered editor with content generation, analysis, and improvement features.</div>
        <div className="smarteditor-guide">
          <div className="smarteditor-guide-title">⚡ Smart Features Guide:</div>
          <ul>
            <li><b>AI Assist:</b> Generate content by describing what you need - Try "Create a heading and paragraph about web development"</li>
            <li><b>Content Analysis:</b> Get writing suggestions and readability feedback</li>
            <li><b>Improve Writing:</b> Select text and transform it to professional, casual, or academic style</li>
            <li><b>Preview Mode:</b> Switch between editing and preview views</li>
          </ul>
        </div>
        <div className="smarteditor-toolbar">
          <button className="smarteditor-btn">AI Assist</button>
          <button className="smarteditor-btn">Analyze Content</button>
          <button className="smarteditor-btn">Pro Style</button>
          <button className="smarteditor-btn">Casual</button>
          <button className="smarteditor-btn">Academic</button>
          <div className="smarteditor-toggle-group">
            <button className={mode === 'edit' ? 'smarteditor-toggle active' : 'smarteditor-toggle'} onClick={() => setMode('edit')}>Edit</button>
            <button className={mode === 'preview' ? 'smarteditor-toggle active' : 'smarteditor-toggle'} onClick={() => setMode('preview')}>Preview</button>
          </div>
        </div>
        <div className="smarteditor-area-wrap">
          {mode === 'edit' ? (
            <textarea
              className="smarteditor-textarea"
              value={content}
              onChange={e => setContent(e.target.value)}
              rows={7}
            />
          ) : (
            <div className="smarteditor-preview">{content}</div>
          )}
        </div>
        <div className="smarteditor-footer">
          <span className="smarteditor-counts">Words: {wordCount} &nbsp;|&nbsp; Characters: {charCount}</span>
          <button className="smarteditor-save-btn">Save Content</button>
        </div>
      </div>
    </div>
  );
};

export default SmartEditor; 