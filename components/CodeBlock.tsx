"use client";

import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { oneLight, oneDark } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { useTheme } from './ThemeProvider';

interface CodeBlockProps {
  children: string;
  language?: string;
}

export function CodeBlock({ children, language = 'javascript' }: CodeBlockProps) {
  const { theme } = useTheme();
  const style = theme === 'dark' ? oneDark : oneLight;

  return (
    <div className="my-6 rounded-lg overflow-hidden border border-slate-200 dark:border-slate-700">
      <SyntaxHighlighter
        language={language}
        style={style}
        customStyle={{
          margin: 0,
          padding: '1rem',
          fontSize: '0.875rem',
          lineHeight: '1.5',
        }}
        showLineNumbers={true}
        wrapLines={true}
      >
        {children.trim()}
      </SyntaxHighlighter>
    </div>
  );
}