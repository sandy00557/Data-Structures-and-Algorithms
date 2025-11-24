function factorial(num){
    if(num===1) return 1; //without this base case it will go infinite
    return num*factorial(num-1); //if we write num*factorial(num) it will go infinite
}