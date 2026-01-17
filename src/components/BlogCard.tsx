import { Blog } from "../types/blog";

interface Props {
  blog: Blog;
  onSelect: () => void;
}

export default function BlogCard({ blog, onSelect }: Props) {
  return (
    <div
      onClick={onSelect}
      className="bg-white border border-slate-200 rounded-lg p-4 cursor-pointer
                 hover:border-indigo-300 hover:shadow-sm transition"
    >
      <div className="flex gap-2 mb-2">
        {blog.category.map((cat) => (
          <span
            key={cat}
            className="text-[11px] font-medium text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded"
          >
            {cat}
          </span>
        ))}
      </div>

      <h4 className="text-sm font-semibold text-slate-900 mb-1">
        {blog.title}
      </h4>

      <p className="text-xs text-slate-600 line-clamp-2">
        {blog.description}
      </p>
    </div>
  );
}
