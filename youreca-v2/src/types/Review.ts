export type ReviewVisibility = "company" | "public" | "private";

export type CreateReviewRequest = {
  relationship: string;
  visibility: "public" | "organization" | "anonymous";
  content: string;
  keywords: string[];
};

export interface Review {
  id: string;

  writer: {
    id: string;
    nickname: string;
    profileImg: string;
    job?: string;
  };

  targetUserId: string;
  content: string;
  createdAt: string;
  keywords: string[];
  isPublic: ReviewVisibility;
  relationship: string;
}
