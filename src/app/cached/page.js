import { cacheLife } from "next/cache";

const API_URL = "http://localhost:4010";

async function getMenu() {
  "use cache";
  cacheLife({ stale: 30, revalidate: 10, expire: 3600 })

  const res = await fetch(API_URL);
  return res.json();
}

export default async function CachedPage() {
  const data = await getMenu();

  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="text-3xl font-bold">หน้า Cached (เก็บข้อมูลไว้ใช้ซ้ำ)</h1>
      <p className="mt-2 text-stone-600">เวลาที่ API สร้างข้อมูล: {data.time}</p>
      <ul className="mt-4 list-disc pl-6">
        {data.items.map((item) => (
          <li key={item.id}>
            {item.name} - {item.price} บาท
          </li>
        ))}
      </ul>
    </main>
  );
}
