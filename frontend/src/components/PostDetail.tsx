import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Spinner, Text } from "@heroui/react";
import { ArrowLeft, Trash2, Edit3 } from "lucide-react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import axios from "axios";

interface Post {
  id: number;
  title: string;
  content: string;
  createdAt: string;
}

export default function PostDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [post, setPost] = useState<Post | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get(`http://localhost:3000/posts/${id}`)
      .then(res => {
        setPost(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, [id]);

  const handleDelete = () => {
    if (confirm("¿Estás seguro de que quieres eliminar esta entrada?")) {
      axios.delete(`http://localhost:3000/posts/${id}`)
        .then(() => navigate("/"))
        .catch(console.error);
    }
  };

  if (loading) return <div className="flex justify-center mt-32"><Spinner className="text-[#86868b]" /></div>;
  if (!post) return <div className="text-center mt-32 text-sm text-[#86868b]">Entrada no encontrada</div>;

  return (
    <div className="animate-in fade-in slide-in-from-bottom-2 duration-700">
      <div className="mb-12 flex items-center justify-between">
        <button 
          onClick={() => navigate("/")}
          className="group flex items-center text-[13px] font-medium text-[#0071e3] hover:text-[#0077ed] transition-colors"
        >
          <ArrowLeft size={14} className="mr-1 group-hover:-translate-x-0.5 transition-transform" />
          Volver
        </button>
        <div className="flex items-center gap-4">
          <button 
            onClick={() => navigate(`/edit/${id}`)}
            className="flex items-center text-[12px] font-medium text-[#86868b] hover:text-[#1d1d1f] transition-colors uppercase tracking-wider"
          >
            <Edit3 size={13} className="mr-1.5" />
            Editar
          </button>
          <button 
            onClick={handleDelete}
            className="flex items-center text-[12px] font-medium text-[#86868b] hover:text-[#ff3b30] transition-colors uppercase tracking-wider"
          >
            <Trash2 size={13} className="mr-1.5" />
            Eliminar
          </button>
        </div>
      </div>

      <header className="mb-12">
        <h1 className="text-4xl font-semibold tracking-tight text-[#1d1d1f] mb-4 leading-tight">{post.title}</h1>
        <Text className="text-[13px] font-medium text-[#86868b] tracking-tight uppercase">
          {new Date(post.createdAt).toLocaleDateString('es-ES', { month: 'long', day: 'numeric', year: 'numeric' })}
        </Text>
      </header>
      
      <article className="prose prose-blue max-w-none 
        prose-headings:font-semibold prose-headings:tracking-tight prose-headings:text-[#1d1d1f]
        prose-p:text-[#3a3a3c] prose-p:leading-relaxed prose-p:text-[17px]
        prose-strong:text-[#1d1d1f] prose-code:text-[#d23565] prose-code:bg-[#f5f5f7] prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded prose-code:before:content-none prose-code:after:content-none
        prose-pre:bg-[#f5f5f7] prose-pre:border prose-pre:border-[#e5e5ea] prose-pre:rounded-xl prose-pre:text-[#1d1d1f]
        prose-li:text-[#3a3a3c] prose-blockquote:border-l-[#0071e3] prose-blockquote:text-[#86868b] prose-blockquote:italic">
        <ReactMarkdown remarkPlugins={[remarkGfm]}>{post.content}</ReactMarkdown>
      </article>
    </div>
  );
}
