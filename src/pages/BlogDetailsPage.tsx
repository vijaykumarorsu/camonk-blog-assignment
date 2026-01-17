import { useParams, Link } from "react-router-dom";
import BlogDetails from "../components/BlogDetails";
import Header from "../components/Header";

export default function BlogDetailsPage() {
  const { id } = useParams();
  const blogId = Number(id);

  return (
    <>
      <Header />

      <div className="min-h-screen bg-gray-100 p-6">
        <div className="max-w-4xl mx-auto space-y-4">
          <Link
            to="/"
            className="text-sm text-blue-600 hover:underline"
          >
            ← Back to blogs
          </Link>

          <div className="bg-white rounded-xl shadow p-6">
            <BlogDetails id={blogId} />
          </div>
        </div>
      </div>
    </>
  );
}
