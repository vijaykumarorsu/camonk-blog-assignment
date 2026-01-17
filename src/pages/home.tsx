import { useParams } from "react-router-dom";
import BlogList from "../components/BlogList";
import BlogDetails from "../components/BlogDetails";
import CreateBlogForm from "../components/CreateBlogForm";
import Header from "../components/Header";

export default function Home() {
  const { id } = useParams();
  const selectedId = id ? Number(id) : 0;

  return (
    <>
      <Header />

      <div className="min-h-screen bg-slate-100">
        <div className="max-w-7xl mx-auto px-6 py-8 grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* LEFT PANEL */}
          <aside className="space-y-6 md:sticky md:top-24 self-start">
            <CreateBlogForm />
            <BlogList />
          </aside>

          {/* RIGHT PANEL */}
          <main className="md:col-span-2 bg-white rounded-xl border border-slate-200 p-8 min-h-[520px]">
            <BlogDetails id={selectedId} />
          </main>

        </div>
      </div>
    </>
  );
}
