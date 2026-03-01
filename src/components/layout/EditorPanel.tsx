"use client";

import { TitleInput } from "@/components/editor/TitleInput";
import { TextInput } from "@/components/editor/TextInput";
import { RankingList } from "@/components/editor/RankingList";
import { ThemeSelector } from "@/components/settings/ThemeSelector";
import { FontSelector } from "@/components/settings/FontSelector";
import { SizeSelector } from "@/components/settings/SizeSelector";

export function EditorPanel() {
  return (
    <div className="p-4 lg:p-6 space-y-6 pb-24 lg:pb-6">
      <Section title="1. タイトルを入力">
        <TitleInput />
      </Section>
      <Section title="2. テキストを貼り付け">
        <TextInput />
      </Section>
      <Section title="3. ランキングを編集">
        <RankingList />
      </Section>
      <Section title="4. スタイルを選択">
        <ThemeSelector />
        <div className="mt-4">
          <FontSelector />
        </div>
        <div className="mt-4">
          <SizeSelector />
        </div>
      </Section>
    </div>
  );
}

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-xl bg-white p-4 shadow-sm border border-gray-100">
      <h2 className="text-xs font-semibold text-indigo-600 uppercase tracking-wider mb-3">
        {title}
      </h2>
      {children}
    </section>
  );
}
