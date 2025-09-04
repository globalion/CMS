import React, { useState } from 'react';

const QuickDraft = () => {
  const [draft, setDraft] = useState({ title: '', content: '' });

  return (
    <div className="home-draft">
      <h2 className="home-draft-title">Quick Draft</h2>
      <form className="home-draft-form">
        <label className="home-draft-label">Title</label>
        <input
          className="home-draft-input"
          type="text"
          placeholder="Enter title"
          value={draft.title}
          onChange={e => setDraft({ ...draft, title: e.target.value })}
        />
        <label className="home-draft-label">Content</label>
        <textarea
          className="home-draft-textarea"
          placeholder="Enter content"
          value={draft.content}
          onChange={e => setDraft({ ...draft, content: e.target.value })}
        />
      </form>
    </div>
  );
};

export default QuickDraft; 