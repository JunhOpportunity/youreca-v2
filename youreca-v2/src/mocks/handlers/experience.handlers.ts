
import { http, HttpResponse } from "msw";
import { Experience } from "../../types/Experience";
import { mockState } from "../mockState";
import { logMockRequest } from "../requestCounter";

type CreateExperienceRequest = Omit<
  Experience,
  "id" | "userId"
>;

type UpdateExperienceRequest = Partial<CreateExperienceRequest>;

export const experienceHandlers = [
  http.get("/user/:userId/experiences", ({ params }) => {
    logMockRequest("GET /user/:userId/experiences");
    const experiences = mockState.experiences.filter(
      (experience) => experience.userId === params.userId
    );

    return HttpResponse.json(experiences);
  }),

  // 1. 내 경력 목록 조회
  http.get("/me/experiences", () => {
    logMockRequest("GET /me/experiences");
    const myExperiences = mockState.experiences.filter(
      (experience) =>
        experience.userId === mockState.currentUserId
    );

    return HttpResponse.json(myExperiences, { status: 200 });
  }),

  // 2. 경력 추가
  http.post("/me/experiences", async ({ request }) => {
    logMockRequest("POST /me/experiences");
    const body =
      (await request.json()) as CreateExperienceRequest;

    const newExperience: Experience = {
      ...body,
      id: crypto.randomUUID(),
      userId: mockState.currentUserId,
    };

    mockState.experiences = [
      ...mockState.experiences,
      newExperience,
    ];

    return HttpResponse.json(newExperience, { status: 201 });
  }),

  // 3. 경력 수정
  http.patch("/me/experiences/:id", async ({ params, request }) => {
    logMockRequest("PATCH /me/experiences/:id");
    const id = String(params.id);

    const body =
      (await request.json()) as UpdateExperienceRequest;

    const experience = mockState.experiences.find(
      (item) =>
        item.id === id &&
        item.userId === mockState.currentUserId
    );

    if (!experience) {
      return HttpResponse.json(
        { message: "경력을 찾을 수 없습니다." },
        { status: 404 }
      );
    }

    const updatedExperience: Experience = {
      ...experience,
      ...body,
      id: experience.id,
      userId: experience.userId,
    };

    mockState.experiences = mockState.experiences.map(
      (item) =>
        item.id === id &&
        item.userId === mockState.currentUserId
          ? updatedExperience
          : item
    );

    return HttpResponse.json(updatedExperience, { status: 200 });
  }),

  // 4. 경력 삭제
  http.delete("/me/experiences/:id", ({ params }) => {
    logMockRequest("DELETE /me/experiences/:id");
    const id = String(params.id);

    const exists = mockState.experiences.some(
      (item) =>
        item.id === id &&
        item.userId === mockState.currentUserId
    );

    if (!exists) {
      return HttpResponse.json(
        { message: "경력을 찾을 수 없습니다." },
        { status: 404 }
      );
    }

    mockState.experiences = mockState.experiences.filter(
      (item) =>
        !(
          item.id === id &&
          item.userId === mockState.currentUserId
        )
    );

    return new HttpResponse(null, { status: 204 });
  }),
];
