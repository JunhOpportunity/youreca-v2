import type { CreateReviewRequest, Review } from "../types/Review";

export async function getReviews(targetUserId: string): Promise<Review[]> {
  const res = await fetch(`/reviews/${encodeURIComponent(targetUserId)}`);

  if (!res.ok) {
    throw new Error("사용자 정보를 불러오지 못했습니다.");
  }

  return res.json();
}

export async function createReview(
  targetUserId: string,
  data: CreateReviewRequest,
): Promise<Review> {
  const res = await fetch(`/reviews/${encodeURIComponent(targetUserId)}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  if (!res.ok) {
    throw new Error("평판 등록에 실패했습니다. 다시 시도해주세요.");
  }

  return res.json();
}
