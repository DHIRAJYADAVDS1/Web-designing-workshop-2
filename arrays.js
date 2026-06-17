function fun(ele) {
    if(ele%2==0) {
        return true;
    }
    else {
        return false;
    }

}
let arr = [1,2,3,4,5,6];
arr=arr.filter(fun);
console.log(arr);