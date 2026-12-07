function isAnagram(case1,case2){

    let anag1 = case1.trim().toLowerCase().split("").sort().join("");
    console.log(anag1);
    let anag2 = case2.trim().toLowerCase().split("").sort().join("");
    console.log(anag2);
    
    if(anag1 === anag2)
        return true;
    else 
        return false;
}
console.log(isAnagram("listen","silent"));