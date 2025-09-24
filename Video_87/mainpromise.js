const fs = require("fs")
// const fs = require("fs/promises")
 
console.log("starting")
// fs.writeFileSync("harry.txt", "Harry is a good boy")

fs.writeFile("prashant2.txt", "Prashant is a good boy2", ()=>{
    console.log("done")
    fs.readFile("prashant2.txt", (error, data)=>{
        console.log(error, data.toString())
    })
})

fs.appendFile("prashant.txt", "prashantrobo", (e, d)=>{
    console.log(d)
})

console.log("ending")