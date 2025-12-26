// // const heart=document.queryselector('.heart');
// //     heart.addeventlistener('click',()=>{
// //     heart.style.background=heart.style.background==='pink' ;
// // heart.style.transition="0.3s";

// // });
// let marks=89;
// if(marks>=95){

//     console.log("grade a")
// }
// else if(marks>=75){
// console.log("grade b")

// }
// else if(marks>=50){
// console.log("grade c")

// }
// else{
// console.log("fail")

// }
// let a=15;
// if(a>60){

//     console.log("no is grater")
// }
// else{

//     console.log("no is small")
// }
// let age=20;
// if(age=18){

//     console.log("person is adult")
// }
// else{

//     console.log("person is child")
// }
// let num=4;
// if(num>0){
// if(num%2==0){

// console.log("no is even");
// }
// else{

//     console.log("no is odd");
// }
    
// }
// else{

//     console.log("no is negativ");
// }
// let age1=20;
// if(age1>=18){

//     if(age1>56){

//         console.log("person is seinour citizin")
//     }
//     else{

//         console.log("person is adult")
//     }
// }
// else{

//     console.log("person is child");
// }
// //loops:  loops allow    us to repeat a block of code multiple times...
// //for,while,do while,for.....in loop,for...of loop
// //for(intialistion,stopping condition,increment/decrement){
// //print
// // };
// //intialisation;
// //while(condition){
// //print
// //incement/decrement
// // };

// //intialisation;
// //do{
// //print
// //increment/decrement

// // }while(conditon);
// // ye ek bar to chlta hi hai

// for(let i=0;i<=100;i++){
// console.log(i);

// }
// let i=50;
// while(i>0){

//     console.log(i);
//     i--
// }
// leti=1;
// do{

//  console.log(i);
//  i++
// }while(i<20);

// for(let i=2;i<=20;i+=2){
// console.log(i);

// }

// for(let i=1;i<=20;i+=2){

//     console.log(i);
// }

// for(let i=1;i<=10;i++){

//     console.log("5x",i,"=",5*i);

// }

// //1:print numbers from 1 to 50 using a for loop

// for(let i=1;i<=50;i++){

//     console.log(i);
// }
// //2: using a while loop ,print number from 5 to 1 (revers)

//  let l=5;
//  while(l>=1){

//    console.log(l);
//     l--
//  };

// //3: using a do while loop,print "hello" 5 times

//  let m=1;
// do{

//     console.log( "hello");
//     m++;
// }while(m<=5);

// //4:print the first 10 even number using a for loop

//  for(i=2;i<=20;i+=2){

//     console.log(i);
// }
// //5: using a while loop print the table of 3

// let k=1;
//  while(k<=10){

//   console.log("3 x" ,k, "=" +(3*k));
//   k++
// };
 
//  for(let i=1;i<=50;i++){
//     if(i%4===0){
//        console.log(i);
//    }
//  }
//  //print 1 to 100 all tje even numbers sum

// //  let b=1;
// //  let add=0;
// //  while(b<=100){

// //     if(b%2===0){

// //         add+=b;
// //     }
// //     b++
// //  }
// //  console.log(add);

// // let c=10;
// // do{

// //     console.log(c);
// //     c--
// // }while(c>=-6);

// //using a whille loop, keep dividing a number by 2 until it becomes less than 1 and count how many division were done


// let d=32;
// let ad=0;
// while(d>=1){

//     d=d/2;
//     ad++;

// }
// console.log(d);

// //3:

// // let sum=0;
// // for(let i=1;i<=100;i++){

// //     if(i%5!==0){

// //         sum=sum+i;
// //     }
// // }
// // console.log(sum);

//  //5:
// //  let sum5=0;
// //  let j=1;
// //  do{
// //     sum5=sum+j;

// //    console.log(j)
// //    j++;

// //   }while(sum5<=100);
// //  console.log(sum5);

//  //6:

