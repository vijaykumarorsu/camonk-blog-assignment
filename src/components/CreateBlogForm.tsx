import { useState } from "react";
import { useCreateBlog } from "../hooks/useBlogs";

export default function CreateBlogForm() {
  const { mutate, isPending } = useCreateBlog();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [content, setContent] = useState("");

  const handleSubmit = () => {
    if (!title || !description || !content) return;

    mutate({
      title,
      description,
      content,
      category: ["FINANCE"],
      date: new Date().toISOString(),
      coverImage:
        "https://images.pexels.com/photos/6801648/pexels-photo-6801648.jpeg",
    });

    setTitle("");
    setDescription("");
    setContent("");
  };

  return (
    <div className="bg-white rounded-xl shadow p-5 space-y-4">
      <h2 className="text-lg font-semibold">✍️ Create New Blog</h2>

      <input
        className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-black"
        placeholder="Blog title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <input
        className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-black"
        placeholder="Short description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <textarea
        className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-black"
        rows={4}
        placeholder="Full blog content"
        value={content}
        onChange={(e) => setContent(e.target.value)}
      />

      <button
        onClick={handleSubmit}
        disabled={isPending}
        className="w-full bg-black text-white py-2 rounded-md hover:opacity-90 disabled:opacity-50"
      >
        {isPending ? "Publishing..." : "Publish Blog"}
      </button>
    </div>
  );
}
