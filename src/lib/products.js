export const products = [
  {
    id: 1,
    name: "Espresso",
    description:
      "ช็อตกาแฟสกัดเข้มข้นจากเมล็ดอาราบิก้าคั่วกลางถึงเข้ม ให้กลิ่นหอมกรุ่นของถั่วคั่วและดาร์กช็อกโกแลต รสชาติหนักแน่นถึงใจ ทิ้งอาฟเตอร์เทสต์ที่ยาวนาน เหมาะสำหรับคนรักกาแฟแท้",
    price: 60,
    category: "coffee",
    emoji: "🍵",
    image: "/images/Espresso.jpg",
    inStock: true,
  },
  {
    id: 2,
    name: "Americano",
    description:
      "เอสเพรสโซ่ช็อตคุณภาพผสานกับน้ำเปล่าจนได้รสชาติที่กลมกล่อม ดื่มง่ายไม่หนักจนเกินไป ให้ความสดชื่นและตื่นตัวตลอดวัน คงกลิ่นหอมของเมล็ดกาแฟคั่วไว้อย่างครบถ้วน",
    price: 55,
    category: "coffee",
    emoji: "🍵",
    image: "/images/Americano.jpg",
    inStock: true,
  },
  {
    id: 3,
    name: "Latte",
    description:
      "กาแฟเอสเพรสโซ่รสเข้มผสมผสานกับนมสดสตีมจนเนียนนุ่ม ได้ความหอมมันจากนมที่ช่วยชูรสกาแฟให้ละมุนลิ้น ดื่มง่ายและสบายท้อง เหมาะสำหรับทุกช่วงเวลาของวัน",
    price: 75,
    category: "coffee",
    emoji: "🍵",
    image: "/images/Latte.jpg",
    inStock: true,
  },
  {
    id: 4,
    name: "Cappuccino",
    description:
      "ความลงตัวระหว่างช็อตกาแฟเข้มข้น นมสดอุ่น และฟองนมหนานุ่มละมุนด้านบน ให้สัมผัสที่หลากหลายในทุกอึกทั้งความหอมของกาแฟและความเนียนของฟองนม",
    price: 75,
    category: "coffee",
    emoji: "🍵",
    image: "/images/Cappuccino.jpg",
    inStock: true,
  },
  {
    id: 5,
    name: "Mocha",
    description:
      "การผสมผสานที่ลงตัวระหว่างกาแฟเอสเพรสโซ่เข้มข้นกับซอสช็อกโกแลตเกรดพรีเมียม เติมความนุ่มด้วยนมสด ให้รสชาติหวานขมกลมกล่อม พร้อมกลิ่นหอมของโกโก้และกาแฟ",
    price: 80,
    category: "coffee",
    emoji: "🍵",
    image: "/images/Mocha.jpg",
    inStock: false,
  },
  {
    id: 6,
    name: "Matcha Latte",
    description:
      "ผงมัทฉะแท้เกรดพิธีการจากญี่ปุ่น ชงสดใหม่จนได้กลิ่นหอมที่เป็นเอกลักษณ์ ผสมกับนมสดรสชาตินุ่มนวล ให้ความเข้มข้น หวานมันกำลังดี และสดชื่นแบบธรรมชาติ",
    price: 85,
    category: "tea",
    emoji: "🍵",
    image: "/images/Matcha Latte.jpg",
    inStock: true,
  },
  {
    id: 7,
    name: "Thai Tea",
    description:
      "ใบชาไทยคัดพิเศษชงจนได้สีส้มสวยและกลิ่นหอมเป็นเอกลักษณ์ เติมความหวานมันด้วยนมข้นและนมสด รสชาติเข้มข้นถึงเครื่องชาไทยต้นตำรับ ดื่มแล้วสดชื่นคลายร้อนได้ดี",
    price: 65,
    category: "tea",
    emoji: "🍵",
    image: "/images/Thai Tea.jpg",
    inStock: true,
  },
  {
    id: 8,
    name: "Caramel Macchiato",
    description:
      "นมสดเนื้อเนียนหอมกลิ่นวานิลลา ราดด้วยช็อตเอสเพรสโซ่ด้านบนและปิดท้ายด้วยซอสคาราเมลหอมหวาน ให้รสชาติที่เป็นเลเยอร์เข้มข้นปนหวานมันอย่างลงตัว",
    price: 85,
    category: "coffee",
    emoji: "🍵",
    image: "/images/Caramel Macchiato.jpg",
    inStock: true,
  },
  {
    id: 9,
    name: "Iced Cocoa",
    description:
      "โกโก้แท้เข้มข้นนำเข้า ชงกับนมสดจนได้เนื้อสัมผัสที่เนียนนุ่ม หวานมันกำลังดีไม่เลี่ยน ให้รสชาติช็อกโกแลตแท้ๆ แบบเต็มคำ เหมาะสำหรับสายโกโก้ที่ชอบความเข้มถึงใจ",
    price: 70,
    category: "cocoa",
    emoji: "🍵",
    image: "/images/Iced Cocoa.jpg",
    inStock: true,
  },
  {
    id: 10,
    name: "Hojicha Latte",
    description:
      "ชาเขียวญี่ปุ่นนำมาคั่วจนได้กลิ่นหอมควันไม้อ่อนๆ ที่เป็นเอกลักษณ์ มีคาเฟอีนต่ำ ผสมผสานกับนมสดจนได้รสชาตินุ่มละมุน ดื่มง่ายและช่วยให้รู้สึกผ่อนคลาย",
    price: 85,
    category: "tea",
    calories: 180,
    inStock: true,
    image: "/images/hojicha-latte.jpg",
  },
  {
    id: 11,
    name: "Cold Brew",
    description:
      "กาแฟสกัดเย็นที่ใช้เวลาแช่นานกว่า 16 ชั่วโมง ให้รสชาติที่นุ่มนวลสะอาดตา มีความเปรี้ยวอมหวานอ่อนๆ จากเมล็ดกาแฟ และไม่ขมบาดคอ ดื่มเย็นๆ เพื่อความสดชื่นได้ตลอดวัน",
    price: 80,
    category: "coffee",
    calories: 15,
    inStock: true,
    image: "/images/cold-brew.jpg",
  },
  {
    id: 12,
    name: "Iced Cocoa",
    description:
      "ดาร์กโกโก้เข้มข้นเกรดพรีเมียม ผสานกับนมสดแท้จนได้รสชาติกลมกล่อม หอมมัน หวานน้อยกำลังดี มอบความสดชื่นและความฟินของช็อกโกแลตในทุกแก้วที่ดื่ม",
    price: 75,
    category: "chocolate",
    calories: 240,
    inStock: false,
    image: "/images/iced-cocoa.jpg",
  },
];

