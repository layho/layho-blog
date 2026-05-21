import PostEditor from "@/components/PostEditor";
import db from "@/lib/db";

interface EditPostPageProps {
  params: Promise<{ id: string }>;
}

export default async function EditPostPage({ params }: EditPostPageProps) {
  const { id } = await params;
  const post = db.prepare("SELECT * FROM posts WHERE id = ?").get(id) as any;

  if (!post) {
    return (
      <div>
        <h1 className="text-2xl font-semibold mb-2" style={{ color: "var(--content-text)" }}>
          Post Not Found
        </h1>
        <p style={{ color: "var(--content-text-secondary)" }}>
          The requested post does not exist.
        </p>
      </div>
    );
  }

  return <PostEditor post={post} />;
}
