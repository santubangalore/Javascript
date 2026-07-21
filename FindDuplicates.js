

function FindDuplicates(arr) {
     const seen = new Set();
     const duplicates = new Set(); // U
     
     for (const num of arr) {
         if (seen.has(num)) {
             duplicates.add(num);
         } else {
             seen.add(num);
         }
        }
     return Array.from(duplicates);
}


console.log(FindDuplicates([1,2,3,4,5,6,7,8,9,1,2,3,4]));

