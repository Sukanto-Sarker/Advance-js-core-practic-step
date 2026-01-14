//# 🥇 Gold Rank – Advanced Array & Real-World Logic Challenges
//### 1. Array Transformation (map, filter)

//1. একটা array `[1,2,3,4,5]` থেকে প্রতিটা সংখ্যার double value রিটার্ন করো (`map` ব্যবহার করে)।
/*
let arr = [1,2,3,4,5];
let doubleValue=arr.map(function (element) {
  return element*2;
})
console.log(doubleValue);

//2. একই array থেকে শুধু even সংখ্যাগুলো রাখো (`filter` ব্যবহার করে)।

let arr1 = [1,2,3,4,5,6,7,8,9,10];
let evenNumber = arr1.map(function(curElement){
  if (curElement%2==0) {
    return curElement;
  }else {
    return 0; 
  }
}
)
console.log(evenNumber);

let arr2 = [1,2,3,4,5,6,7,8,9,10];
let evenNumber2 = arr2.filter(curElement=>{
if (curElement%2==0) {
    return curElement;
  }
})
console.log(evenNumber2);

//একটা array থেকে শুধু ১০ এর বেশি সংখ্যাগুলো বের করো।
let arr3 = [5,6,7,10,20,3,4,50];
let bigNumber =arr3.filter(cueelement=>{
  if (cueelement>=10) {
    return cueelement;
  }
})
console.log(bigNumber);


//4. `[‘a’, ‘b’, ‘c’]` array থেকে প্রতিটি element এর সাথে “-letter” যোগ করো।

let arr4 = ['a','b','c','d'];
let newArr = arr4.map(curenelement=>{
  return (`${curenelement}-Letter`)
})
console.log(newArr);

//### 2. Array Searching (find, includes)

//5. একটা array `[10,20,30,40,50]` থেকে `find()` ব্যবহার করে প্রথম ৩০ এর বেশি সংখ্যাটা বের করো।

let arr5 = [10,20,30,40,50];
let biggerNumber = arr5.find(curelement =>{
  if (curelement>30) {
    return curelement;
  }
})
console.log(biggerNumber);


//6. একটা নামের list এ “Mashud” আছে কিনা `includes()` দিয়ে চেক করো।

let str6 =["Robin", "Rafi", "Mashud", "Tuli", "Sakib"];
let findMasud =str6.includes('Mashud')
console.log(findMasud);


//7. একটা array তে “KGN” থাকলে “Found”, না থাকলে “Not Found” প্রিন্ট করো।

let str7 =["Robin", "KGN", "Mashud", "Tuli", "Sakib"];

  if (str7.includes("KGN")) {
   console.log("Found");
  }else{
     console.log(" not Found");
  }

  
 //### 3. Array Sorting & Reducing

 //8. `[5,1,3,2,4]` array টা ascending order এ সাজাও (`sort`)।

 let arr =[5,1,3,2,4];
 let ascendinn =arr.sort((a,b)=>{
  return a-b;
 })
 //console.log(ascendinn);
console.log(arr.length);

 // using for loop 
 for (let i = 0; i < arr.length; i++) {
  for (let j = i+1; j < arr.length; j++) {
    if(arr[i]>arr[j]){
      let temp =arr[i]
      arr[i]=arr[j]
      arr[j]=temp
    } 
  }
 }
console.log(arr);


//9. একই array descending order এ সাজাও।

let arr =[5,1,3,2,4];
let desendingOrder =arr.sort((a,b)=>{
  return b-a;
})
console.log(arr);
//using for loog
for (let i = 0; i < arr.length; i++) {
  for (let j = i+1; j < arr.length; j++) {
    if(arr[i]<arr[j]){
      let temp =arr[i]
      arr[i]=arr[j]
      arr[j]=temp
    } 
  }
 }
console.log(arr);

//10. `[10,20,30,40]` array এর সব element এর যোগফল বের করো (`reduce` ব্যবহার করে)।

let arr = [10,20,30,40];
let sum =arr.reduce((currentValue,accumulator)=>{
 return currentValue + accumulator;
},0)
console.log(sum);



//11. একটা array এর average মান বের করো।

let arr = [10,10,10,10,10];
let avarage = arr.reduce((currentValue, accumulator) => {  
    return  currentValue + accumulator;;
}, 0);
let summAverage =avarage/arr.length;
console.log(summAverage);

//### 4. Real-Life Mini Tasks


//12. একটা array আছে `[‘apple’, ‘banana’, ‘mango’, ‘apple’]` – duplicate element বাদ দিয়ে unique item এর নতুন array বানাও।

let arr= ['apple', 'banana', 'mango', 'apple'];

let uniwueArray=[...new Set(arr)]
console.log(uniwueArray);

// using filter
let uniques=arr.filter((value,index,self)=>{
return self.indexOf(value)===index;
})
console.log(uniques);


//13. একটা array থেকে শুধুমাত্র string element গুলো রাখো, number বাদ দাও।

let arr =['sukanto','raju','dip',20,3,45];
let str = arr.filter((value)=>{
if (typeof value==='string') {
  return value
}
})
console.log(str);


//14. একটা array থেকে ৫ এর গুণিতকগুলো বের করো।

let arr = [5, 12, 15, 20, 22, 25, 30];

let result = arr.filter((value)=>{
  if (value%5==0) {
    return value;
  }
})
console.log(result);


//একটা shopping cart array বানাও (price গুলো number আকারে থাকবে) এবং total price বের করো।

let shoppingCart = [100, 200, 300, 100, 500];

let totalPrice =shoppingCart.reduce((accumulator,currentValue)=>{
        return currentValue+accumulator;
},0)
console.log(totalPrice);


//16. একটা array তে name গুলা আছে, প্রতিটা নাম capitalized আকারে রিটার্ন করো।

let names = ["sukanto", "rahim", "karim", "mashud"];
let capatalized = names.map((cueelement)=>{
return cueelement.charAt(0).toUpperCase()+cueelement.slice(1)
})
console.log(capatalized);


//17. একটা sentence (“I love JavaScript”) কে split করে array বানাও এবং আবার join করে একত্র করো।
 let str =  'love JavaScript';
let arr =str.split('')
let join = arr.join('')
console.log(join);


//18. `[1, 2, [3, 4, [5]]]` এর মতো nested array কে একদম flat করে দাও (flat method ব্যবহার করে)।

let arr = [1, 2, [3, 4, [5]]];
let fltarr =arr.flat(Infinity);
console.log(fltarr);


//19. একটা array থেকে random element pick করো।

let arr = [10, 20, 30, 40, 50];

let randomindex=Math.floor(Math.random()*arr.length)
let randomNumber =arr[randomindex]
console.log(randomNumber);



//20. একটা array এর সব element কে একসাথে string আকারে join করো।
let arr = [1, 2, 3, 4, 5];
let joinarr = arr.join('')
console.log(joinarr);

*/