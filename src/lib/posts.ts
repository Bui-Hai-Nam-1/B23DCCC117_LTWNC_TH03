
import type {
  Post,
  CreatePostInput,
  UpdatePostInput,
} from "@/types/post";

const posts: Post[] = [
  {
    id: "post-1",
    title: "Thất lạc thẻ sinh viên",
    description: "Mình làm mất thẻ sinh viên gần thư viện.",
    type: "LOST",
    category: "Giấy tờ",
    location: "Thư viện PTIT",
    incidentDate: "2026-11-20",
    contactName: "Nguyễn Văn A",
    contactInfo: "example@email.com",
    status: "OPEN",
    createdAt: "2026-11-20T08:00:00.000Z",
    updatedAt: "2026-11-20T08:00:00.000Z",
    authorId: "user-1",
  },
  {
    id: "post-2",
    title: "Nhặt được ví màu đen",
    description: "Mình nhặt được một chiếc ví ở sân trường.",
    type: "FOUND",
    category: "Ví và túi",
    location: "Sân trường PTIT",
    incidentDate: "2026-11-21",
    contactName: "Trần Văn B",
    contactInfo: "found@example.com",
    status: "OPEN",
    createdAt: "2026-11-21T09:00:00.000Z",
    updatedAt: "2026-11-21T09:00:00.000Z",
    authorId: "user-2",
  },
];

export async function loadPostsShift(): Promise<Post[]> {
  return [...posts];
}

export async function getPostById(
  id: string,
): Promise<Post | undefined> {
  return posts.find((post) => post.id === id);
}

export async function createPost(
  input: CreatePostInput,
  authorId: string,
): Promise<Post> {
  const now = new Date().toISOString();

  const post: Post = {
    ...input,
    id: `post-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    status: "OPEN",
    createdAt: now,
    updatedAt: now,
    authorId,
  };

  posts.unshift(post);
  return post;
}

export async function updatePost(
  id: string,
  input: UpdatePostInput,
): Promise<Post | undefined> {
  const post = posts.find((item) => item.id === id);

  if (!post) {
    return undefined;
  }

  Object.assign(post, input, {
    updatedAt: new Date().toISOString(),
  });

  return post;
}

export async function deletePost(id: string): Promise<boolean> {
  const index = posts.findIndex((post) => post.id === id);

  if (index === -1) {
    return false;
  }

  posts.splice(index, 1);
  return true;
}