// //  let number=48251;
// //  while(number>0){
// //      let dig=number%10;
// //  if(dig%2===0){

// //   console.log(dig);
// //  }

// //  }

//   //7:

// //   for(let i=1;i<=200;i++){

// //     if(i%9===0){

// //         console.log(i);
// //     }
// //   }

//   //8:

// //   let P=1;
// //   do{

// //     console.log("welcome");
// //     P++;
// //   }while(P<=7);

// //collection of words=String
// //string is a sequence of charecter write in ``,''."";


//   let name=`komal`;
//   let myname='komal';
//   let ourname="komal";
//   console.log(name);
//   console.log(myname);

//   console.log(ourname);

//   let age2=23;
//   let yourname="komal";
//   console.log("my age is",age2,"yourname");
//   console.log(`my name is ${yourname} and my age is ${age2}`);

//   //to find the length of the string we use variable.length

//   let str="hello i am komal from groot";
//   console.log(str.length);

//   //to convert the string in uppercase 

//   let capital="javascript";
//   console.log(capital.toUpperCase());

//   //to convert the string in lowercase

//   let small="GROOT";
//   console.log(small.toLowerCase());

//   //place of the letter find by indexof


//   let index="javascript";
//   console.log(index.lastIndexOf("a"));

//   //peace of the string we use slice 

//   let slic="hello komal";
//   console.log(slic.slice(0,7));

//   //same as slice function

//   let stri="web designing";
//   console.log(stri.substring(0,9));


//   //replace the word 

//   let replc="hello i am komal from groot";
//   console.log(replc.replace("groot","german"));



//   //remove the vacant which is in starting and ending


//   let trm="  hello     ";
//   console.log(trm.length);
//   console.log(trm.trim());
   
//   //nasted function

// //   function outer(){


// //     console.log("outer");
// //     function inner(){

// //         console.log("inner");
// //     }
// //     inner();
// //   }
// //   outer();


// //   function outer(){
// // return function(){


// //     console.log("i am new");
// // }
// //   }
// //   outer();
// //   let x=outer();
// //   x();


// //  // IIFE (immediately invoek function expression)
// //  //esi time function call krne lag jayega 


// //  (function(){

// //     console.log("i am iife");
// //  })();


//  //pure function=in block of function use only internal variable

// //  function double(x){

// //     return x*2;
// //  }
// //  double(4);
  
// // // impure function=when we use the esternal data in function 

// // let count=0;
// // function increase(){

// //     count++;
// //     return count;
// // }
// // increase();

// function tosecond(min){

//     return min*60;

// }
// console.log(tosecond(5));

// function calculater(a,b,opreater){

//     if(opreater==="add") return a+b;
//     if(opreater==="sub")return a-b;
//     if(opreater==="multi")return a*b;;
//     if(opreater==="div")return a/b;
//     return "invalid opreater";
// }
// console.log(calculater(18,5,"multi"));


// //1:Write a function to check if a number is even or odd.

// //2:Write a function that returns the cube of a number.

// //3:Write a function to calculate the area of a circle.


// //4:Write a function to calculate simple interest.


// //1:  
// function even(a){

//     if(a%2==0){

//         return "even";
//     }else{

//         return "odd";
//     }
// }
// console.log(even(4));


// //2:
// function cube(a){

//     return a*a*a;

// }
// console.log(cube(4));

// //3:
// function area(r){

//     let pi=3.14;
//     return pi*r*r;
    
// }console.log(area(4));

// //4:
// function simpleintrest(p,r,t){

//     return (p*r*t)/100;
// }console.log(simpleintrest(2,3,4));

// //1:

// function factorial(n){

//     let fact=1;
//     for(let i=1;i<=n;i++){

//         fact *=i;
//     }
//     return fact;
// }
// console.log(factorial(2));


// //2:write a function to print the table of any number

// function printtable(num){

// for(let i=1;i<=10;i++){

//     console.log(num*i);
// }

