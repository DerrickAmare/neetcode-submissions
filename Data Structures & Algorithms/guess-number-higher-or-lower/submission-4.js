/**
 * Forward declaration of guess API.
 * @param {number} n
 * @param {number} num   your guess
 * @return 	     -1 if num is higher than the picked number
 *			      1 if num is lower than the picked number
 *               otherwise return 0
 */
//  function guess(num) {

//     if (num > n) {
//         return -1;
//     } else if ( num < n ) {
//         return 1;

//     } else {
//         return n;
//     }
    
//  }
 

class Solution {
    /**
     * @param {number} n
     * @return {number}
     */
    guessNumber(n) {
        let low = 1;
        let high = n;

        while (low <= high) {
            let mid =  Math.floor(( high + low ) / 2);
            let x = guess(mid);

            if (x === 1) {
                low = mid + 1;
            } else if (x === -1) {
                high = mid - 1;
            } else {
                return mid;
            }

        }
     }
}
