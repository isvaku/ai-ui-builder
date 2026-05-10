import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { vscDarkPlus } from "react-syntax-highlighter/dist/esm/styles/prism";

interface CodeViewerProps {
  code: string;
}

export function CodeViewer({ code }: CodeViewerProps) {
  return (
    <div className="h-full overflow-auto">
      <SyntaxHighlighter
        language="tsx"
        style={vscDarkPlus}
        showLineNumbers
        customStyle={{
          margin: 0,
          borderRadius: 0,
          minHeight: "100%",
          fontSize: "13px",
          lineHeight: "1.6",
          background: "transparent",
        }}
        lineNumberStyle={{ color: "#4b5563", minWidth: "2.5em" }}
      >
        {code}
      </SyntaxHighlighter>
    </div>
  );
}