// }

// //3:write a function to find the greatest of three numbers

// function greatestofthree(a,b,c){

//     if(a>=b&&a>=c){

//         return a;
//     }else if(b>=a&&b>=c){

//         return b;
//     }else{

//         return c;
//     }
// }
// console.log(greatestofthree(12,23,45));

// //4:create a function that returns the remainder of two numbers

// function getremainder(a,b){

//     if(b===0){

//         // return "cannot divide by zero";
//     }
//     return a%b;
// }
// console.log(getremainder(15,4));


// //5: create a function to greet a person by name

// function greet(name){

//     return (" hello" +name);
// }
// console.log(greet("komal"));



//  function table(num){


//     for(let i=1;i<=10;i++){

//         console.log(num +"x" ,i,"="+(num*i));
//     }
//  }
//  table(3);



//  function changemode(mode)
// {

//     if(mode==="dark"){

//         console.log("dark mode active")
//     }else{

//         console.log("light mode active")
//     }
// }
// changemode("dark");

// function payment(status){

//     if(status==="success"){

//         console.log("payment succesfully")
//     }else{

//         console.log("payment failed")
//     }
// }
// payment("success");

// function login(status){

//     if(status==="success"){

//         console.log("wlecome back")
//     }else{

//         console.log("login sucessfully")
//     }
// }
// login("success");

// // variable kya krta hai data store krta hai
// //let,var,const


// let umar=23;
// let nam="komal";

// //same datatype strored in a single variable=array
// //an array is a special variable that can store the multiple value in a single place


// let mark=[22,23,24,25,26,27];
// console.log(mark[1]);
// console.log(mark[3]);
// console.log(mark[4]);

// let fruits=["mango","banana","apple","grapes","pineapple"];
// console.log(fruits[2]);
// console.log(fruits);

// //commen array methods

// //push()=add the element tn the last of the array

//  let arr=[1,2,3,4,5];
//  console.log(arr);
// arr.push(6);
//  console.log(arr);

// //pop()=remove from last
// // let arr=[1,2,3,4,5,6,7];
// arr.pop();
// console.log(arr);

// //unshift()=add to start of the array

// arr.unshift(0);
// console.log(arr);

// //shift()=remove from starting of the array
// arr.shift();
// console.log(arr);
// console.log(arr.length);


// let colors=["red","blue","black","white"];
// for(i=0;i<colors.length;i++){

//     console.log(colors[i]);
// }

// //for of loop
// //used to loop throught values of array,string,or iterable

// let colours=["red","blue","black","white"];
// for(let c of colours){

//     console.log(c);
// }

// //for in loop=used to loop throught keys/indexes of an object of array 
// //in array=it gives the indexing of the array
// //in object it gives the key of the object

// // let color=["red","blue","black","white"];
// // for(let c in color){

// //     console.log(c);
// // }

// let person={

//     name:"komal",
//     age:23,
//     hasid:true
// }
// console.log(person);
// for(let key in person){

//     console.log(key,person[key]);
// }

// //for of loop
// //work=array,string,iterable
// //return=value
// //use case =when you need value

// //for in loop
// //works=object,array
// //return=key,index
// //use case=when you need key or object properties





// // 1. Print all elements of an array

// // ✔ We loop through the array from start to end
// // ✔ Print each value one-by-one
// // ✔ Purpose: Understand how to access array elements

// // ✅ 2. Sum of all elements

// // ✔ Add each number to a variable sum
// // ✔ Loop continues until all numbers are added
// // ✔ Purpose: Learn how to accumulate values in an array

// // ✅ 3. Largest number

// // ✔ Start with first value as max
// // ✔ Compare each number with max
// // ✔ If any number is bigger → update max
// // ✔ Purpose: Learn comparison and updating logic

// // ✅ 4. Smallest number

// // ✔ Same as largest
// // ✔ But check if number is smaller than min
// // ✔ Update min when a smaller value is found

