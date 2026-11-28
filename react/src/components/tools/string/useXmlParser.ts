import { useState, useEffect, useCallback } from 'react';
import { parseString, Builder } from 'xml2js';
import type { ParserOptions } from 'xml2js';
import { toast } from 'react-toastify';

export interface UseXmlParserReturn {
  input: string;
  output: string;
  error: string;
  indentLevel: 2 | 4 | 8;
  setInput: (value: string) => void;
  setIndentLevel: (level: 2 | 4 | 8) => void;
  parseXml: () => void;
  copyToClipboard: () => Promise<boolean>;
  clearAll: () => void;
}

export const useXmlParser = (): UseXmlParserReturn => {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [error, setError] = useState('');
  const [indentLevel, setIndentLevel] = useState<2 | 4 | 8>(2);
  const [hasParsed, setHasParsed] = useState(false);

  const formatXml = useCallback((xml: string, spaces: 2 | 4 | 8): string => {
    let formatted = '';
    let indent = 0;
    const tab = ' '.repeat(spaces);
    const nodes = xml.match(/<[^>]+>|[^<>]+/g) || [];

    nodes.forEach((rawNode) => {
      const node = rawNode.trim();
      if (!node) return;

      if (node.startsWith('</')) {
        indent = Math.max(0, indent - 1);
        formatted += `${tab.repeat(indent)}${node}\n`;
      } else if (node.startsWith('<?') || node.startsWith('<!')) {
        formatted += `${tab.repeat(indent)}${node}\n`;
      } else if (node.startsWith('<') && !node.endsWith('/>')) {
        formatted += `${tab.repeat(indent)}${node}\n`;
        indent++;
      } else if (node.startsWith('<') && node.endsWith('/>')) {
        formatted += `${tab.repeat(indent)}${node}\n`;
      } else {
        formatted += `${tab.repeat(indent)}${node}\n`;
      }
    });

    return formatted.trim();
  }, []);

  const validateAndFormat = useCallback(
    (xmlString: string, spaces: 2 | 4 | 8) => {
      if (typeof DOMParser !== 'undefined') {
        const doc = new DOMParser().parseFromString(xmlString, 'application/xml');
        const parserError = doc.querySelector('parsererror');
        if (parserError) {
          throw new Error(parserError.textContent?.trim() || 'Invalid XML syntax');
        }
        return formatXml(xmlString, spaces);
      }

      return null;
    },
    [formatXml]
  );

  const parseXml = () => {
    const xmlString = input.trim();
    if (!xmlString) {
      setError('Please enter some XML to parse');
      setOutput('');
      setHasParsed(false);
      return;
    }

    try {
      const directResult = validateAndFormat(xmlString, indentLevel);
      if (directResult !== null) {
        setOutput(directResult);
        setError('');
        setHasParsed(true);
        return;
      }

      const options: ParserOptions = {
        explicitArray: false,
        explicitRoot: false,
        mergeAttrs: true,
        normalize: true,
        trim: true
      };

      parseString(xmlString, options, (parseErr: Error | null, result: unknown) => {
        if (parseErr) {
          setError(`Error parsing XML: ${parseErr.message}`);
          setOutput('');
          setHasParsed(false);
          return;
        }

        try {
          const builder = new Builder({
            renderOpts: {
              pretty: true,
              indent: ' '.repeat(indentLevel),
              newline: '\n'
            }
          });
          setOutput(builder.buildObject(result));
          setError('');
          setHasParsed(true);
        } catch (buildErr) {
          const errObj = buildErr instanceof Error ? buildErr : new Error('Unknown error building XML');
          setError(`Error formatting XML: ${errObj.message}`);
          setOutput('');
          setHasParsed(false);
        }
      });
    } catch (err) {
      const errObj = err instanceof Error ? err : new Error('Unknown error');
      setError(`Error parsing XML: ${errObj.message}`);
      setOutput('');
      setHasParsed(false);
    }
  };

  useEffect(() => {
    if (hasParsed && !error && input.trim()) {
      const formatted = formatXml(input.trim(), indentLevel);
      setOutput(formatted);
    }
  }, [indentLevel, hasParsed, error, input, formatXml]);

  const copyToClipboard = async (): Promise<boolean> => {
    try {
      await navigator.clipboard.writeText(output);
      toast.success('Copied to clipboard!');
      return true;
    } catch (err) {
      console.error('Copy failed: ', err);
      try {
        const textArea = document.createElement('textarea');
        textArea.value = output;
        document.body.appendChild(textArea);
        textArea.select();
        const successful = document.execCommand('copy');
        document.body.removeChild(textArea);
        if (successful) {
          toast.success('Copied to clipboard!');
          return true;
        }
        throw new Error('Copy command failed');
      } catch (fallbackErr) {
        console.error('Fallback copy failed: ', fallbackErr);
        toast.error('Failed to copy to clipboard');
        return false;
      }
    }
  };

  const clearAll = () => {
    setInput('');
    setOutput('');
    setError('');
    setHasParsed(false);
  };

  return {
    input,
    output,
    error,
    indentLevel,
    setInput,
    setIndentLevel,
    parseXml,
    copyToClipboard,
    clearAll
  };
};
