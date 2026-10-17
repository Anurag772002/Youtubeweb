console.log("Hello World");
//Arthmatic Operator
// let a = 2
// let b = 10
// // 10^2 = 100
// let add = a+b
// let sub = a-b
// let mul = a*b
// let div = a/b
// let rem = b%a
// let power = b**a

// a = a+5 // 7
// a+=5 // 12
// a-=5 // 7
// a/=7 // 1
// a*=5
// a**=2
// console.log(a);

// console.log("The Ans",add,sub,mul,div,rem,power);

//Relational Operator
// >= <= > <
// 5>7  => Boolean Result
// console.log(5>7);
// console.log(5>=5);

// // null ==  0
// // undefined == NaN

// // 0 -0 NaN number  
// console.log(typeof 0);

// //           (0,0)  <-x
// // ........................
// //                  0m/s
// console.log(typeof -0);
// console.log(typeof NaN);
// //  0  1     2    5   7 
// // [as dsad sad  aff ff]
// // ad=NaN
// // 5===5
// // 7==7
// // NaN === NaN  
// // console.log(null==null);
// // console.log(NaN==NaN);

// console.log(typeof null);

    
//Logical Operator

// && || ~ ?? !!
//  a   &&  b   
// true  false   =  false  
// false true  = false 
// true  true = true 
// false false = false 
// statement1 && stat2 && stat3 && sta4
// a   ||  b
// true   true   = true 
// false  false  = false 
// true   false  = true 
// false  true  =  true
// ~true => false 
// ~false => true
// !true = false 
// !false = true
// false 0 "" 
// let a = ""
// let b = "If dont work then TS"
// let ans = a || b
// console.log(ans);
// console.log(!!b);


//Bitwise Operator
// & | ~ >> <<
// 5 ->  101
// 7 -> |111
//       101 => 5 
//       111 => 7
// console.log(5|7);
// // ~5 => 010
// console.log(~5);
// // 15 = 11111
//        console.log(15<<1);
       
// 15 =>
//Equality Opertor
// == => abstract equaltiy 
// the types are same
// then this wll call === 
// types are not same  
// they will perform type coercion 
// === => strict  
// take the values 
// either the types are same
// it will check the values  
// either the types are not same
// false  
// console.log(5==undefined);

//Nullish Colesensce Operator Double bang operator
//Condtionals

// let user = "abc@1234"
// let type = "login"
// if (type=="login") {
//     if (user=="abc@123") {
//        console.log("Welcome to the Game");
//     }else{
//        console.log("Sorry wrong credentials");
//     }   
// }else{
//     console.log("Please signup");
// }

///Hotstar
// Hostar => discovery 
let isUser = ""
if (isUser=="General") {
   console.log("Basic and Free Shows are Available");
} else if (isUser == "Premium") {
    console.log("You can watch all the premium shows of hotstar");
} else if(isUser == "PremiumPlus") {
       console.log("Access of Premium Feature of Hotstar and also have a access of premium feature of Other OTT");
} else {
       console.log("Something Wrong There");
}

//Loops For while do while and some questions

//for(condition1 ; condition 2 ; condition 3)
// for(func1(),func2();func3())
// condition1 => condition2 => work => condition3
// condition2 => work => condition3 
// for(let i = 1 ; i<=10 ; i = i+1)
// console.log(i);


// 1 2 3 4 5
// sum = 1
// let sum = 0;
// for(let i = 1;i<=5;i = i+1)
//       sum = sum+i 

// console.log(sum);

// let bear1 = "BOB"
// let bear2 = "BUK"
// let bear1_weight = 70
// let bear2_weight = 14 
// let year = 0;
// while(true){
//     //logic
//     if (bear2_weight>bear1_weight) {
//        break
//     }   
//     year++
//     bear1_weight = 2*bear1_weight
//     bear2_weight = 3*bear2_weight
// }

// console.log(year);

let arr = [2,7,11,15] 
let target = 9
let i = 0;
let j = arr.length-1
while (i<j) {
    let sum = arr[i]+arr[j];
    if (sum==target) {
       console.log(arr[i],arr[j]);
       break
    }else if (sum>target) {
       j--;
    } else{
       i++;
    }
}


do{
       console.log("Hey There");
} while (false);