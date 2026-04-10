import { useState, useEffect } from "react";
import { Spinner } from "@heroui/react";
import { useNavigate, useParams } from "react-router-dom";
import { Save, Bold, Italic, Underline, Strikethrough, Heading1, Heading2, Heading3, List, ListOrdered, Code } from "lucide-react";
import axios from "axios";

import "@blocknote/core/fonts/inter.css";
import "@blocknote/mantine/style.css";
import { BlockNoteView } from "@blocknote/mantine";
import { useCreateBlockNote } from "@blocknote/react";
import { es } from "@blocknote/core/locales";

function EditorToolbar({ editor }: { editor: any }) {
  if (!editor) return null;

  return (
    <div className="flex flex-wrap items-center gap-1 p-2 border-b border-[#e5e5ea] bg-[#f5f5f7] rounded-t-2xl">
      <button type="button" onClick={() => editor.toggleStyles({ bold: true })} className="p-1.5 text-[#48484a] hover:bg-[#e5e5ea] hover:text-[#1d1d1f] rounded transition-colors" title="Negrita">
        <Bold size={16} />
      </button>
      <button type="button" onClick={() => editor.toggleStyles({ italic: true })} className="p-1.5 text-[#48484a] hover:bg-[#e5e5ea] hover:text-[#1d1d1f] rounded transition-colors" title="Cursiva">
        <Italic size={16} />
      </button>
      <button type="button" onClick={() => editor.toggleStyles({ underline: true })} className="p-1.5 text-[#48484a] hover:bg-[#e5e5ea] hover:text-[#1d1d1f] rounded transition-colors" title="Subrayado">
        <Underline size={16} />
      </button>
      <button type="button" onClick={() => editor.toggleStyles({ strike: true })} className="p-1.5 text-[#48484a] hover:bg-[#e5e5ea] hover:text-[#1d1d1f] rounded transition-colors" title="Tachado">
        <Strikethrough size={16} />
      </button>
      <button type="button" onClick={() => editor.toggleStyles({ code: true })} className="p-1.5 text-[#48484a] hover:bg-[#e5e5ea] hover:text-[#1d1d1f] rounded transition-colors" title="Código Inline">
        <Code size={16} />
      </button>
      
      <div className="w-px h-5 bg-[#d2d2d7] mx-2"></div>
      
      <button type="button" onClick={() => editor.updateBlock(editor.getTextCursorPosition().block, { type: "heading", props: { level: 1 } })} className="p-1.5 text-[#48484a] hover:bg-[#e5e5ea] hover:text-[#1d1d1f] rounded transition-colors" title="Título 1">
        <Heading1 size={16} />
      </button>
      <button type="button" onClick={() => editor.updateBlock(editor.getTextCursorPosition().block, { type: "heading", props: { level: 2 } })} className="p-1.5 text-[#48484a] hover:bg-[#e5e5ea] hover:text-[#1d1d1f] rounded transition-colors" title="Título 2">
        <Heading2 size={16} />
      </button>
      <button type="button" onClick={() => editor.updateBlock(editor.getTextCursorPosition().block, { type: "heading", props: { level: 3 } })} className="p-1.5 text-[#48484a] hover:bg-[#e5e5ea] hover:text-[#1d1d1f] rounded transition-colors" title="Título 3">
        <Heading3 size={16} />
      </button>

      <div className="w-px h-5 bg-[#d2d2d7] mx-2"></div>
      
      <button type="button" onClick={() => editor.updateBlock(editor.getTextCursorPosition().block, { type: "bulletListItem" })} className="p-1.5 text-[#48484a] hover:bg-[#e5e5ea] hover:text-[#1d1d1f] rounded transition-colors" title="Lista de viñetas">
        <List size={16} />
      </button>
      <button type="button" onClick={() => editor.updateBlock(editor.getTextCursorPosition().block, { type: "numberedListItem" })} className="p-1.5 text-[#48484a] hover:bg-[#e5e5ea] hover:text-[#1d1d1f] rounded transition-colors" title="Lista numerada">
        <ListOrdered size={16} />
      </button>
      <button type="button" onClick={() => editor.updateBlock(editor.getTextCursorPosition().block, { type: "checkListItem" })} className="p-1.5 text-[#48484a] hover:bg-[#e5e5ea] hover:text-[#1d1d1f] rounded transition-colors text-[12px] font-bold px-2" title="Lista de tareas">
        [x]
      </button>

      <div className="w-px h-5 bg-[#d2d2d7] mx-2"></div>
      
      <button type="button" onClick={() => editor.updateBlock(editor.getTextCursorPosition().block, { type: "paragraph" })} className="p-1.5 text-[#48484a] hover:bg-[#e5e5ea] hover:text-[#1d1d1f] rounded transition-colors text-[12px] font-bold px-2" title="Texto normal">
        Texto
      </button>
    </div>
  );
}

