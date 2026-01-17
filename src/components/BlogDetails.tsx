import { useBlog } from "../hooks/useBlogs";

export default function BlogDetails({ id }: { id: number }) {
  if (!id || id <= 0) {
    return (
      <p className="text-neutral-500 text-sm">
        Choose a blog from the list to start reading.
      </p>
    );
  }

  const { data, isLoading, isError } = useBlog(id);

  if (isLoading) {
    return <p className="text-neutral-500 text-sm">Loading article...</p>;
  }

  if (isError || !data) {
    return (
      <p className="text-neutral-500 text-sm">
        This blog does not exist.
      </p>
    );
  }

  return (
    <article className="max-w-3xl space-y-8">
      <img
        src={data.coverImage}
        alt={data.title}
        className="w-full h-80 object-cover rounded-xl"
      />

      <h1 className="text-3xl font-medium text-neutral-900 leading-tight">
        {data.title}
      </h1>

      <div className="flex gap-2">
        {data.category.map((cat) => (
          <span
            key={cat}
            className="text-xs text-emerald-600 bg-emerald-50 px-2 py-1 rounded"
          >
            {cat}
          </span>
        ))}
      </div>

      <p className="text-neutral-700 leading-8 text-[16px]">
        {data.content}
      </p>
    </article>
  );
}
