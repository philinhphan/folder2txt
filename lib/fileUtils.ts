import { getExtensionInfo, isTextFile } from './supportedExtensions';

export interface FileWithContent {
    file: File;
    content: string;
    relativePath: string;
}

/**
 * Read a file's content as text
 */
export async function readFileAsText(file: File): Promise<string> {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result as string);
        reader.onerror = () => reject(new Error(`Failed to read file: ${file.name}`));
        reader.readAsText(file);
    });
}

/**
 * Merge multiple files into a single text blob with clear headers
 */
export function mergeFiles(files: FileWithContent[]): string {
    const separator = '='.repeat(80);

    return files.map((fileData) => {
        const header = `${separator}\nFile: ${fileData.relativePath}\n${separator}\n\n`;
        return header + fileData.content + '\n\n';
    }).join('');
}

/**
 * Create a downloadable blob from merged content
 */
export function createDownloadBlob(content: string): Blob {
    return new Blob([content], { type: 'text/plain;charset=utf-8' });
}

/**
 * Format file size in human-readable format
 */
export function formatFileSize(bytes: number): string {
    if (bytes === 0) return '0 B';

    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));

    return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i];
}

/**
 * Get language info for syntax highlighting
 */
export function getLanguageFromFilename(filename: string) {
    return getExtensionInfo(filename);
}

/**
 * Check if a file can be converted to text
 */
export function canConvertToText(filename: string): boolean {
    return isTextFile(filename);
}

/**
 * Filter files that can be converted to text
 */
export function filterTextFiles(files: File[]): File[] {
    return files.filter(file => canConvertToText(file.name));
}

/**
 * Get the relative path from the File object (for folder uploads)
 */
export function getRelativePath(file: File): string {
    // webkitRelativePath is available for folder uploads
    const webkitPath = (file as File & { webkitRelativePath?: string }).webkitRelativePath;
    return webkitPath || file.name;
}
