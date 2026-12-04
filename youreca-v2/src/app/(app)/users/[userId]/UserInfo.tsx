"use client";

import { useUser } from "@/src/hooks/useUser";
import { useUserExperiences } from "@/src/hooks/useUserExperiences";

type Props = {
  userId: string;
};

function formatExperienceMonth(date: string | Date) {
  const value = typeof date === "string" ? date : date.toISOString();
  return value.slice(0, 7).replace("-", ".");
}

export default function UserInfo({ userId }: Props) {
  const { data, isPending, isError } = useUser(userId);
  const experiences = useUserExperiences(userId);

  if (isPending) {
    return (
      <section className="rounded-3xl border border-zinc-200 bg-white p-6 sm:p-8">
        <div className="flex animate-pulse items-center gap-5">
          <div className="h-20 w-20 shrink-0 rounded-full bg-zinc-100" />
          <div className="flex-1 space-y-3">
            <div className="h-6 w-32 rounded bg-zinc-100" />
            <div className="h-4 w-24 rounded bg-zinc-100" />
          </div>
        </div>
      </section>
    );
  }

  if (isError || !data) {
    return (
      <section className="rounded-3xl border border-zinc-200 bg-white px-6 py-10 text-center">
        <h1 className="text-lg font-semibold text-zinc-950">
          사용자 정보를 불러오지 못했습니다.
        </h1>
        <p className="mt-2 text-sm text-zinc-500">잠시 후 다시 시도해주세요.</p>
      </section>
    );
  }

  return (
    <section className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm sm:p-8">
      <div className="flex items-center gap-5">
        <div className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-full bg-blue-50 text-2xl font-bold text-blue-600 ring-4 ring-zinc-50 sm:h-24 sm:w-24">
          {data.profileImg ? (
            <img
              src={data.profileImg}
              alt={`${data.nickname} 프로필 이미지`}
              className="h-full w-full object-cover"
            />
          ) : (
            data.nickname.slice(0, 1)
          )}
        </div>
        <div className="min-w-0">
          <h1 className="mt-1 break-words text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl">
            {data.nickname}
          </h1>

          {data.job && (
            <p className="mt-2 text-sm text-zinc-500 sm:text-base">
              {data.job}
            </p>
          )}
        </div>
      </div>
      <div className="mt-6 border-t border-zinc-100 pt-5">
        <h2 className="text-sm font-semibold text-zinc-950">경력</h2>
        {experiences.isPending && (
          <p className="mt-2 text-sm text-zinc-500">경력을 불러오는 중입니다.</p>
        )}
        {experiences.isError && !experiences.data && (
          <p className="mt-2 text-sm text-zinc-500">경력을 불러오지 못했습니다.</p>
        )}
        {experiences.data?.length === 0 && (
          <p className="mt-2 text-sm text-zinc-500">등록된 경력이 없습니다.</p>
        )}
        {!!experiences.data?.length && (
          <ul className="mt-3 space-y-3">
            {experiences.data.map((experience) => (
              <li key={experience.id} className="break-words text-sm">
                <p className="font-medium text-zinc-900">{experience.companyName}</p>
                <p className="text-zinc-600">{experience.jobTitle}</p>
                <p className="text-xs text-zinc-500">
                  {formatExperienceMonth(experience.startDate)} ~{" "}
                  {experience.endDate
                    ? formatExperienceMonth(experience.endDate)
                    : "재직 중"}
                </p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
