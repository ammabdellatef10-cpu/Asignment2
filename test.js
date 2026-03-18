// const fs = require("fs");
// const path = require("path")

// const file = path.resolve("./file.txt");
// const data= readFileSync (
//     file,
//     {
//         encoding: "utf-8",
//         flag: "r"
//     },
// )
// console.log ("the file content => ",data)

// const fs = require("fs");
// const path = require("path");

// const file = path.resolve("./notes.txt"); // غيرت الاسم لـ notes حسب المثال

// const data = fs.readFileSync(file, {
//     encoding: "utf-8",
//     flag: "r"
// });

// // التعديل هنا عشان يطبع الجملة اللي طالبها بالظبط
// console.log("the file content =>", data);

function solveExample1() {
    let arr = [2, 3, 4, 7, 11];
    let k = 5;
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] <= k) {
            k++;
        }
    }

    console.log("result", k); 
}

solveExample1()


function solveExample2() {
    let arr = [1, 2, 3, 4];
    let k = 2;

    for (let i = 0; i < arr.length; i++) {
        if (arr[i] <= k) {
            k++;
        }
    }

    console.log("result", k);
}

solveExample2()







