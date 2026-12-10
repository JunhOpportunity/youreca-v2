import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  deleteMyProfileImage,
  getMyProfile,
  updateMyProfile,
  uploadMyProfileImage,
} from "../api/profile";
import type { UpdateMyProfileRequest, User } from "../types/User";

const profileQueryKey = ["profile", "me"];

type ProfileChange =
  | { type: "details"; data: UpdateMyProfileRequest }
  | { type: "upload"; file: File }
  | { type: "delete" };

export function useMyProfile() {
  return useQuery({
    queryKey: profileQueryKey,
    queryFn: getMyProfile,
    staleTime: 1000 * 60,
  });
}

export function useUpdateMyProfile(userId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (change: ProfileChange) => {
      if (change.type === "details") {
        return updateMyProfile(change.data);
      }

      if (change.type === "upload") {
        return { profileImg: await uploadMyProfileImage(change.file) };
      }

      await deleteMyProfileImage();
      return { profileImg: null };
    },
    onMutate: () => queryClient.cancelQueries({ queryKey: profileQueryKey }),
    onSuccess: (updatedProfile) => {
      queryClient.setQueryData<User>(profileQueryKey, (profile) =>
        profile && { ...profile, ...updatedProfile },
      );
      void queryClient.invalidateQueries({ queryKey: ["user", userId], exact: true });
      void queryClient.invalidateQueries({ queryKey: ["user", "me"], exact: true });
    },
  });
}
