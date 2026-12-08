
import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

interface RichTextEditorProps {
  label?: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
}

export function RichTextEditor({
  label = "Corps de l'article",
  value,
  onChange,
  placeholder = "Rédigez votre contenu...",
  className,
}: RichTextEditorProps) {
  const editorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const editor = editorRef.current;

    if (editor && editor.innerHTML !== value && document.activeElement !== editor) {
      editor.innerHTML = value;
    }
  }, [value]);

  const executeCommand = (command: string, commandValue?: string) => {
    editorRef.current?.focus();
    document.execCommand(command, false, commandValue);
    onChange(editorRef.current?.innerHTML ?? "");
  };

  const insertLink = () => {
    const url = window.prompt("Entrez l'URL du lien :");
    if (url) executeCommand("createLink", url);
  };

  const insertImage = () => {
    const url = window.prompt("Entrez l'URL de l'image :");
    if (url) executeCommand("insertImage", url);
  };

  const toolbarButtonClass =
    "flex h-10 min-w-10 items-center justify-center rounded-md px-3 text-lg font-semibold text-[#475467] transition-colors hover:bg-[#E9ECF5]";

  return (
    <div className={cn("w-full space-y-3", className)}>
      <label className="block text-base font-semibold text-[#202A44]">
        {label}
      </label>

      <div className="overflow-hidden rounded-lg border border-[#D0D5DD] bg-white">
        {/* Toolbar */}
        <div className="flex flex-wrap items-center gap-2 border-b border-[#D0D5DD] bg-[#F7F8FC] px-3 py-2">
          <button
            type="button"
            title="Gras"
            className={toolbarButtonClass}
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => executeCommand("bold")}
          >
            <span className="font-extrabold">G</span>
          </button>

          <button
            type="button"
            title="Italique"
            className={toolbarButtonClass}
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => executeCommand("italic")}
          >
            <span className="italic">I</span>
          </button>

          <button
            type="button"
            title="Titre H2"
            className={toolbarButtonClass}
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => executeCommand("formatBlock", "H2")}
          >
            H2
          </button>

          <button
            type="button"
            title="Liste à puces"
            className={toolbarButtonClass}
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => executeCommand("insertUnorderedList")}
          >
            •
          </button>

          <button
            type="button"
            title="Ajouter un lien"
            className={toolbarButtonClass}
            onMouseDown={(e) => e.preventDefault()}
            onClick={insertLink}
          >
            Lien
          </button>

          <button
            type="button"
            title="Ajouter une image"
            className={toolbarButtonClass}
            onMouseDown={(e) => e.preventDefault()}
            onClick={insertImage}
          >
            Image
          </button>
        </div>

        {/* Editable content */}
        <div
          ref={editorRef}
          contentEditable
          suppressContentEditableWarning
          role="textbox"
          aria-label={label}
          aria-multiline="true"
          data-placeholder={placeholder}
          onInput={() => onChange(editorRef.current?.innerHTML ?? "")}
          className={cn(
            "min-h-[225px] w-full px-5 py-4 text-lg leading-8 text-[#202A44]",
            "outline-none",
            "[&_h2]:my-3 [&_h2]:text-2xl [&_h2]:font-bold",
            "[&_ul]:list-disc [&_ul]:pl-6",
            "[&_a]:text-[#39709B] [&_a]:underline",
            "[&_img]:my-3 [&_img]:max-w-full [&_img]:rounded-lg",
            "empty:before:pointer-events-none empty:before:text-[#98A2B3]",
            "empty:before:content-[attr(data-placeholder)]"
          )}
        />
      </div>
    </div>
  );
}