// // ✅ 5. Print even numbers

// // ✔ Check each number using num % 2 === 0
// // ✔ If remainder is 0 → even
// // ✔ Print only even values

// // ✅ 6. Print odd numbers

// // ✔ Check using num % 2 !== 0
// // ✔ If not divisible by 2 → odd
// // ✔ Print only odd values

// // ✅ 7. Count elements without using length

// // ✔ Create a counter variable
// // ✔ Every time loop runs → increase counter (count++)
// // ✔ Finally print count
// // ✔ Purpose: Understand how .length actually works

// // ✅ 8. Reverse an array without reverse()

// // ✔ Start from the last element of array
// // ✔ Push each element into new array
// // ✔ Finally you get a reversed version
// // ✔ Purpose: Learn backward looping


// //1:
// // let arr1=[1,23,34,45,56];
// // for(let i=0;i<arr1.length;i++){

// //     console.log(arr1[i])
// // }


// //2:

// // let arr1=[3,4,5,6];
// // let sum=0;
// // for(let num of arr){

// //     sum+=num;
// // }
// // console.log(sum)


// //3:
// // let arr1=[2,4,6,89,,10];
// // let max=arr1[0];
// // for(let num of arr1){

// //     if(num>max){

// //         max=num
// //     }
// // }
// // console.log(max);

// //4:

// // let arr1=[2,4,6,89,,10];
// // let min=arr1[0];
// // for(let num of arr1){

// //     if(num<min){

// //         max=num
// //     }
// // }
// // console.log(min);



// //5:

// // let arr1=[2,4,5,6,7,8];
// // for(let num of arr1){

// //     if(num%2===0){

// //         console.log(num)
// //     }
// // }

// //6:

// // let arr1=[2,4,5,6,7,8];
// // for(let num of arr1){

// //     if(num%2!==0){

// //         console.log(num)
// //     }
// // }


// //7:

// // let arr1=[23,34,45,56];
// // let count=0;
// // for(let num of arr1){

// //     count++
// // }
// // console.log(count);

// let arr1=[2,3,4,5,6];
// let rev=[];
// for(let i=arr1.length-1;i>=0;i--){

//     rev.push(arr1[i])
// }
// console.log(rev);


// //merge 2 aaray

// let a1=[2,3,4,5];
// let b1=[6,7,8,9];
// let merge=[];
// for(let x of a1)
//     merge.push(x);
// for(let y of b1)
//     merge.push(y);
// console.log(merge);


// // let arr2=["apple","mango","banana","orange"];
// // let item="orange";
// // let found=true;
// // for(let r of arr2){

// //     if(r===item){

// //         found=true;
// //     }
// // }
// // console.log(found  "found":"not found");


// let arr6=[1,2,3,4,5,6,7,8,4,8,6,];
// let target=8;
// let count=0;
// for(let t of arr6){

//     if(t===target){
//         count++
//     }
// }
// console.log(count);


// //object=an object is a collection of key value pairs  it stored data in a structured way

// //to creat a object

// const person1={

// name:"komal",
// age:23,
// city:"jaipur"

// }
// //to print a object
// console.log(person1);

// //to print a particuler value of a object
// console.log(person1.age);

// //to add a key in a object
//  person1.education="bsc";

//  //to update a object
//  person1.age=24;

//  //to delete a object
//  delete person1.city;

//  console.log(person1);

//  //name,age,city=key properties
//  //komal,23,jaipur=value

// //multipal datatype stores in a one place

// //for in loop
// for(let key in person1){

//     console.log(key,person1[key]);
// }

// //nested object
// const user={

//     myname:"komal kumawat",
//     phone:9166320235,
//     address:{
//         city:"jaipur",
//         pincode:302020,
//     }
// };
// console.log(user.address.pincode)

// let user1={
// profile:{

//     username:"komal@177",
//     age:23.

// }

