"use client";

import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";

type Discipline = { id: number; name_fa: string; name_en: string };

export default function DisciplineList() {
  const [items, setItems] = useState<Discipline[]>([]);
  const [message, setMessage] = useState("در حال دریافت دسته‌بندی‌ها…");

  useEffect(() => {
    supabase
      .from("disciplines")
      .select("id, name_fa, name_en")
      .order("id")
      .then(({ data, error }) => {
        if (error) {
          setMessage("دریافت دسته‌بندی‌ها ناموفق بود. صفحه را دوباره باز کنید.");
          return;
        }
        setItems(data);
        setMessage(data.length ? "" : "دسته‌بندی‌ای ثبت نشده است.");
      });
  }, []);

  return (
    <section className="mx-auto max-w-3xl px-6 py-10">
      <h2 className="mb-4 text-2xl font-bold">دسته‌بندی‌ها</h2>
      {message && <p>{message}</p>}
      <ul className="divide-y divide-science/20">
        {items.map((d) => (
          <li key={d.id} className="py-4">
            <p className="font-bold">{d.name_fa}</p>
            <p dir="ltr" className="text-right text-science">{d.name_en}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
