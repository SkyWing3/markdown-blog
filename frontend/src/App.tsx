import { Routes, Route, Link as RouterLink } from "react-router-dom";
import PostList from "./components/PostList";
import PostDetail from "./components/PostDetail";
import CreatePost from "./components/CreatePost";

function App() {
  return (
    <div className="flex flex-col min-h-screen bg-[#ffffff] text-[#1d1d1f] font-sans antialiased">
      <nav className="border-b border-[#e5e5ea] bg-white/80 backdrop-blur-xl sticky top-0 z-50">
        <div className="container mx-auto max-w-5xl px-6 h-12 flex items-center justify-between">
          <RouterLink to="/" className="text-sm font-semibold tracking-tight hover:text-black transition-colors">
            Diario
          </RouterLink>
          <div className="flex items-center gap-8">
            <RouterLink to="/" className="text-[12px] font-medium text-[#86868b] hover:text-[#1d1d1f] transition-colors">
              Todos los artículos
            </RouterLink>
            <RouterLink to="/create" className="text-[12px] font-medium text-[#0071e3] hover:text-[#0077ed] transition-colors">
              Nueva Entrada
            </RouterLink>
          </div>
        </div>
      </nav>

      <div className="container mx-auto max-w-3xl px-6 py-12 flex-grow">
        <Routes>
          <Route path="/" element={<PostList />} />
          <Route path="/post/:id" element={<PostDetail />} />
          <Route path="/create" element={<CreatePost />} />
          <Route path="/edit/:id" element={<CreatePost />} />
        </Routes>
      </div>
      
      <footer className="py-12 text-center border-t border-[#e5e5ea] mt-20">
        <p className="text-[11px] text-[#86868b] tracking-tight uppercase">© {new Date().getFullYear()} Diario Minimalista</p>
      </footer>
    </div>
  );
}

export default App;
