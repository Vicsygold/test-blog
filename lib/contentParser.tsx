import { CodeBlock } from "@/components/CodeBlock";

export function parseContent(content: string) {
  const parts = content.split(/(```[\s\S]*?```)/g);

  return parts.map((part, index) => {
    if (part.startsWith('```') && part.endsWith('```')) {
      // Extract language and code
      const match = part.match(/```(\w+)?\n?([\s\S]*?)```/);
      if (match) {
        const [, language = 'javascript', code] = match;
        return <CodeBlock key={index} language={language}>{code}</CodeBlock>;
      }
    }

    // Handle bold text
    if (part.includes('**')) {
      const boldParts = part.split(/(\*\*.*?\*\*)/g);
      return (
        <span key={index}>
          {boldParts.map((boldPart, boldIndex) => {
            if (boldPart.startsWith('**') && boldPart.endsWith('**')) {
              return <strong key={boldIndex}>{boldPart.slice(2, -2)}</strong>;
            }
            return boldPart;
          })}
        </span>
      );
    }

    // Regular paragraph
    return part.split('\n\n').map((paragraph, pIndex) => (
      <p key={`${index}-${pIndex}`} className={pIndex > 0 ? 'mt-4' : ''}>
        {paragraph}
      </p>
    ));
  });
}