export const metadata = { title: "เกี่ยวกับร้าน | Brew Corner" };

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="text-3xl font-bold">เกี่ยวกับร้าน</h1>
      <p className="mt-4 text-teal-400">
        ozymandias coffee คือร้านกาแฟสมมติที่ใช้เป็นโปรเจกต์ตัวอย่างในวิชาการพัฒนาเว็บแอปพลิเคชันสมัยใหม่
        ข้อมูลทั้งหมดเป็นข้อมูลสมมติ
        "เวลาเปิดทำการร้านคือ 8:00 - 20:00 น. ทุกวัน และสามารถติดต่อสอบถามข้อมูลเพิ่มเติมได้ที่ instagram @ozymandiascoffee"
      </p>
    </main>
  );
}
