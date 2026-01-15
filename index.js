// //1-masala
// function takrorlanuvchi(arr) {
//     let count = {}
//     let max = 0
//     let result = null

//     for (let i = 0; i < arr.length; i++) {
//         let el = arr[i]
//         if (el === undefined) continue
//         count[el] = (count[el] || 0) + 1
//         if (count[el] > max) {
//             max = count[el]
//             result = el
//         }
//     }
//     return {
//         element: result,
//         count: max
//     }
// }
// console.log(takrorlanuvchi( [1, 2, 3, 3, 4, 4, 4, 5, 6, 7]));

//2-masala
// function juftlar(arr){
//     let result=0
//     for (const num of arr) {
//         if(num%2===0)result++
//     }
//     return result

// }
// console.log(juftlar([1,2,3,4,5,6]));

//3-masala
// function birMarta(arr) {
//   let result = {}
//   return arr.filter(item => {
//     result[item] = (result[item] || 0) + 1
//     return result[item] === 1;
//   }).filter(item => result[item] === 1)
// }

// console.log(birMarta([1, 2, 2, 3, 4, 4, 5]));

//4-masala
// function teskari(str) {
//   return str
//     .split(" ")
//     .map(word => word.split("").reverse().join(""))
//     .join(" ");
// }

// console.log(teskari("Salom Dunyo"));

// //5-masala
// function hasNumber(str) {
//   for (let i = 0; i < str.length; i++) {
//     if (str[i] >= '0' && str[i] <= '9') {
//       return true;
//     }
//   }
//   return false
// }
// console.log(hasNumber("Salom"));  

//6-masala
// function Words(arr) {
//   let result = [];

//   for (let word of arr) {
//     let count = 0;

//     for (let ch of word) {
//       if (ch === 'e' || ch === 'E') {
//         count++;
//       }
//     }

//     if (count !== 2 && count !== 3) {
//       result.push(word);
//     }
//   }

//   return result
// }
// let words = ["elephant", "three", "chhesse", "apple", "sky"];
// console.log(Words(words));

//7-masala
// function alifbe (arr) {
//   return arr.filter(word =>
//     word
//       .toLowerCase()
//       .split("")
//       .every((ch, i, a) => i === 0 || a[i - 1] <= ch)
//   );
// }

// let words = ["abc", "aeg","dog"];

// console.log(alifbe(words));

//8-masala
// function toArray(num) {
//   let str = num.toString()
//   let result = []
//   for (let i = 0; i < str.length; i++) {
//     result.push(Number(str[i]))
//   }

//   return result
// }

// console.log(toArray(123));  
//9-masala
// function measureDepth(arr) {
//   if (!Array.isArray(arr) || arr.length === 0) return 
//   let maxDepth = 0;
//   for (let el of arr) {
//     if (Array.isArray(el)) {
//       let depth = measureDepth(el);
//       if (depth > maxDepth) maxDepth = depth
//     }
//   }
//   return maxDepth + 1
// }

// console.log(measureDepth([[[]]]));  

// //10-masala
// function sumDigits(num) {
//   let str = Math.abs(num).toString()
//   let sum = 0;

//   for (let i = 0; i < str.length; i++) {
//     if (str[i] >= '0' && str[i] <= '9') {
//       sum += Number(str[i]);
//     }
//   }

//   return sum
// }

// console.log(sumDigits(1234));  
