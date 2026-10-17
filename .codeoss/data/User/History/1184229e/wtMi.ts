// function Greet(data:string | number){
//     return data.toLowerCase()
// }

// interface User {
//   name: string;
//   profile?: {
//     age: number;
//   };
// }

// function printUserAge(user: User) {
//   console.log(user.profile.age);
// }

function main(a:number,b:number,c:"add"|"concat"){
    if (c=='add') {
        return a+b
    }
    return ""+a+b;
}

let ans:string = main(5,6,"add") as string
console.log(ans);
