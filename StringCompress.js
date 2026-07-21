function compressString(str) { 
    let len=0;
    let i = 0;
    while( i < str.length) {
        let currentChar = str[i];
        str[len++] = currentChar;

        let count = 0;
        while (i  < str.length && currentChar === str[i ]) {
            count++;
            i++;
        }
        if(count > 1) {
           countStr= count.toString().split('');
           for (let ch of countStr) {
               str[len++] = ch;
            }
        }
    }
    return len;
}

console.log(compressString("aaabbbcc")); // Output: "a3b3c2"    
