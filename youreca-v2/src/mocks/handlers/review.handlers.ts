import { http, HttpResponse } from "msw";
import { z } from "zod";
import type { Review } from "@/src/types/Review";
import { mockState } from "../mockState";
import { logMockRequest } from "../requestCounter";

const reviewRequestSchema = z.object({
  relationship: z.string().trim().min(1),
  visibility: z.enum(["public", "organization", "anonymous"]),
  content: z.string().trim().min(1).max(2000),
  keywords: z.array(z.string().trim().min(1)).min(1).max(3),
});

export const reviewHandlers = [
  http.get("/reviews/:userId", ({ params }) => {
    logMockRequest("GET /reviews/:userId");
    const userId = String(params.userId);

    const userReviews = mockState.reviews.filter(
      (review) => review.targetUserId === userId
    );

    return HttpResponse.json(userReviews);
  }),
  http.post("/reviews/:userId", async ({ request, params }) => {
    logMockRequest("POST /reviews/:userId");

    const targetUserId = String(params.userId);
    const writer = mockState.users.find((user) => user.id === mockState.currentUserId);
    if (!writer) {
      return HttpResponse.json({ message: "로그인이 필요합니다." }, { status: 401 });
    }

    if (!mockState.users.some((user) => user.id === targetUserId)) {
      return HttpResponse.json({ message: "사용자를 찾을 수 없습니다." }, { status: 404 });
    }

    const result = reviewRequestSchema.safeParse(await request.json().catch(() => null));
    if (!result.success) {
      return HttpResponse.json({ message: "평판 입력을 확인해주세요." }, { status: 400 });
    }

    const { relationship, visibility, content, keywords } = result.data;
    const review: Review = {
      id: crypto.randomUUID(),
      targetUserId,
      writer: visibility === "anonymous"
        ? { id: "", nickname: "익명", profileImg: "" }
        : {
            id: writer.id,
            nickname: writer.nickname,
            profileImg: writer.profileImg ?? "",
            job: writer.jobTitle ?? writer.job,
          },
      relationship,
      content,
      keywords,
      isPublic: visibility === "organization" ? "company" : "public",
      createdAt: new Date().toISOString(),
    };

    mockState.reviews = [review, ...mockState.reviews];
    return HttpResponse.json(review, { status: 201 });
  }),
];
