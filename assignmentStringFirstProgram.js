function findlastword(message){
    
    let str = message.split(" ");
    
    console.log("the length of the words are", str.length);
    console.log("the last word of the sentence is ", str[str.length -1]);

}

findlastword("Hello World");