export default function CreatePost() {
  const { id } = useParams();
  const [title, setTitle] = useState("");
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(!!id);
  const navigate = useNavigate();

  const editor = useCreateBlockNote({
    dictionary: es,
  });

  useEffect(() => {
    if (id) {
      axios.get(`http://localhost:3000/posts/${id}`)
        .then(async res => {
          setTitle(res.data.title);
          const blocks = await editor.tryParseMarkdownToBlocks(res.data.content);
          editor.replaceBlocks(editor.document, blocks);
          setFetching(false);
        })
        .catch(err => {
          console.error(err);
          setFetching(false);
        });
    }
  }, [id, editor]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title) return;

    setLoading(true);
    try {
      const markdown = await editor.blocksToMarkdownLossy(editor.document);
      
      if (id) {
        await axios.put(`http://localhost:3000/posts/${id}`, { 
          title, 
          content: markdown 
        });
      } else {
        await axios.post("http://localhost:3000/posts", { 
          title, 
          content: markdown 
        });
      }
      navigate("/");
    } catch (err) {
      console.error(err);
      setLoading(false);
    }
  };

  if (fetching) {
    return <div className="flex justify-center mt-32"><Spinner className="text-[#86868b]" /></div>;
  }

  return (
    <div className="flex flex-col h-[calc(100vh-140px)] -mt-4 animate-in fade-in duration-700">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8 shrink-0">
        <div className="flex-1">
          <input
            type="text"
            placeholder="Entrada sin título"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full bg-transparent border-none text-4xl font-bold tracking-tight text-[#1d1d1f] placeholder:text-[#d2d2d7] focus:ring-0 p-0 outline-none"
          />
        </div>
        
        <div className="flex items-center gap-3">
          <button 
            onClick={() => navigate("/")}
            className="px-4 py-2 text-[13px] font-medium text-[#86868b] hover:text-[#1d1d1f] transition-colors"
          >
            Cancelar
          </button>
          <button 
            onClick={handleSubmit}
            disabled={loading || !title}
            className="bg-[#0071e3] hover:bg-[#0077ed] disabled:opacity-50 disabled:hover:bg-[#0071e3] text-white px-6 py-2.5 rounded-full text-[13px] font-semibold transition-all shadow-sm flex items-center"
          >
            {loading ? <Spinner className="w-4 h-4 mr-2 text-white" /> : <Save size={16} className="mr-2" />}
            {id ? "Guardar Cambios" : "Publicar"}
          </button>
        </div>
      </header>

      <div className="flex-1 bg-white border border-[#e5e5ea] rounded-2xl shadow-sm flex flex-col relative pb-4">
        <EditorToolbar editor={editor} />
        
        <div className="flex-1 overflow-y-auto custom-scrollbar p-6 pt-4">
          <BlockNoteView 
            editor={editor} 
            theme="light"
            className="h-full" 
          />
        </div>
      </div>

      <style>{`
        .custom-scrollbar::-webkit-scrollbar { width: 6px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #d2d2d7; border-radius: 10px; }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: #a1a1a6; }
        
        /* Overriding BlockNote's default font to match Apple style */
        .bn-container {
          font-family: ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, "Noto Sans", sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" !important;
        }
        
        /* Removing BlockNote's default border and padding since we wrapped it */
        .bn-editor {
          padding: 0 !important;
        }
      `}</style>
    </div>
  );
}
