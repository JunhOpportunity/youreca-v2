import type { Metadata } from "next";
import Profile from "./Profile";

export const metadata: Metadata = {
  title: "내 프로필 | Youreca",
};

export default function ProfilePage() {
  return (
    <main className="mx-auto max-w-6xl px-5 py-10 sm:px-6 sm:py-14">
      <h1 className="mb-8 text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl">
        내 프로필
      </h1>
      <Profile />
    </main>
  );
}
