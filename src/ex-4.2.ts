function processData(data: unknown): string {
 return typeof data === "string" ? data.toUpperCase() : "Not a string"
}

console.log(processData("hello")); // ควรได้ "HELLO"
console.log(processData(123)); // ควรได้ "Not a string"

// Error ที่เจอคือ
/*data.toUpperCase is not a function เพราะ data type เป็น unknow จึงไม่สามารถเรียกใช้ .toUpperCase ได้ 
แล้วเพิ่มเงื่อนไขการเช็ค typeof ของ data ก่อนเรียกใช้ .toUpperCase ถ้าไม่ใช่ string ให้ ส่ง "Not a string"  */