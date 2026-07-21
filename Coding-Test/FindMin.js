

function FindMin(arr1,arr2){
    arr1.sort((a,b)=>a-b);
    arr2.sort((a,b)=>a-b);

    let i=0,j=0,
    minDiff=Number.MAX_VALUE,
    minPair=[];

    while(i<arr1.length && j<arr2.length){
        let diff=Math.abs(arr1[i]-arr2[j]);
        if(diff<minDiff){
            minDiff=diff;
            minPair=[arr1[i],arr2[j]];
        }
        if(arr1[i]<arr2[j]){
            i++;
        } else if(arr1[i]>arr2[j]){
            j++;
        }
        else {
            return [arr1[i],arr2[j]];
        }
    }
    return minPair;
}

let arr1=[1,3,15,11,2];
let arr2=[23,127,235,19,8];

console.log(FindMin(arr1,arr2));


