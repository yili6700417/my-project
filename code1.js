const findPairNum = (arr, k) => {
    let result = 0;
    arr.reduce( (res, cur) => {
        res[cur] = (res[cur] || 0 ) + 1;
        len= ( res[k-cur] || 0 );
        if(k === 2*cur) len--;
        for(let i=0; i<len; i++) console.log(`[ ${k-cur}, ${cur} ]`);
        result += len;
        return res;
    }, {})
    return result; 
}

console.log( findPairNum( [1, 5, 7, -1], 6) );
console.log( findPairNum( [1, 5, 7, -1, 5], 6) );
console.log( findPairNum( [1, 1, 1, 1], 2) );
console.log( findPairNum( [10, 12, 10, 15, -1, 7, 6, 5, 4, 2, 1, 1, 1], 11));