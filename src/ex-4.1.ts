type User = {
  id: string;
  name: string;
  age?: number;
};

function isAdult(user: User): boolean {
  return (user.age ?? 0) >= 18;
}

const result = isAdult({ id: "u01", name: "John" });
console.log(result); // ควรได้ false

// Error ที่เจอคือ
// user.age เป็น undefined ไม่ใช่ number ซึ่งไม่สามารถนำไปเปียเทียบกับ 18 ที่เป็น number ได้ ทำให้ ts ตรวจได้ error 
// ดังนั้นต้องมีการใส่เงื่อนไขเมื่อ user.age เป็น undefined ให้กลายเป็น 0 ที่เป็น number แทน ก็จะทำให้สามารถนำมาเปรีบเทียบกับ 18 ได้ปกติ
