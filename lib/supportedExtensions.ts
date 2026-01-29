// Comprehensive list of supported file extensions mapped to Prism language identifiers
export interface ExtensionInfo {
  language: string; // Display name
  prismLanguage: string; // Prism.js language identifier
}

export const supportedExtensions: Record<string, ExtensionInfo> = {
  // JavaScript/TypeScript
  '.js': { language: 'JavaScript', prismLanguage: 'javascript' },
  '.jsx': { language: 'JSX', prismLanguage: 'jsx' },
  '.ts': { language: 'TypeScript', prismLanguage: 'typescript' },
  '.tsx': { language: 'TSX', prismLanguage: 'tsx' },
  '.mjs': { language: 'JavaScript (ESM)', prismLanguage: 'javascript' },
  '.cjs': { language: 'JavaScript (CJS)', prismLanguage: 'javascript' },

  // Web
  '.html': { language: 'HTML', prismLanguage: 'markup' },
  '.htm': { language: 'HTML', prismLanguage: 'markup' },
  '.css': { language: 'CSS', prismLanguage: 'css' },
  '.scss': { language: 'SCSS', prismLanguage: 'scss' },
  '.sass': { language: 'Sass', prismLanguage: 'sass' },
  '.less': { language: 'Less', prismLanguage: 'less' },
  '.svg': { language: 'SVG', prismLanguage: 'markup' },

  // Python
  '.py': { language: 'Python', prismLanguage: 'python' },
  '.pyw': { language: 'Python', prismLanguage: 'python' },
  '.pyi': { language: 'Python Stub', prismLanguage: 'python' },
  '.pyx': { language: 'Cython', prismLanguage: 'python' },

  // Java/JVM
  '.java': { language: 'Java', prismLanguage: 'java' },
  '.kt': { language: 'Kotlin', prismLanguage: 'kotlin' },
  '.kts': { language: 'Kotlin Script', prismLanguage: 'kotlin' },
  '.scala': { language: 'Scala', prismLanguage: 'scala' },
  '.groovy': { language: 'Groovy', prismLanguage: 'groovy' },
  '.gradle': { language: 'Gradle', prismLanguage: 'groovy' },
  '.clj': { language: 'Clojure', prismLanguage: 'clojure' },

  // C/C++
  '.c': { language: 'C', prismLanguage: 'c' },
  '.h': { language: 'C Header', prismLanguage: 'c' },
  '.cpp': { language: 'C++', prismLanguage: 'cpp' },
  '.cc': { language: 'C++', prismLanguage: 'cpp' },
  '.cxx': { language: 'C++', prismLanguage: 'cpp' },
  '.hpp': { language: 'C++ Header', prismLanguage: 'cpp' },
  '.hxx': { language: 'C++ Header', prismLanguage: 'cpp' },

  // C#/.NET
  '.cs': { language: 'C#', prismLanguage: 'csharp' },
  '.fs': { language: 'F#', prismLanguage: 'fsharp' },
  '.vb': { language: 'Visual Basic', prismLanguage: 'vbnet' },

  // Go
  '.go': { language: 'Go', prismLanguage: 'go' },
  '.mod': { language: 'Go Module', prismLanguage: 'go' },

  // Rust
  '.rs': { language: 'Rust', prismLanguage: 'rust' },

  // Ruby
  '.rb': { language: 'Ruby', prismLanguage: 'ruby' },
  '.erb': { language: 'ERB', prismLanguage: 'erb' },
  '.rake': { language: 'Ruby', prismLanguage: 'ruby' },
  '.gemspec': { language: 'Ruby', prismLanguage: 'ruby' },

  // PHP
  '.php': { language: 'PHP', prismLanguage: 'php' },
  '.phtml': { language: 'PHP', prismLanguage: 'php' },

  // Swift/Objective-C
  '.swift': { language: 'Swift', prismLanguage: 'swift' },
  '.m': { language: 'Objective-C', prismLanguage: 'objectivec' },
  '.mm': { language: 'Objective-C++', prismLanguage: 'objectivec' },

  // Shell scripting
  '.sh': { language: 'Shell', prismLanguage: 'bash' },
  '.bash': { language: 'Bash', prismLanguage: 'bash' },
  '.zsh': { language: 'Zsh', prismLanguage: 'bash' },
  '.fish': { language: 'Fish', prismLanguage: 'bash' },
  '.ps1': { language: 'PowerShell', prismLanguage: 'powershell' },
  '.psm1': { language: 'PowerShell', prismLanguage: 'powershell' },
  '.bat': { language: 'Batch', prismLanguage: 'batch' },
  '.cmd': { language: 'Batch', prismLanguage: 'batch' },

  // Data formats
  '.json': { language: 'JSON', prismLanguage: 'json' },
  '.jsonc': { language: 'JSON with Comments', prismLanguage: 'json' },
  '.json5': { language: 'JSON5', prismLanguage: 'json' },
  '.xml': { language: 'XML', prismLanguage: 'markup' },
  '.yaml': { language: 'YAML', prismLanguage: 'yaml' },
  '.yml': { language: 'YAML', prismLanguage: 'yaml' },
  '.toml': { language: 'TOML', prismLanguage: 'toml' },
  '.ini': { language: 'INI', prismLanguage: 'ini' },
  '.cfg': { language: 'Config', prismLanguage: 'ini' },
  '.conf': { language: 'Config', prismLanguage: 'ini' },
  '.properties': { language: 'Properties', prismLanguage: 'properties' },
  '.env': { language: 'Environment', prismLanguage: 'bash' },
  '.env.local': { language: 'Environment', prismLanguage: 'bash' },
  '.env.example': { language: 'Environment', prismLanguage: 'bash' },

  // Markdown/Documentation
  '.md': { language: 'Markdown', prismLanguage: 'markdown' },
  '.mdx': { language: 'MDX', prismLanguage: 'markdown' },
  '.rst': { language: 'reStructuredText', prismLanguage: 'rest' },
  '.txt': { language: 'Plain Text', prismLanguage: 'plaintext' },
  '.text': { language: 'Plain Text', prismLanguage: 'plaintext' },

  // Database
  '.sql': { language: 'SQL', prismLanguage: 'sql' },
  '.mysql': { language: 'MySQL', prismLanguage: 'sql' },
  '.pgsql': { language: 'PostgreSQL', prismLanguage: 'sql' },
  '.plsql': { language: 'PL/SQL', prismLanguage: 'plsql' },

  // Docker
  '.dockerfile': { language: 'Dockerfile', prismLanguage: 'docker' },

  // Build tools
  '.makefile': { language: 'Makefile', prismLanguage: 'makefile' },
  '.cmake': { language: 'CMake', prismLanguage: 'cmake' },

  // Lua
  '.lua': { language: 'Lua', prismLanguage: 'lua' },

  // R
  '.r': { language: 'R', prismLanguage: 'r' },
  '.rmd': { language: 'R Markdown', prismLanguage: 'r' },

  // Perl
  '.pl': { language: 'Perl', prismLanguage: 'perl' },
  '.pm': { language: 'Perl Module', prismLanguage: 'perl' },

  // Haskell
  '.hs': { language: 'Haskell', prismLanguage: 'haskell' },
  '.lhs': { language: 'Literate Haskell', prismLanguage: 'haskell' },

  // Elixir/Erlang
  '.ex': { language: 'Elixir', prismLanguage: 'elixir' },
  '.exs': { language: 'Elixir Script', prismLanguage: 'elixir' },
  '.erl': { language: 'Erlang', prismLanguage: 'erlang' },

  // Dart
  '.dart': { language: 'Dart', prismLanguage: 'dart' },

  // Julia
  '.jl': { language: 'Julia', prismLanguage: 'julia' },

  // GraphQL
  '.graphql': { language: 'GraphQL', prismLanguage: 'graphql' },
  '.gql': { language: 'GraphQL', prismLanguage: 'graphql' },

  // Assembly
  '.asm': { language: 'Assembly', prismLanguage: 'nasm' },
  '.s': { language: 'Assembly', prismLanguage: 'nasm' },

  // LaTeX
  '.tex': { language: 'LaTeX', prismLanguage: 'latex' },
  '.sty': { language: 'LaTeX Style', prismLanguage: 'latex' },

  // Vim
  '.vim': { language: 'Vim Script', prismLanguage: 'vim' },
  '.vimrc': { language: 'Vim Config', prismLanguage: 'vim' },

  // Protocol Buffers
  '.proto': { language: 'Protocol Buffers', prismLanguage: 'protobuf' },

  // Terraform
  '.tf': { language: 'Terraform', prismLanguage: 'hcl' },
  '.tfvars': { language: 'Terraform Variables', prismLanguage: 'hcl' },
  '.hcl': { language: 'HCL', prismLanguage: 'hcl' },

  // Nix
  '.nix': { language: 'Nix', prismLanguage: 'nix' },

  // MATLAB/Octave (note: .m conflicts with Objective-C, handled in getExtensionInfo)
  '.mat': { language: 'MATLAB', prismLanguage: 'matlab' },
  '.mlx': { language: 'MATLAB Live', prismLanguage: 'matlab' },

  // Zig
  '.zig': { language: 'Zig', prismLanguage: 'zig' },

  // V
  '.v': { language: 'V', prismLanguage: 'v' },

  // Solidity
  '.sol': { language: 'Solidity', prismLanguage: 'solidity' },

  // WASM
  '.wat': { language: 'WebAssembly Text', prismLanguage: 'wasm' },
  '.wast': { language: 'WebAssembly', prismLanguage: 'wasm' },

  // Misc config files (no extension - handled separately)
  '.gitignore': { language: 'Git Ignore', prismLanguage: 'gitignore' },
  '.gitattributes': { language: 'Git Attributes', prismLanguage: 'gitignore' },
  '.editorconfig': { language: 'EditorConfig', prismLanguage: 'ini' },
  '.prettierrc': { language: 'Prettier Config', prismLanguage: 'json' },
  '.eslintrc': { language: 'ESLint Config', prismLanguage: 'json' },
  '.babelrc': { language: 'Babel Config', prismLanguage: 'json' },

  // Log files
  '.log': { language: 'Log', prismLanguage: 'log' },

  // Diff/Patch
  '.diff': { language: 'Diff', prismLanguage: 'diff' },
  '.patch': { language: 'Patch', prismLanguage: 'diff' },
};

