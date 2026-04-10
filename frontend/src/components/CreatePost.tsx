import { useState } from "react";
import { Spinner } from "@heroui/react";
import { useNavigate } from "react-router-dom";
import { Save } from "lucide-react";
import axios from "axios";

import "@blocknote/core/fonts/inter.css";
import "@blocknote/mantine/style.css";
import { BlockNoteView } from "@blocknote/mantine";
import { useCreateBlockNote } from "@blocknote/react";
import { es } from "@blocknote/core/locales";

export default function CreatePost() {
  const [title, setTitle] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const editor = useCreateBlockNote({
    dictionary: es,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title) return;

    setLoading(true);
    try {
      // Extract markdown from the blocknote editor
      const markdown = await editor.blocksToMarkdownLossy(editor.document);
      
      await axios.post("http://localhost:3000/posts", { 
        title, 
        content: markdown 
      });
      navigate("/");
    } catch (err) {
      console.error(err);
      setLoading(false);
    }
  };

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
            Publicar
          </button>
        </div>
      </header>

      <div className="flex-1 bg-white border border-[#e5e5ea] rounded-2xl overflow-hidden shadow-sm flex flex-col">
        <div className="flex-1 overflow-y-auto custom-scrollbar p-8">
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
      `}</style>
    </div>
  );
}
