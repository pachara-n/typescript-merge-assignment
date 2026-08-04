export function merge(
  collection1: number[],
  collection2: number[],
  collection3: number[],
): number[] {
  const result: number[] = [];

  // collection1 เรียงจากมากไปน้อยจึงเริ่มอ่านจากท้าย ส่วนอีกสองชุดเริ่มจากหน้า
  let index1 = collection1.length - 1;
  let index2 = 0;
  let index3 = 0;

  // นับจำนวนสมาชิกทั้งหมด เพื่อกำหนดว่า loop ต้องทำงานกี่รอบ
  const totalLength =
    collection1.length + collection2.length + collection3.length;

  while (result.length < totalLength) {
    // ถ้า collection ใดหมดแล้ว ให้ใช้ Infinity เพื่อไม่ให้ถูกเลือกเป็นค่าน้อยที่สุด
    const value1 = collection1[index1] ?? Infinity;
    const value2 = collection2[index2] ?? Infinity;
    const value3 = collection3[index3] ?? Infinity;

    const minValue = Math.min(value1, value2, value3);
    result.push(minValue);

    // เช็คว่า minValue มาจาก collection ไหนเพื่อขยับ index ได้ถูกต้อง
    if (minValue === value1) {
      index1--;
    } else if (minValue === value2) {
      index2++;
    } else {
      index3++;
    }
  }
  return result;
}
