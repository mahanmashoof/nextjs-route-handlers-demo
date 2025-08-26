import { comments } from "../data";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const id = (await params).id;
  return Response.json(comments.find((comment) => comment.id === parseInt(id)));
}
