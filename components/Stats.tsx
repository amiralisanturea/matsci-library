"use client";

import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";

const tables = [
  { name: "articles", label: "مقاله" },
  { name: "disciplines", label: "دسته‌بندی" },
  { name: "subdisciplines", label: "زیرشاخه" },
];

export default function Stats() {
  const [counts, setCounts] = useState<Record<string, number>>({});

  useEffect(() => {
    tables.forEach(async ({ name }) => {
      const { count } = await supabase
        .from(name)
        .select("*", { count: "exact", head: true });
      if (count !== null) setCounts((c) => ({ ...c, [name]: count }));
    });
  }, []);

  return (
    <dl className="mx-auto grid max-w-3xl grid-cols-3 gap-4 px-6 py-8 text-center">
      {tables.map((t) => (
        <div key={t.name}>
          <dd className="text-3xl font-bold text-science">
            {counts[t.name]?.toLocaleString("fa-IR") ?? "…"}
          </dd>
          <dt>{t.label}</dt>
        </div>
      ))}
    </dl>
  );
}
