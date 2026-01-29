'use client';

import { useCallback, useState, useRef } from 'react';
import { canConvertToText } from '@/lib/fileUtils';

interface FileUploaderProps {
    onFilesSelected: (files: File[]) => void;
    disabled?: boolean;
}

export default function FileUploader({ onFilesSelected, disabled }: FileUploaderProps) {
    const [isDragging, setIsDragging] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);
    const folderInputRef = useRef<HTMLInputElement>(null);

    const processFiles = useCallback((fileList: FileList | File[]) => {
        const files = Array.from(fileList);
        const textFiles = files.filter(file => canConvertToText(file.name));

        if (textFiles.length > 0) {
            onFilesSelected(textFiles);
        }
    }, [onFilesSelected]);

    const handleDragEnter = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        if (!disabled) {
            setIsDragging(true);
        }
    }, [disabled]);

    const handleDragLeave = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(false);
    }, []);

    const handleDragOver = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
    }, []);

    const handleDrop = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(false);

        if (disabled) return;

        const items = e.dataTransfer.items;
        const files: File[] = [];

        // Handle both files and folder drops
        const processEntry = async (entry: FileSystemEntry): Promise<void> => {
            if (entry.isFile) {
                const fileEntry = entry as FileSystemFileEntry;
                return new Promise((resolve) => {
                    fileEntry.file((file) => {
                        // Preserve the full path
                        Object.defineProperty(file, 'webkitRelativePath', {
                            value: entry.fullPath.slice(1), // Remove leading slash
                            writable: false
                        });
                        files.push(file);
                        resolve();
                    });
                });
            } else if (entry.isDirectory) {
                const dirEntry = entry as FileSystemDirectoryEntry;
                const reader = dirEntry.createReader();
                return new Promise((resolve) => {
                    reader.readEntries(async (entries) => {
                        await Promise.all(entries.map(processEntry));
                        resolve();
                    });
                });
            }
        };

        const processItems = async () => {
            const entries: FileSystemEntry[] = [];
            for (let i = 0; i < items.length; i++) {
                const entry = items[i].webkitGetAsEntry();
                if (entry) {
                    entries.push(entry);
                }
            }
            await Promise.all(entries.map(processEntry));
            if (files.length > 0) {
                processFiles(files);
            }
        };

        processItems();
    }, [disabled, processFiles]);

    const handleFileChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files) {
            processFiles(e.target.files);
        }
        // Reset the input so the same file can be selected again
        e.target.value = '';
    }, [processFiles]);

    return (
        <div className="space-y-4">
            {/* Drop Zone */}
            <div
                className={`
          relative border-2 border-dashed rounded-2xl p-8 md:p-12 text-center
          transition-all duration-300 ease-out cursor-pointer
          ${disabled ? 'opacity-50 cursor-not-allowed' : ''}
          ${isDragging
                        ? 'border-purple-500 bg-purple-500/10 scale-[1.02]'
                        : 'border-gray-700 hover:border-purple-500/50 hover:bg-gray-800/50'
                    }
        `}
                onDragEnter={handleDragEnter}
                onDragLeave={handleDragLeave}
                onDragOver={handleDragOver}
                onDrop={handleDrop}
                onClick={() => !disabled && fileInputRef.current?.click()}
            >
                {/* Glow effect */}
                <div className={`
          absolute inset-0 rounded-2xl transition-opacity duration-300
          ${isDragging ? 'opacity-100' : 'opacity-0'}
          bg-gradient-to-r from-purple-500/20 via-pink-500/20 to-purple-500/20
          blur-xl -z-10
        `} />

                {/* Icon */}
                <div className={`
          mx-auto w-16 h-16 mb-4 rounded-2xl flex items-center justify-center
          transition-all duration-300
          ${isDragging
                        ? 'bg-purple-500/20 scale-110'
                        : 'bg-gray-800'
                    }
        `}>
                    <svg
                        className={`w-8 h-8 transition-colors duration-300 ${isDragging ? 'text-purple-400' : 'text-gray-400'}`}
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={1.5}
                            d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                        />
                    </svg>
                </div>

                {/* Text */}
                <h3 className="text-lg font-semibold text-white mb-2">
                    {isDragging ? 'Drop files here' : 'Drag & drop files or folders'}
                </h3>
                <p className="text-gray-400 text-sm mb-4">
                    Or click to browse your computer
                </p>

                {/* Supported formats hint */}
                <p className="text-gray-500 text-xs">
                    Supports 100+ programming languages and file formats
                </p>
            </div>

            {/* Hidden file inputs */}
            <input
                ref={fileInputRef}
                type="file"
                multiple
                className="hidden"
                onChange={handleFileChange}
                disabled={disabled}
            />

            <input
                ref={folderInputRef}
                type="file"
                multiple
                // @ts-expect-error - webkitdirectory is a non-standard attribute
                webkitdirectory=""
                className="hidden"
                onChange={handleFileChange}
                disabled={disabled}
            />

            {/* Alternative buttons */}
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    disabled={disabled}
                    className="px-6 py-2.5 text-sm font-medium text-white bg-gray-800 rounded-xl
            hover:bg-gray-700 transition-all duration-200 disabled:opacity-50
            border border-gray-700 hover:border-gray-600"
                >
                    <span className="flex items-center justify-center gap-2">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 13h6m-3-3v6m5 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                        </svg>
                        Select Files
                    </span>
                </button>

                <button
                    type="button"
                    onClick={() => folderInputRef.current?.click()}
                    disabled={disabled}
                    className="px-6 py-2.5 text-sm font-medium text-white bg-gray-800 rounded-xl
            hover:bg-gray-700 transition-all duration-200 disabled:opacity-50
            border border-gray-700 hover:border-gray-600"
                >
                    <span className="flex items-center justify-center gap-2">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />
                        </svg>
                        Select Folder
                    </span>
                </button>
            </div>
        </div>
    );
}
