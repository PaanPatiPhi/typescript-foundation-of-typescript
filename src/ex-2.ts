function sumEvenNumbers(numbers: number[]): number {
  //Start Coding Here
  let total: number = 0;
  for (let number of numbers){
    if (number%2 === 0){
      total +=number;
    }
  }
  return total;
}

console.log(sumEvenNumbers([1, 2, 3, 4, 5, 6])); // 12
console.log(sumEvenNumbers([11, 13, 15])); // 0
