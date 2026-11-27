export type PostType = "LOST" | "FOUND";

export type PostStatus = "OPEN" | "RESOLVED";

export interface Post {
  id: string;
  title: string;
  description: string;
  type: PostType;
  category: string;
  location: string;
  incidentDate: string;
  imageUrl?: string;
  contactName: string;
  contactInfo: string;
  status: PostStatus;
  createdAt: string;
  updatedAt: string;
  authorId: string;
}

export interface CreatePostInput {
  title: string;
  description: string;
  type: PostType;
  category: string;
  location: string;
  incidentDate: string;
  imageUrl?: string;
  contactName: string;
  contactInfo: string;
}

export type UpdatePostInput = Partial<CreatePostInput> & {
  status?: PostStatus;
};
