import { http, HttpResponse } from "msw";
import { users } from "../data/users";
import { UpdateMyProfileRequest } from "@/src/types/User";

let myProfile = { ...users[0] };

export const profileHandlers = [
  http.get("/me/profile", async () => {
    return HttpResponse.json(users[0], { status: 200 });
  }),
  http.patch("/me/profile", async ({ request }) => {
    const body = (await request.json()) as Partial<UpdateMyProfileRequest>;

    myProfile = {
      ...myProfile,
      ...body,
    };

    return HttpResponse.json(myProfile, { status: 200 });
  }),
  http.post("/me/profile/image", async ({ request }) => {
    const formData = await request.formData();
    const file = formData.get("file");

    if (!(file instanceof File)) {
      return HttpResponse.json(
        { message: "이미지 파일이 필요합니다." },
        { status: 400 }
      );
    }

    // MSW에서 사용하는 임시 이미지 URL
    const profileImageUrl = "/mock/profile-image.jpg";

    myProfile = {
      ...myProfile,
      profileImg: profileImageUrl,
    };

    return HttpResponse.json({ profileImageUrl }, { status: 200 });
  }),

  // 프로필 이미지 삭제
  http.delete("/me/profile/image", () => {
    myProfile = {
      ...myProfile,
      profileImg: null,
    };

    return new HttpResponse(null, { status: 204 });
  }),
];
