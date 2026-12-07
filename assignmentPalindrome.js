function isPalindrome(){
let original = "tet"
let reversed = ""; 

    for(i=original.length;i>=0;i--)
    {
        reversed = reversed+original.charAt(i);
    }
    console.log("the reverse string is:", reversed);
    if(original === reversed)
    {
        return true;
    }
    else
    {
        return false;
        
    }
}

console.log(isPalindrome());