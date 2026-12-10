"use client";

import Image from "next/image";
import { useState } from "react";
import type { User } from "@/src/types/User";

export default function ProfileAvatar({
  nickname,
  profileImg,
}: Pick<User, "nickname" | "profileImg">) {
  const [failedImage, setFailedImage] = useState<string>();

  return (
    <div className="flex size-20 shrink-0 items-center justify-center overflow-hidden rounded-full bg-blue-50 text-2xl font-bold text-blue-600 ring-4 ring-zinc-50 sm:size-24">
      {profileImg && profileImg !== failedImage ? (
        <Image
          unoptimized
          src={profileImg}
          alt={`${nickname} 프로필 이미지`}
          width={96}
          height={96}
          onError={() => setFailedImage(profileImg)}
          className="size-full object-cover"
        />
      ) : (
        <span aria-hidden="true">{nickname.slice(0, 1)}</span>
      )}
    </div>
  );
}
