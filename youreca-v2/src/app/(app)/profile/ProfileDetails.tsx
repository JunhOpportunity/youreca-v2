"use client";

import type { FormEvent } from "react";
import { useState } from "react";
import type { UpdateMyProfileRequest, User } from "@/src/types/User";

const fields = [
  { name: "nickname", label: "닉네임" },
  { name: "company", label: "소속" },
  { name: "jobTitle", label: "직무" },
  { name: "position", label: "직급" },
] as const;

const inputClassName =
  "w-full rounded-xl border border-zinc-200 bg-white px-4 py-3 text-sm text-zinc-900 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10";

export const secondaryButtonClassName =
  "inline-flex min-h-10 items-center justify-center rounded-xl border border-zinc-200 bg-white px-4 py-2 text-sm font-semibold text-zinc-700 transition hover:bg-zinc-50 disabled:cursor-not-allowed disabled:opacity-50";

export function ProfileDetails({ profile }: { profile: User }) {
  return (
    <dl className="grid gap-x-8 gap-y-5 sm:grid-cols-2">
      {fields.map(({ name, label }) => (
        <div key={name} className="min-w-0">
          <dt className="text-sm text-zinc-500">{label}</dt>
          <dd className="mt-1 wrap-break-word text-sm font-medium text-zinc-950">
            {profile[name] || "미입력"}
          </dd>
        </div>
      ))}
      <div className="border-t border-zinc-100 pt-5 sm:col-span-2">
        <dt className="text-sm text-zinc-500">자기소개</dt>
        <dd className="mt-2 wrap-break-word text-sm leading-6 whitespace-pre-wrap text-zinc-900">
          {profile.introduction || "등록된 자기소개가 없습니다."}
        </dd>
      </div>
    </dl>
  );
}

export function ProfileDetailsForm({
  profile,
  isSaving,
  onSave,
  onCancel,
}: {
  profile: User;
  isSaving: boolean;
  onSave: (data: UpdateMyProfileRequest) => void;
  onCancel: () => void;
}) {
  const [error, setError] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const read = (name: string) => String(formData.get(name) ?? "").trim();
    const nickname = read("nickname");

    if (!nickname) {
      setError("닉네임을 입력해주세요.");
      return;
    }

    setError("");
    onSave({
      nickname,
      company: read("company") || null,
      jobTitle: read("jobTitle") || null,
      position: read("position") || null,
      introduction: read("introduction") || null,
    });
  }

  return (
    <form onSubmit={handleSubmit}>
      <fieldset disabled={isSaving} className="grid gap-5 sm:grid-cols-2">
        {fields.map(({ name, label }) => (
          <label key={name} className="block min-w-0">
            <span className="mb-2 block text-sm font-semibold text-zinc-900">{label}</span>
            <input
              name={name}
              defaultValue={profile[name] ?? ""}
              required={name === "nickname"}
              className={inputClassName}
            />
          </label>
        ))}
        <label className="block sm:col-span-2">
          <span className="mb-2 block text-sm font-semibold text-zinc-900">자기소개</span>
          <textarea
            name="introduction"
            defaultValue={profile.introduction ?? ""}
            rows={4}
            className={`${inputClassName} resize-y leading-6`}
          />
        </label>
      </fieldset>
      {error && <p role="alert" className="mt-3 text-sm text-red-700">{error}</p>}
      <div className="mt-5 flex justify-end gap-2">
        <button
          type="button"
          onClick={onCancel}
          disabled={isSaving}
          className={secondaryButtonClassName}
        >
          취소
        </button>
        <button
          type="submit"
          disabled={isSaving}
          className="min-h-10 rounded-xl bg-blue-600 px-5 py-2 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isSaving ? "저장 중..." : "저장"}
        </button>
      </div>
    </form>
  );
}
