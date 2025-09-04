
import React, { useState, useCallback } from 'react';
import { CodeEditor } from './components/CodeEditor';
import { AnalysisResult } from './components/AnalysisResult';
import { Loader } from './components/Loader';
import { ShieldCheckIcon } from './components/ShieldCheckIcon';
import { auditCode } from './services/geminiService';

const initialCode = `
const express = require('express');
const app = express();
const db = require('./db'); // Assume a database connection module

app.get('/user/:id', (req, res) => {
  const userId = req.params.id;
  // This line is vulnerable to SQL Injection
  const query = \`SELECT * FROM users WHERE id = \${userId}\`; 

  db.query(query, (err, result) => {
    if (err) {
      return res.status(500).send('Error retrieving user');
    }
    if (result.rows.length === 0) {
      return res.status(404).send('User not found');
    }
    res.json(result.rows[0]);
  });
});

app.listen(3000, () => {
  console.log('Server running on port 3000');
});
`;

const App: React.FC = () => {
  const [code, setCode] = useState<string>(initialCode);
  const [analysis, setAnalysis] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleAudit = useCallback(async () => {
    if (!code.trim()) {
      setError('Please enter some code to audit.');
      return;
    }
    setIsLoading(true);
    setError(null);
    setAnalysis('');

    try {
      const result = await auditCode(code);
      setAnalysis(result);
    } catch (err) {
      console.error(err);
      setError('Failed to get analysis. Please check your API key and network connection.');
    } finally {
      setIsLoading(false);
    }
  }, [code]);

  return (
    <div className="min-h-screen bg-gray-900 text-gray-200 flex flex-col">
      <header className="bg-gray-900/80 backdrop-blur-sm border-b border-blue-500/30 p-4 sticky top-0 z-10">
        <div className="container mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-teal-300">
            AI Code Security Auditor
          </h1>
          <button
            onClick={handleAudit}
            disabled={isLoading}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700 disabled:bg-gray-500 disabled:cursor-not-allowed transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-opacity-75"
          >
            {isLoading ? (
              <>
                <Loader />
                Auditing...
              </>
            ) : (
              <>
                <ShieldCheckIcon className="w-5 h-5" />
                Audit Code
              </>
            )}
          </button>
        </div>
      </header>

      <main className="flex-grow container mx-auto p-4 grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="flex flex-col h-[calc(100vh-120px)]">
          <h2 className="text-xl font-semibold mb-3 text-gray-300">Your Codebase</h2>
          <CodeEditor value={code} onChange={setCode} />
        </div>
        <div className="flex flex-col h-[calc(100vh-120px)]">
          <h2 className="text-xl font-semibold mb-3 text-gray-300">Security Analysis</h2>
          <div className="bg-[#1a1b26] rounded-lg border border-gray-700/50 flex-grow overflow-y-auto p-4 font-mono">
            {isLoading && (
               <div className="flex flex-col items-center justify-center h-full text-gray-400">
                 <Loader />
                 <p className="mt-4 text-lg">Analyzing for vulnerabilities...</p>
                 <p className="text-sm">This may take a moment.</p>
               </div>
            )}
            {error && <div className="text-red-400 bg-red-900/50 p-4 rounded-md">{error}</div>}
            {!isLoading && !error && !analysis && (
              <div className="flex items-center justify-center h-full text-gray-500">
                <p>Analysis results will appear here.</p>
              </div>
            )}
            {analysis && <AnalysisResult content={analysis} />}
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;
