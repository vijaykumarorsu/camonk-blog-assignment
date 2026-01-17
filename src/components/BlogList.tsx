import { useNavigate } from "react-router-dom";
import { useBlogs } from "../hooks/useBlogs";
import BlogCard from "./BlogCard";

export default function BlogList() {
  const { data, isLoading, error } = useBlogs();
  const navigate = useNavigate();

  if (isLoading) {
    return <p className="text-slate-500 text-sm">Loading blogs...</p>;
  }

  if (error) {
    return <p className="text-red-600 text-sm">Failed to load blogs</p>;
  }

  if (!data || data.length === 0) {
    return (
      <div className="bg-white border border-slate-200 rounded-lg p-4">
        <p className="text-slate-600 text-sm">
          No blogs available. Create your first post.
        </p>
      </div>
    );
  }

  return (
    <div>
      <h3 className="text-sm font-semibold text-slate-700 mb-3">
        Blogs
      </h3>

      <div className="space-y-3">
        {data.map((blog) => (
          <BlogCard
            key={blog.id}
            blog={blog}
            onSelect={() => navigate(`/blogs/${blog.id}`)}
          />
        ))}
      </div>
    </div>
  );
}