// Special filenames without extensions
export const specialFilenames: Record<string, ExtensionInfo> = {
  'Dockerfile': { language: 'Dockerfile', prismLanguage: 'docker' },
  'Makefile': { language: 'Makefile', prismLanguage: 'makefile' },
  'GNUmakefile': { language: 'Makefile', prismLanguage: 'makefile' },
  'Gemfile': { language: 'Ruby', prismLanguage: 'ruby' },
  'Rakefile': { language: 'Ruby', prismLanguage: 'ruby' },
  'Vagrantfile': { language: 'Ruby', prismLanguage: 'ruby' },
  'Podfile': { language: 'Ruby', prismLanguage: 'ruby' },
  'CMakeLists.txt': { language: 'CMake', prismLanguage: 'cmake' },
  '.gitignore': { language: 'Git Ignore', prismLanguage: 'gitignore' },
  '.dockerignore': { language: 'Docker Ignore', prismLanguage: 'gitignore' },
  '.npmignore': { language: 'NPM Ignore', prismLanguage: 'gitignore' },
  '.nvmrc': { language: 'Node Version', prismLanguage: 'bash' },
  '.node-version': { language: 'Node Version', prismLanguage: 'bash' },
};

export function getExtensionInfo(filename: string): ExtensionInfo {
  // Check special filenames first
  const basename = filename.split('/').pop() || filename;
  if (specialFilenames[basename]) {
    return specialFilenames[basename];
  }

  // Get the file extension (including the dot)
  const lastDotIndex = basename.lastIndexOf('.');
  if (lastDotIndex === -1) {
    return { language: 'Plain Text', prismLanguage: 'plaintext' };
  }

  const extension = basename.slice(lastDotIndex).toLowerCase();
  return supportedExtensions[extension] || { language: 'Plain Text', prismLanguage: 'plaintext' };
}

export function isTextFile(filename: string): boolean {
  const basename = filename.split('/').pop() || filename;

  // Check special filenames
  if (specialFilenames[basename]) {
    return true;
  }

  // Get extension
  const lastDotIndex = basename.lastIndexOf('.');
  if (lastDotIndex === -1) {
    // Files without extension - check common ones
    const noExtFiles = ['LICENSE', 'README', 'CHANGELOG', 'AUTHORS', 'CONTRIBUTORS', 'TODO', 'NOTES'];
    return noExtFiles.some(f => basename.toUpperCase().startsWith(f));
  }

  const extension = basename.slice(lastDotIndex).toLowerCase();
  return extension in supportedExtensions;
}
