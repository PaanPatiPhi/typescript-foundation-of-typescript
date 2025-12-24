function processData(data: unknown): string {
  if (typeof data === "string") {
    return data.toUpperCase();
  } else {
    return "Not a string";
  }
}

console.log(processData("hello")); // ควรได้ "HELLO"
console.log(processData(123)); // ควรได้ "Not a string"

// Error ที่เจอคือ
// data เป็น unknown ซึ่งไม่สามารถระบุชนิดของข้อมูลได้ เมื่อใช้ build Array.toUpperCase() ทีต้องการชนิดข้อมูลที่เป็น string เท่านั้น เมื่อ data เป็น number ในบรรทัดที่ 6 จึงทำให้เกิด error
// ดังนั้นต้องมีการใส่เงื่อนไขเมื่อ data ไม่ใช้ string ให้มีผลออกมาเป็นอย่างอื่น ไม่ต้องทำงานงานใน build Array.toUpperCase()
