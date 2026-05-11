import { useEffect, useRef } from "react";

const IFRAME_SRCDOC = `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <script src="https://cdn.tailwindcss.com"></script>
  <script src="https://unpkg.com/react@18/umd/react.development.js"></script>
  <script src="https://unpkg.com/react-dom@18/umd/react-dom.development.js"></script>
  <script src="https://unpkg.com/@babel/standalone/babel.min.js"></script>
  <style>* { box-sizing: border-box; } body { margin: 0; }</style>
</head>
<body>
  <div id="root"></div>
  <script>
    var useState = React.useState;
    var useEffect = React.useEffect;
    var useRef = React.useRef;
    var useMemo = React.useMemo;
    var useCallback = React.useCallback;
    var rootInstance = null;

    function renderCode(code) {
      try {
        var cleaned = code
          .replace(/export\\s+default\\s+/g, '')
          .replace(/export\\s+/g, '');

        var transformed = Babel.transform(cleaned, { presets: ['react'] }).code;

        var fn = new Function(
          'React', 'useState', 'useEffect', 'useRef', 'useMemo', 'useCallback',
          transformed + '\\nreturn typeof GeneratedPage !== "undefined" ? GeneratedPage : null;'
        );
        var Component = fn(React, useState, useEffect, useRef, useMemo, useCallback);

        if (!Component) throw new Error('No component named GeneratedPage was found.');

        if (!rootInstance) rootInstance = ReactDOM.createRoot(document.getElementById('root'));
        rootInstance.render(React.createElement(Component));
        window.parent.postMessage({ type: 'rendered' }, '*');
      } catch (err) {
        var msg = err && err.message ? err.message : String(err);
        document.getElementById('root').innerHTML =
          '<div style="color:#f87171;padding:16px;font-family:monospace;font-size:12px;white-space:pre-wrap">' +
          '<b>Render error</b>\\n\\n' + msg + '</div>';
        window.parent.postMessage({ type: 'error', message: msg }, '*');
      }
    }

    window.addEventListener('message', function (e) {
      if (e.data && e.data.type === 'render') renderCode(e.data.code);
    });

    window.parent.postMessage({ type: 'ready' }, '*');
  </script>
</body>
</html>`;

interface PreviewRendererProps {
  code: string | null;
  onRendered?: () => void;
  onError?: () => void;
}

export function PreviewRenderer({
  code,
  onRendered,
  onError,
}: PreviewRendererProps) {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const codeRef = useRef(code);
  codeRef.current = code;
  const onRenderedRef = useRef(onRendered);
  onRenderedRef.current = onRendered;
  const onErrorRef = useRef(onError);
  onErrorRef.current = onError;

  useEffect(() => {
    const iframe = iframeRef.current;
    if (!iframe) return;

    const handleMessage = (e: MessageEvent) => {
      if (e.source !== iframe.contentWindow) return;
      if (e.data?.type === "ready" && codeRef.current) {
        iframe.contentWindow?.postMessage(
          { type: "render", code: codeRef.current },
          "*",
        );
      }
      if (e.data?.type === "rendered") {
        onRenderedRef.current?.();
      }
      if (e.data?.type === "error") {
        onErrorRef.current?.();
      }
    };

    window.addEventListener("message", handleMessage);
    iframe.srcdoc = IFRAME_SRCDOC;

    return () => window.removeEventListener("message", handleMessage);
  }, []);

  const isFirstRender = useRef(true);
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    if (!code) return;
    iframeRef.current?.contentWindow?.postMessage(
      { type: "render", code },
      "*",
    );
  }, [code]);

  return (
    <iframe
      ref={iframeRef}
      sandbox="allow-scripts"
      className="w-full h-full border-0"
      title="UI Preview"
    />
  );
}
