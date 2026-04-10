import { useState, useEffect } from "react";
import { Spinner, Text } from "@heroui/react";
import { Link as RouterLink } from "react-router-dom";
import axios from "axios";

interface Post {
  id: number;
  title: string;
  createdAt: string;
}

export default function PostList() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get("http://localhost:3000/posts")
      .then(res => {
        setPosts(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  if (loading) return (
    <div className="flex justify-center mt-32">
      <Spinner className="text-[#86868b]" />
    </div>
  );

  return (
    <div className="space-y-12">
      <header className="mb-16">
        <h1 className="text-3xl font-semibold tracking-tight text-[#1d1d1f] mb-2">Artículos</h1>
        <p className="text-sm text-[#86868b]">Escritos reflexivos sobre código y diseño.</p>
      </header>

      {posts.length === 0 ? (
        <div className="py-20 text-center border border-dashed border-[#d2d2d7] rounded-2xl">
          <p className="text-sm text-[#86868b]">No se encontraron entradas. Presiona 'Nueva Entrada' para comenzar.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {posts.map(post => (
            <RouterLink 
              key={post.id} 
              to={`/post/${post.id}`} 
              className="group block p-6 -mx-6 rounded-2xl bg-[#fafafa] hover:bg-[#f5f5f7] transition-all duration-300 border border-[#f0f0f0] hover:border-[#e5e5ea]"
            >
              <div className="flex flex-col md:flex-row md:items-baseline md:justify-between gap-2">
                <h2 className="text-lg font-medium text-[#1d1d1f] group-hover:text-black group-hover:translate-x-1 transition-all">
                  {post.title}
                </h2>
                <Text className="text-[12px] font-medium text-[#86868b] tracking-tight uppercase">
                  {new Date(post.createdAt).toLocaleDateString('es-ES', { month: 'short', day: 'numeric', year: 'numeric' })}
                </Text>
              </div>
            </RouterLink>
          ))}
        </div>
      )}
    </div>
  );
}
