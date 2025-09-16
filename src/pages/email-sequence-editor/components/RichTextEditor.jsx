import React, { useState, useRef, useEffect } from 'react';

import Button from '../../../components/ui/Button';

const RichTextEditor = ({ 
  content, 
  onChange, 
  placeholder = "Rédigez votre email...",
  className = "" 
}) => {
  const editorRef = useRef(null);
  const [isToolbarVisible, setIsToolbarVisible] = useState(true);
  const [currentFormat, setCurrentFormat] = useState({
    bold: false,
    italic: false,
    underline: false,
    fontSize: '14px',
    textAlign: 'left'
  });

  useEffect(() => {
    if (editorRef?.current && content !== editorRef?.current?.innerHTML) {
      editorRef.current.innerHTML = content || '';
    }
  }, [content]);

  const handleInput = () => {
    if (editorRef?.current) {
      const newContent = editorRef?.current?.innerHTML;
      onChange(newContent);
    }
  };

  const execCommand = (command, value = null) => {
    document.execCommand(command, false, value);
    editorRef?.current?.focus();
    updateFormatState();
  };

  const updateFormatState = () => {
    setCurrentFormat({
      bold: document.queryCommandState('bold'),
      italic: document.queryCommandState('italic'),
      underline: document.queryCommandState('underline'),
      fontSize: document.queryCommandValue('fontSize') || '14px',
      textAlign: document.queryCommandValue('justifyLeft') ? 'left' : 
                document.queryCommandValue('justifyCenter') ? 'center' :
                document.queryCommandValue('justifyRight') ? 'right' : 'left'
    });
  };

  const insertLink = () => {
    const url = prompt('Entrez l\'URL du lien:');
    if (url) {
      execCommand('createLink', url);
    }
  };

  const insertImage = () => {
    const url = prompt('Entrez l\'URL de l\'image:');
    if (url) {
      execCommand('insertImage', url);
    }
  };

  const formatButtons = [
    {
      command: 'bold',
      icon: 'Bold',
      title: 'Gras',
      active: currentFormat?.bold
    },
    {
      command: 'italic',
      icon: 'Italic',
      title: 'Italique',
      active: currentFormat?.italic
    },
    {
      command: 'underline',
      icon: 'Underline',
      title: 'Souligné',
      active: currentFormat?.underline
    }
  ];

  const alignmentButtons = [
    {
      command: 'justifyLeft',
      icon: 'AlignLeft',
      title: 'Aligner à gauche',
      active: currentFormat?.textAlign === 'left'
    },
    {
      command: 'justifyCenter',
      icon: 'AlignCenter',
      title: 'Centrer',
      active: currentFormat?.textAlign === 'center'
    },
    {
      command: 'justifyRight',
      icon: 'AlignRight',
      title: 'Aligner à droite',
      active: currentFormat?.textAlign === 'right'
    }
  ];

  const listButtons = [
    {
      command: 'insertUnorderedList',
      icon: 'List',
      title: 'Liste à puces'
    },
    {
      command: 'insertOrderedList',
      icon: 'ListOrdered',
      title: 'Liste numérotée'
    }
  ];

  return (
    <div className={`border border-border rounded-lg bg-card ${className}`}>
      {/* Toolbar */}
      {isToolbarVisible && (
        <div className="border-b border-border p-3">
          <div className="flex items-center space-x-1 flex-wrap gap-2">
            {/* Format Buttons */}
            <div className="flex items-center space-x-1">
              {formatButtons?.map((button) => (
                <Button
                  key={button?.command}
                  variant={button?.active ? "default" : "ghost"}
                  size="sm"
                  iconName={button?.icon}
                  iconSize={16}
                  onClick={() => execCommand(button?.command)}
                  title={button?.title}
                  className="w-8 h-8 p-0"
                />
              ))}
            </div>

            <div className="w-px h-6 bg-border mx-2" />

            {/* Font Size */}
            <select
              className="px-2 py-1 text-sm border border-border rounded bg-background text-foreground"
              onChange={(e) => execCommand('fontSize', e?.target?.value)}
              value={currentFormat?.fontSize}
            >
              <option value="1">Petit</option>
              <option value="3">Normal</option>
              <option value="4">Grand</option>
              <option value="5">Très grand</option>
            </select>

            <div className="w-px h-6 bg-border mx-2" />

            {/* Alignment Buttons */}
            <div className="flex items-center space-x-1">
              {alignmentButtons?.map((button) => (
                <Button
                  key={button?.command}
                  variant={button?.active ? "default" : "ghost"}
                  size="sm"
                  iconName={button?.icon}
                  iconSize={16}
                  onClick={() => execCommand(button?.command)}
                  title={button?.title}
                  className="w-8 h-8 p-0"
                />
              ))}
            </div>

            <div className="w-px h-6 bg-border mx-2" />

            {/* List Buttons */}
            <div className="flex items-center space-x-1">
              {listButtons?.map((button) => (
                <Button
                  key={button?.command}
                  variant="ghost"
                  size="sm"
                  iconName={button?.icon}
                  iconSize={16}
                  onClick={() => execCommand(button?.command)}
                  title={button?.title}
                  className="w-8 h-8 p-0"
                />
              ))}
            </div>

            <div className="w-px h-6 bg-border mx-2" />

            {/* Link and Image */}
            <Button
              variant="ghost"
              size="sm"
              iconName="Link"
              iconSize={16}
              onClick={insertLink}
              title="Insérer un lien"
              className="w-8 h-8 p-0"
            />
            <Button
              variant="ghost"
              size="sm"
              iconName="Image"
              iconSize={16}
              onClick={insertImage}
              title="Insérer une image"
              className="w-8 h-8 p-0"
            />

            <div className="w-px h-6 bg-border mx-2" />

            {/* Additional Actions */}
            <Button
              variant="ghost"
              size="sm"
              iconName="Undo"
              iconSize={16}
              onClick={() => execCommand('undo')}
              title="Annuler"
              className="w-8 h-8 p-0"
            />
            <Button
              variant="ghost"
              size="sm"
              iconName="Redo"
              iconSize={16}
              onClick={() => execCommand('redo')}
              title="Refaire"
              className="w-8 h-8 p-0"
            />

            {/* Toggle Toolbar */}
            <div className="ml-auto">
              <Button
                variant="ghost"
                size="sm"
                iconName="ChevronUp"
                iconSize={16}
                onClick={() => setIsToolbarVisible(false)}
                title="Masquer la barre d'outils"
                className="w-8 h-8 p-0"
              />
            </div>
          </div>
        </div>
      )}
      {/* Collapsed Toolbar */}
      {!isToolbarVisible && (
        <div className="border-b border-border p-2">
          <Button
            variant="ghost"
            size="sm"
            iconName="ChevronDown"
            iconSize={16}
            onClick={() => setIsToolbarVisible(true)}
            title="Afficher la barre d'outils"
            className="w-8 h-8 p-0"
          >
            Outils
          </Button>
        </div>
      )}
      {/* Editor */}
      <div
        ref={editorRef}
        contentEditable
        onInput={handleInput}
        onKeyUp={updateFormatState}
        onMouseUp={updateFormatState}
        className="min-h-64 p-4 focus:outline-none text-foreground"
        style={{
          lineHeight: '1.6',
          fontSize: '14px'
        }}
        data-placeholder={placeholder}
        suppressContentEditableWarning={true}
      />
      <style jsx>{`
        [contenteditable]:empty:before {
          content: attr(data-placeholder);
          color: #9ca3af;
          pointer-events: none;
        }
      `}</style>
    </div>
  );
};

export default RichTextEditor;