// };
// console.log(user1.profile.age);
// user1.profile.age=25;
// user1.profile.fullname="komal";
// console.log(user1);


// let car={

//     company:"hero",
//     engine:{

//         model:1230,
//         color:"black",

//     }
// };
// console.log(car.engine);
// for(let key in car.engine){

//     console.log(key);
// }


//DOM(document object model)=>is a browser javascript frindly tree represntation
//of your html page 
//html tag is a node you can read and change with javascript(html ki help se read bhi kar skte ho or chenge bhi)
//to link the id with js =getElementByID

//to link the class with js=getElementByClassName

//to link for any but one thing=querySelector

//to link the all the things=querySelectorALL

//querySelector /querySelectorAll=>accept CSS selector


//textcontent=>to change the html text

//innerHTML=>new text insert

//to change in css
//elementname.style.color='blue'



//to access the element

//  const t=document.getElementById('title');
//  const box=document.getElementById('box');
//  // const text=document.getElementsByClassName('text')[0];
// const text=document.querySelector(".text");
//  const info=document.querySelectorAll(".info");
// t.textContent='welcome';
//  t.style.color='green';
//  t.style.backgroundColor='blue';
//  t.style.fontSize='80px';

// // //box.innerHTML="<p> new bold text</p>";
//  text.textContent="update text";
//  text.style.color='brown';
//  info.textContent="komal"

// //appendChild=>ek div k andr kisi chij ko add krna

 const p=document.createElement("p");
 p.textContent="new text";
 document.getElementById("box").appendChild(p);


// //addEventListener
//  const btn=document.getElementById("btn");
// btn.addEventListener("click" ,()=>{
//     alert("button clicked");
//  })


 //to access the attribute=getAttribute
 //to add the link setAttribute




const link=document.getElementById("link");
console.dir(link);

 const value=link.getAttribute("href");
 console.dir(value);
 const Link=document.getElementById("Link");
Link.setAttribute("href", "http://youtube.com")
 console.dir(Link);

 //classlist=add,remove,toggle
 Link.removeAttribute("href");

 const para=document.getElementById("para");
 const addbtn=document.getElementById("add");
 const removebtn=document.getElementById("remove");
 const togglebtn=document.getElementById("toggle");
 addbtn.addEventListener("click",() =>{

    para.classList.add("high")
});
 removebtn.addEventListener("click",() =>{

    para.classList.remove("high;")
 });
 togglebtn.addEventListener("click",()=>{

   para.classList.toggle("high");


});


document.getElementById("addp").addEventListener("click",()=>{

    const p=document.createElement("p");
    p.textContent="new paragraph";
    document.getElementById("box1").appendChild(p);
});



// --------------------------------------------------------
document.addEventListener("DOMContentLoaded", () => {
    const textBox = document.getElementById("textBox");
    const result = document.getElementById("result");

     const upperBtn = document.getElementById("upperBtn");
    const lowerBtn = document.getElementById("lowerBtn");
   const lengthBtn = document.getElementById("lengthBtn");
    const wordBtn = document.getElementById("wordBtn");

   upperBtn.addEventListener("click", () => {
       textBox.value = textBox.value.toUpperCase();
   });

   lowerBtn.addEventListener("click", () => {
       textBox.value = textBox.value.toLowerCase();
    });

   lengthBtn.addEventListener("click", () => {
       result.innerText = "Text Length: " + textBox.value.length;
  });

  wordBtn.addEventListener("click", () => {
      const text = textBox.value.trim();
      const words = text === "" ? 0 : text.split(/\s+/).length;
       result.innerText = "Word Count: " + words;
     });
 });


//-------------------------------------------------------------------------

//1 event=click
const btn=document.getElementById("btn");
btn.addEventListener("click",()=>{

   alert("button id clicked");
});
document.getElementById("parent").addEventListener("click",()=>{

   alert("parent is clicked");
});
document.getElementById("child").addEventListener("click",()=>{

   alert("child is clicked");
});


 
