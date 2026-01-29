'use client';

import { useState, useCallback, useEffect } from 'react';
import { saveAs } from 'file-saver';
import FileUploader from '@/components/FileUploader';
import FileList from '@/components/FileList';
import ProgressBar from '@/components/ProgressBar';
import { readFileAsText, mergeFiles, createDownloadBlob, getRelativePath, FileWithContent } from '@/lib/fileUtils';

type ProcessStatus = 'idle' | 'processing' | 'success' | 'error';

export default function Home() {
  const [files, setFiles] = useState<File[]>([]);
  const [fileContents, setFileContents] = useState<Map<File, string>>(new Map());
  const [outputFilename, setOutputFilename] = useState('merged_output.txt');
  const [status, setStatus] = useState<ProcessStatus>('idle');
  const [progress, setProgress] = useState(0);
  const [statusMessage, setStatusMessage] = useState('');
  const [mergedContent, setMergedContent] = useState<string | null>(null);

  // Read file contents when files are added
  useEffect(() => {
    const readNewFiles = async () => {
      const newContents = new Map(fileContents);
      for (const file of files) {
        if (!newContents.has(file)) {
          try {
            const content = await readFileAsText(file);
            newContents.set(file, content);
          } catch (error) {
            console.error(`Failed to read ${file.name}:`, error);
          }
        }
      }
      setFileContents(newContents);
    };
    readNewFiles();
  }, [files, fileContents]);

  const handleFilesSelected = useCallback((newFiles: File[]) => {
    setFiles(prev => {
      // Avoid duplicates based on name + size + lastModified
      const existingKeys = new Set(prev.map(f => `${f.name}-${f.size}-${f.lastModified}`));
      const uniqueNew = newFiles.filter(f => !existingKeys.has(`${f.name}-${f.size}-${f.lastModified}`));
      return [...prev, ...uniqueNew];
    });
    // Reset status when new files are added
    setStatus('idle');
    setMergedContent(null);
  }, []);

  const handleRemoveFile = useCallback((fileToRemove: File) => {
    setFiles(prev => prev.filter(f => f !== fileToRemove));
    setFileContents(prev => {
      const newContents = new Map(prev);
      newContents.delete(fileToRemove);
      return newContents;
    });
  }, []);

  const handleRemoveAll = useCallback(() => {
    setFiles([]);
    setFileContents(new Map());
    setStatus('idle');
    setMergedContent(null);
  }, []);

  const handleMerge = useCallback(async () => {
    if (files.length === 0) return;

    setStatus('processing');
    setProgress(0);
    setStatusMessage('Reading files...');

    try {
      // Collect file contents with progress updates
      const filesWithContent: FileWithContent[] = [];
      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        let content = fileContents.get(file);

        if (!content) {
          content = await readFileAsText(file);
        }

        filesWithContent.push({
          file,
          content,
          relativePath: getRelativePath(file),
        });

        // Update progress
        const currentProgress = ((i + 1) / files.length) * 80;
        setProgress(currentProgress);
        setStatusMessage(`Processing ${file.name}...`);

        // Small delay for visual feedback
        await new Promise(resolve => setTimeout(resolve, 50));
      }

      setProgress(90);
      setStatusMessage('Merging files...');

      // Merge files
      const merged = mergeFiles(filesWithContent);
      setMergedContent(merged);

      setProgress(100);
      setStatus('success');
      setStatusMessage('Files merged successfully!');
    } catch (error) {
      setStatus('error');
      setStatusMessage(error instanceof Error ? error.message : 'An error occurred');
    }
  }, [files, fileContents]);

  const handleDownload = useCallback(() => {
    if (!mergedContent) return;

    const blob = createDownloadBlob(mergedContent);
    saveAs(blob, outputFilename);
  }, [mergedContent, outputFilename]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950">
      {/* Background effects */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-pink-500/10 rounded-full blur-3xl" />
      </div>

      {/* Content */}
      <div className="relative container mx-auto px-4 py-8 md:py-16 max-w-4xl">
        {/* Header */}
        <header className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-purple-500/10 border border-purple-500/20 rounded-full mb-6">
            <span className="w-2 h-2 bg-purple-500 rounded-full animate-pulse" />
            <span className="text-sm text-purple-400 font-medium">File Merger Tool</span>
          </div>

          <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-white via-purple-200 to-pink-200 bg-clip-text text-transparent">
            FileMerger
          </h1>

          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Effortlessly merge multiple code files into a single consolidated document.
            Supports 100+ programming languages with syntax highlighting.
          </p>
        </header>

        {/* Main Card */}
        <div className="bg-gray-900/50 backdrop-blur-xl border border-gray-800 rounded-3xl p-6 md:p-8 shadow-2xl">
          {/* File Uploader */}
          <FileUploader
            onFilesSelected={handleFilesSelected}
            disabled={status === 'processing'}
          />

          {/* File List */}
          {files.length > 0 && (
            <div className="mt-8">
              <FileList
                files={files}
                fileContents={fileContents}
                onRemoveFile={handleRemoveFile}
                onRemoveAll={handleRemoveAll}
              />
            </div>
          )}

          {/* Output Settings & Actions */}
          {files.length > 0 && (
            <div className="mt-8 pt-8 border-t border-gray-800">
              {/* Output Filename */}
              <div className="mb-6">
                <label htmlFor="outputFilename" className="block text-sm font-medium text-gray-300 mb-2">
                  Output File Name
                </label>
                <input
                  type="text"
                  id="outputFilename"
                  value={outputFilename}
                  onChange={(e) => setOutputFilename(e.target.value)}
                  placeholder="merged_output.txt"
                  className="w-full px-4 py-3 bg-gray-800/50 border border-gray-700 rounded-xl
                    text-white placeholder-gray-500 focus:outline-none focus:ring-2 
                    focus:ring-purple-500/50 focus:border-purple-500 transition-all"
                  disabled={status === 'processing'}
                />
              </div>

              {/* Progress Bar */}
              <div className="mb-6">
                <ProgressBar
                  progress={progress}
                  status={status}
                  message={statusMessage}
                />
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={handleMerge}
                  disabled={status === 'processing' || files.length === 0}
                  className="flex-1 px-6 py-3.5 bg-gradient-to-r from-purple-600 to-pink-600 
                    text-white font-semibold rounded-xl shadow-lg shadow-purple-500/25
                    hover:from-purple-500 hover:to-pink-500 hover:shadow-purple-500/40
                    disabled:opacity-50 disabled:cursor-not-allowed disabled:shadow-none
                    transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98]"
                >
                  {status === 'processing' ? (
                    <span className="flex items-center justify-center gap-2">
                      <svg className="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                      </svg>
                      Processing...
                    </span>
                  ) : (
                    'Merge Files'
                  )}
                </button>

                {status === 'success' && mergedContent && (
                  <button
                    onClick={handleDownload}
                    className="flex-1 px-6 py-3.5 bg-gradient-to-r from-green-600 to-emerald-600 
                      text-white font-semibold rounded-xl shadow-lg shadow-green-500/25
                      hover:from-green-500 hover:to-emerald-500 hover:shadow-green-500/40
                      transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98]"
                  >
                    <span className="flex items-center justify-center gap-2">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                          d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                        />
                      </svg>
                      Download Merged File
                    </span>
                  </button>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <footer className="text-center mt-12 text-gray-500 text-sm">
          <p>
            All file processing happens locally in your browser.
            <br />
            Your files are never uploaded to any server.
          </p>
        </footer>
      </div>
    </div>
  );
}
