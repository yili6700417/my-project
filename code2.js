const findPairNum = (arr, k) => {
    let result = [];
    arr.reduce( (res, cur) => {
        res[cur] = (res[cur] || 0 ) + 1;
        let len = res[k-cur];
        if(k === 2 *cur) len--;
        for(let i=0; i<len; i++) {
            result.push([k-cur, cur]);
        }
        return res;
    }, {})
    return `count = ${result.length} \n obj = ${result}`; 
}

console.log( findPairNum( [1, 5, 7, -1], 6) );
console.log( findPairNum( [1, 5, 7, -1, 5], 6) );
console.log( findPairNum( [1, 1, 1, 1], 2) );
console.log( findPairNum( [10, 12, 10, 15, -1, 7, 6, 5, 4, 2, 1, 1, 1], 11));