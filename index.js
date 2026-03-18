
// 1  رقم
const { readFileSync } = require("fs");
const path = require ("path");
console.log (path.format(path.parse(__filename)))
console.log (path.format(path.parse(__dirname)));
// حل اخر رقم 1
function logPaths() {
    const info = {
        File: __filename, 
        Dir: __dirname
    };
    
    console.log(info);
}
logPaths();


// 2رقم 
console.log (path.basename(__filename));


// 3 رقم 
const pathObj = { 
    dir: "/folder", 
    name: "app", 
    ext: ".js" 
};
console.log(path.format(pathObj));


// 4رقم 
console.log (path.extname(__filename));


// 5 رقم 
function getDetails(filePath) {
    const extension = path.extname(filePath); 
    const fileName = path.basename(filePath, extension); 

    return {
        Name: fileName,
        Ext: extension
    };
}
const result = getDetails("/home/app/main.js");
console.log(result);


// 6 رقم 
console.log(path.isAbsolute(__filename));



// 7رقم 
console.log (path.join("src","components","App.js"))
// 7  حل اخر 
function getJoinedPath(p1, p2, p3) {
    return path.join(p1, p2, p3);
}
console.log(getJoinedPath("src", "components", "App.js"));


// 8رقم 
function PathAbsolute(relativePath) {
    return path.resolve(relativePath)
}
console.log(PathAbsolute("./index.js"));



// 9 رقم 
console.log (path.join("/folder1","/folder2","/file.txt"))


// 10 رقم 
const fs = require("fs");
const fille = "file.txt";
fs.unlink(fille,(err)=>{
    if (err){
        console.log ({err});   
    }
    else console.log("the file.txt is deleted");
    
});



// 11 رقم 
const fs = require("fs");
function createFolder(folderName) {
    fs.mkdirSync(folderName); 
    return "Success"; 
}
console.log(createFolder("./my-new-folder"));


// 12 رقم 
const EventEmitter= require("events")
const myevent = new EventEmitter();
myevent.on ("login", () => {
    console.log("welcom event trigger") 
});
myevent.emit ("login"); 


// 13 رقم 
emitter.on("login", (username) => {
    console.log(`User logged in: ${username}`);
});
emitter.emit("login", "Ahmed");


// 14 رقم 
const fs = require("fs");
const path = require("path")

const file = path.resolve("./file.txt");
const data= fs.readFileSync (
    file,
    {
        encoding: "utf-8",
        flag: "r"
    },
);
console.log ("the file content => ",data);


// 15 رقم 
const fs = require("fs");
fs.writeFile("./async.txt", "Async save", (err) => {
    if (err) {
        console.log(err);
    } else {
        console.log("Async saved!");
    }
});


// 16 رقم
const fs = require("fs");

function checkExists(path) {
    try {
        fs.accessSync(path); 
        return true;         
    } catch (err) {
        return false;        
    }
}
console.log (checkExists("./new-file.txt"));


// 17 رقم
const os = require ("os");
const myPlatform = os.platform();
const myArch = os.arch();
const systemInfo = {
    Platform: myPlatform,
    Arch: myArch
};
console.log(systemInfo);


// bonus
// examble 1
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

// examble 2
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












































