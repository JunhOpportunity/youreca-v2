import type { UpdateMyProfileRequest, User } from "../types/User";

export async function getMyProfile(): Promise<User> {
  const response = await fetch("/me/profile");

  if (!response.ok) {
    throw new Error("프로필을 불러오지 못했습니다.");
  }

  return response.json();
}

export async function updateMyProfile(data: UpdateMyProfileRequest): Promise<User> {
  const response = await fetch("/me/profile", {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error("프로필을 저장하지 못했습니다. 다시 시도해주세요.");
  }

  return response.json();
}

export async function uploadMyProfileImage(file: File): Promise<string> {
  const body = new FormData();
  body.append("file", file);

  const response = await fetch("/me/profile/image", { method: "POST", body });

  if (!response.ok) {
    throw new Error("사진을 업로드하지 못했습니다. 다시 시도해주세요.");
  }

  const { profileImageUrl } = await response.json();
  return profileImageUrl;
}

export async function deleteMyProfileImage(): Promise<void> {
  const response = await fetch("/me/profile/image", { method: "DELETE" });

  if (!response.ok) {
    throw new Error("사진을 삭제하지 못했습니다. 다시 시도해주세요.");
  }
}
