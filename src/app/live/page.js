const API_URL = "http://localhost:4010";

export default async function LivePage() {
  const res=await fetch(API_URL);
  const data=await res.json();

  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="text-3xl font-bold">หน้า Live (ดึงข้อมูลทุกครั้งที่เปิด)</h1>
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
