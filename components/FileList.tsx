'use client';

import { useState } from 'react';
import { formatFileSize, getLanguageFromFilename, getRelativePath } from '@/lib/fileUtils';
import CodePreview from './CodePreview';

interface FileListProps {
    files: File[];
    fileContents: Map<File, string>;
    onRemoveFile: (file: File) => void;
    onRemoveAll: () => void;
}

export default function FileList({ files, fileContents, onRemoveFile, onRemoveAll }: FileListProps) {
    const [expandedFile, setExpandedFile] = useState<File | null>(null);

    if (files.length === 0) {
        return null;
    }

    const totalSize = files.reduce((sum, file) => sum + file.size, 0);

    return (
        <div className="space-y-4">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <h2 className="text-lg font-semibold text-white">Selected Files</h2>
                    <span className="px-2.5 py-0.5 text-xs font-medium bg-purple-500/20 text-purple-400 rounded-full">
                        {files.length} file{files.length !== 1 ? 's' : ''}
                    </span>
                    <span className="text-sm text-gray-500">
                        ({formatFileSize(totalSize)} total)
                    </span>
                </div>
                <button
                    onClick={onRemoveAll}
                    className="px-4 py-1.5 text-sm font-medium text-red-400 hover:text-red-300
            bg-red-500/10 hover:bg-red-500/20 rounded-lg transition-all duration-200"
                >
                    Remove All
                </button>
            </div>

            {/* File List */}
            <div className="space-y-2">
                {files.map((file, index) => {
                    const relativePath = getRelativePath(file);
                    const langInfo = getLanguageFromFilename(file.name);
                    const isExpanded = expandedFile === file;
                    const content = fileContents.get(file);

                    return (
                        <div
                            key={`${relativePath}-${index}`}
                            className="group bg-gray-800/50 border border-gray-700/50 rounded-xl overflow-hidden
                hover:border-gray-600/50 transition-all duration-200"
                        >
                            {/* File Header */}
                            <div className="flex items-center gap-3 p-3">
                                {/* Language Icon */}
                                <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-gray-700/50 flex items-center justify-center">
                                    <span className="text-xs font-mono text-gray-400">
                                        {file.name.split('.').pop()?.slice(0, 4).toUpperCase() || 'TXT'}
                                    </span>
                                </div>

                                {/* File Info */}
                                <div className="flex-1 min-w-0">
                                    <p className="text-sm font-medium text-white truncate" title={relativePath}>
                                        {relativePath}
                                    </p>
                                    <p className="text-xs text-gray-500 flex items-center gap-2">
                                        <span>{langInfo.language}</span>
                                        <span>•</span>
                                        <span>{formatFileSize(file.size)}</span>
                                    </p>
                                </div>

                                {/* Actions */}
                                <div className="flex items-center gap-2">
                                    {/* Preview Toggle */}
                                    {content && (
                                        <button
                                            onClick={() => setExpandedFile(isExpanded ? null : file)}
                                            className={`p-2 rounded-lg transition-all duration-200
                        ${isExpanded
                                                    ? 'bg-purple-500/20 text-purple-400'
                                                    : 'text-gray-400 hover:text-white hover:bg-gray-700/50'
                                                }`}
                                            title={isExpanded ? 'Hide preview' : 'Show preview'}
                                        >
                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                                    d={isExpanded
                                                        ? "M5 15l7-7 7 7"
                                                        : "M19 9l-7 7-7-7"
                                                    }
                                                />
                                            </svg>
                                        </button>
                                    )}

                                    {/* Remove Button */}
                                    <button
                                        onClick={() => onRemoveFile(file)}
                                        className="p-2 text-gray-400 hover:text-red-400 hover:bg-red-500/10 
                      rounded-lg transition-all duration-200"
                                        title="Remove file"
                                    >
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                        </svg>
                                    </button>
                                </div>
                            </div>

                            {/* Code Preview */}
                            {isExpanded && content && (
                                <div className="border-t border-gray-700/50">
                                    <CodePreview
                                        code={content}
                                        language={langInfo.prismLanguage}
                                        filename={file.name}
                                    />
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
