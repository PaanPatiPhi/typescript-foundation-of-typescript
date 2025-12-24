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

/* ตอนแรกไม่ได้ส่ง age มาด้วย ทำให้ตอนนี้ age มีค่าเป็น undefined แต่ใน function ไม่ได้เช็คว่า user.age เป็น undefined 
เลยทำการใส่ nullish coalescing เพื่อกำหนด ว่า เมื่อไหร่ที่ age มีค่าเป็น null หรือ undefined ให้ age = 0เลย */
