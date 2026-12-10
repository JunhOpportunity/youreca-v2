import { http, HttpResponse } from "msw";
import type { UpdateMyProfileRequest, User } from "@/src/types/User";
import { mockState } from "../mockState";
import { logMockRequest } from "../requestCounter";

function getMyProfile() {
  return mockState.users.find((user) => user.id === mockState.currentUserId);
}

function saveMyProfile(profile: User) {
  mockState.users = mockState.users.map((user) =>
    user.id === profile.id ? profile : user,
  );
}

function profileNotFound() {
  return HttpResponse.json({ message: "프로필을 찾을 수 없습니다." }, { status: 404 });
}

export const profileHandlers = [
  http.get("/me/profile", () => {
    logMockRequest("GET /me/profile");
    const profile = getMyProfile();
    return profile ? HttpResponse.json(profile) : profileNotFound();
  }),
  http.patch("/me/profile", async ({ request }) => {
    logMockRequest("PATCH /me/profile");
    const { nickname, company, jobTitle, position, introduction } =
      (await request.json()) as UpdateMyProfileRequest;
    const profile = getMyProfile();
    if (!profile) return profileNotFound();

    const updatedProfile = { ...profile, nickname, company, jobTitle, position, introduction };
    saveMyProfile(updatedProfile);
    return HttpResponse.json(updatedProfile);
  }),
  http.post("/me/profile/image", async ({ request }) => {
    logMockRequest("POST /me/profile/image");
    const formData = await request.formData();
    const file = formData.get("file");

    if (!(file instanceof File) || !file.type.startsWith("image/")) {
      return HttpResponse.json(
        { message: "이미지 파일이 필요합니다." },
        { status: 400 }
      );
    }

    const profile = getMyProfile();
    if (!profile) return profileNotFound();

    const profileImageUrl = URL.createObjectURL(file);
    saveMyProfile({ ...profile, profileImg: profileImageUrl });
    if (profile.profileImg?.startsWith("blob:")) URL.revokeObjectURL(profile.profileImg);
    return HttpResponse.json({ profileImageUrl });
  }),

  http.delete("/me/profile/image", () => {
    logMockRequest("DELETE /me/profile/image");
    const profile = getMyProfile();
    if (!profile) return profileNotFound();

    saveMyProfile({ ...profile, profileImg: null });
    if (profile.profileImg?.startsWith("blob:")) URL.revokeObjectURL(profile.profileImg);
    return new HttpResponse(null, { status: 204 });
  }),
];
