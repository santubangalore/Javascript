

function FindFrequency(array){

}


const numArray = [3,3,2,5,6,5,6,3,2,1,5,6,7,8,9,3,2,1];

const frequencyCountObj={};

frequencyCountObj["key"]="value";


for (const num of numArray) {
    frequencyCountObj[num] = frequencyCountObj[num] ? frequencyCountObj[num] + 1 : 1;
}

console.log(frequencyCountObj);