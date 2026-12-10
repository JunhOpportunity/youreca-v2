"use client";

import { useUserExperiences } from "@/src/hooks/useUserExperiences";

function formatExperienceMonth(date: string | Date) {
  const value = typeof date === "string" ? date : date.toISOString();
  return value.slice(0, 7).replace("-", ".");
}

export default function ExperienceList({ userId }: { userId: string }) {
  const { data, isPending, isError } = useUserExperiences(userId);

  if (isPending) {
    return <p role="status" className="mt-2 text-sm text-zinc-500">경력을 불러오는 중입니다.</p>;
  }

  if (!data && isError) {
    return <p role="alert" className="mt-2 text-sm text-zinc-500">경력을 불러오지 못했습니다.</p>;
  }

  if (!data?.length) {
    return <p className="mt-2 text-sm text-zinc-500">등록된 경력이 없습니다.</p>;
  }

  return (
    <ul className="mt-3 divide-y divide-zinc-100">
      {data.map((experience) => (
        <li key={experience.id} className="flex flex-wrap items-start justify-between gap-x-5 gap-y-1 py-3 text-sm first:pt-0 last:pb-0">
          <div className="min-w-0 wrap-break-word">
            <p className="font-medium text-zinc-900">{experience.companyName}</p>
            <p className="mt-1 text-zinc-600">{experience.jobTitle}</p>
          </div>
          <p className="text-xs leading-5 text-zinc-500">
            {formatExperienceMonth(experience.startDate)} ~{" "}
            {experience.endDate ? formatExperienceMonth(experience.endDate) : "재직 중"}
          </p>
        </li>
      ))}
    </ul>
  );
}
