// questionn 1


let str="Hello world"
console.log(str.length)


// question 2

let str1="Hello word"

let newstr=str1.slice(6,10)
console.log(newstr)


// question 3

let sentence="The cat is sleeping"

if(sentence.includes("cat")){
    console.log(true)
}
else{
    console.log(false)
}


// question 4

let sentence1="The cat is sleeping"

let newsentences=sentence1.indexOf("sleeping")
console.log(newsentences)

if(newsentences !== -1){
    sentence1=sentence1.slice(0,newsentences) + "sleep" +
    sentence1.slice(sentence1,0)
}
console.log(sentence1)


// chapter 2


// question 1

let text="javascript"

let newtext=text.slice(0,3)

console.log(newtext)

// question 2

let text1="programming"

let newtext2=text1.charAt(text1.length-1)

 console.log(newtext2)


//  chapter next

// question 1

let num=Math.round(7.8343)

console.log(num)

// question 2

let num2=Math.floor(5.9)

console.log(num2)

// question 3

let num3=Math.ceil(4.2)

console.log(num3)


// next chapter

// question 1

let number=Math.random()

console.log(number)


// question 2

let number1=Math.floor(Math.random() * 10) +1

console.log(number1)


// question 3

let number4="12.432"

console.log(parseFloat(number4))


// question 4

let number5="100"

console.log(parseInt(number5))

// question  5

let number6="3.141"

console.log(parseFloat(number6))


// nest chapter

// question 1

let newnum=12.43

let newnum1=newnum.toString()

console.log(newnum1)


// question 2

let newnum2=Number("45.67")

console.log(newnum2)



// question 3


let num7=1.5933
let num8=num7.toFixed(2)
console.log(num8)


// question 4

let num5=5.678934534535

let num6=num5.toFixed(4)