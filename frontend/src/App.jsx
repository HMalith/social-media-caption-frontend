import { useState } from 'react';
import './App.css';

function App() {
  const [context, setContext] = useState('');
  const [image, setImage] = useState(null);
  const [platform, setPlatform] = useState('Facebook');
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  // Added platforms to cover major video/image networks
  const platforms = ['Facebook', 'Instagram', 'TikTok', 'Twitter/X', 'LinkedIn'];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setResult('');
    setCopied(false);

    const formData = new FormData();
    formData.append('platform', platform);
    if (context) formData.append('context', context);
    if (image) formData.append('image', image);

    try {
      const response = await fetch('http://localhost:8080/api/captions/generate', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) throw new Error('Server error');

      const data = await response.text();
      setResult(data);
    } catch (error) {
      console.error(error);
      setResult('Failed to connect to the backend. Is Spring Boot running?');
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(result);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="app-container">
      <header>
        <h1>Caption & Hashtags</h1>
        <p>Drop your content below. The AI will generate optimized text and viral hashtags.</p>
      </header>

      <form onSubmit={handleSubmit} className="generator-form">
        <div className="form-group">
          <label>Platform</label>
          <select
            value={platform}
            onChange={(e) => setPlatform(e.target.value)}
          >
            {platforms.map(p => (
              <option key={p} value={p}>{p}</option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label>Post Details</label>
          <textarea
            placeholder="What happens in this post? (e.g., A realistic cat tracking a laser...)"
            value={context}
            onChange={(e) => setContext(e.target.value)}
            rows="3"
          />
        </div>

        <div className="form-group">
          <label>Image/Video Thumbnail (Optional)</label>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setImage(e.target.files[0])}
            className="file-input"
          />
        </div>

        <button type="submit" disabled={loading} className="submit-btn">
          {loading ? 'Analyzing & Generating...' : 'Generate AI Magic ✨'}
        </button>
      </form>

      {result && (
        <div className="result-wrapper">
          <div className="result-header">
            <h3>Ready to Post:</h3>
            <button onClick={handleCopy} className="copy-btn">
              {copied ? 'Copied! ✓' : 'Copy Text'}
            </button>
          </div>
          <div className="result-box">
            <p>{result}</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;