"use client";

import { useRef, useState } from "react";
import type { ChangeEvent } from "react";
import ExperienceList from "@/src/components/common/ExperienceList";
import ProfileAvatar from "@/src/components/common/ProfileAvatar";
import { useMyProfile, useUpdateMyProfile } from "@/src/hooks/useMyProfile";
import type { User } from "@/src/types/User";
import Reviews from "../users/[userId]/Reviews";
import {
  ProfileDetails,
  ProfileDetailsForm,
  secondaryButtonClassName,
} from "./ProfileDetails";

const cardClassName = "rounded-3xl border border-zinc-200 bg-white p-5 shadow-sm sm:p-8";

function ProfileContent({ profile }: { profile: User }) {
  const [isEditing, setIsEditing] = useState(false);
  const [message, setMessage] = useState("");
  const [imageError, setImageError] = useState("");
  const imageInput = useRef<HTMLInputElement>(null);
  const update = useUpdateMyProfile(profile.id);

  function handleImageChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.currentTarget.files?.[0];
    event.currentTarget.value = "";
    if (!file) return;

    setMessage("");
    update.reset();
    if (!file.type.startsWith("image/")) {
      setImageError("이미지 파일을 선택해주세요.");
      return;
    }

    setImageError("");
    update.mutate({ type: "upload", file }, {
      onSuccess: () => setMessage("프로필 사진을 변경했습니다."),
    });
  }

  return (
    <div className="grid items-start gap-6 lg:grid-cols-[300px_minmax(0,1fr)] lg:gap-8">
      <aside className={cardClassName} aria-label="프로필 요약">
        <div className="flex flex-wrap items-center gap-5 lg:flex-col lg:items-start">
          <ProfileAvatar nickname={profile.nickname} profileImg={profile.profileImg} />
          <div className="min-w-0">
            <p className="wrap-break-word text-2xl font-bold tracking-tight text-zinc-950">
              {profile.nickname}
            </p>
            <p className="mt-2 wrap-break-word text-sm text-zinc-500">{profile.email}</p>
          </div>
        </div>
        <div className="mt-6 flex flex-wrap gap-2 border-t border-zinc-100 pt-5">
          <input ref={imageInput} type="file" accept="image/*" hidden onChange={handleImageChange} />
          <button
            type="button"
            disabled={update.isPending}
            onClick={() => imageInput.current?.click()}
            className={secondaryButtonClassName}
          >
            {update.isPending && update.variables.type === "upload"
              ? "업로드 중..."
              : profile.profileImg ? "사진 변경" : "사진 추가"}
          </button>
          {profile.profileImg && (
            <button
              type="button"
              disabled={update.isPending}
              onClick={() => {
                setMessage("");
                setImageError("");
                update.mutate({ type: "delete" }, {
                  onSuccess: () => setMessage("프로필 사진을 삭제했습니다."),
                });
              }}
              className={secondaryButtonClassName}
            >
              {update.isPending && update.variables.type === "delete" ? "삭제 중..." : "사진 삭제"}
            </button>
          )}
        </div>
        {(imageError || (update.isError && update.variables?.type !== "details")) && (
          <p role="alert" className="mt-3 text-sm text-red-700">{imageError || update.error?.message}</p>
        )}
      </aside>

      <div className="min-w-0 space-y-6">
        <section aria-labelledby="profile-details" className={cardClassName}>
          <div className="mb-5 flex min-h-10 flex-wrap items-center justify-between gap-3">
            <h2 id="profile-details" className="text-xl font-bold tracking-tight text-zinc-950">기본 정보</h2>
            {!isEditing && (
              <button
                type="button"
                onClick={() => {
                  setMessage("");
                  setIsEditing(true);
                }}
                className={secondaryButtonClassName}
              >
                프로필 수정
              </button>
            )}
          </div>
          {isEditing ? (
            <ProfileDetailsForm
              profile={profile}
              isSaving={update.isPending}
              onCancel={() => {
                if (update.variables?.type === "details") update.reset();
                setIsEditing(false);
              }}
              onSave={(data) => update.mutate({ type: "details", data }, {
                onSuccess: () => {
                  setIsEditing(false);
                  setMessage("프로필을 저장했습니다.");
                },
              })}
            />
          ) : (
            <ProfileDetails profile={profile} />
          )}
          {update.isError && update.variables?.type === "details" && (
            <p role="alert" className="mt-3 text-sm text-red-700">{update.error.message}</p>
          )}
          <div role="status" className="text-sm text-blue-700">
            {message && <p className="mt-4">{message}</p>}
          </div>
        </section>

        <section aria-labelledby="profile-experiences" className={cardClassName}>
          <h2 id="profile-experiences" className="text-xl font-bold tracking-tight text-zinc-950">경력</h2>
          <ExperienceList userId={profile.id} />
        </section>

        <section aria-labelledby="profile-reviews">
          <h2 id="profile-reviews" className="text-xl font-bold tracking-tight text-zinc-950">받은 평판</h2>
          <Reviews targetUserId={profile.id} emptyDescription={null} />
        </section>
      </div>
    </div>
  );
}

export default function Profile() {
  const { data, isPending, isFetching, refetch } = useMyProfile();

  if (isPending) {
    return <p role="status" className={`${cardClassName} text-sm text-zinc-500`}>프로필을 불러오는 중입니다.</p>;
  }

  if (!data) {
    return (
      <div className={`${cardClassName} text-center`}>
        <p role="alert" className="text-sm text-zinc-700">프로필을 불러오지 못했습니다.</p>
        <button
          type="button"
          onClick={() => void refetch()}
          disabled={isFetching}
          className={`mt-4 ${secondaryButtonClassName}`}
        >
          다시 시도
        </button>
      </div>
    );
  }

  const profile = {
    ...data,
    jobTitle: data.jobTitle === undefined ? data.job : data.jobTitle,
  };

  return <ProfileContent key={profile.id} profile={profile} />;
}
