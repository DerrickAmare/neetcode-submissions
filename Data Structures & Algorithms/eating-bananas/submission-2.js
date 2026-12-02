class Solution {
    /**
     * @param {number[]} piles
     * @param {number} h
     * @return {number}
     */
    minEatingSpeed(piles, h) {
        // k is rate of banana eating k = number of banas / hr.
        // ki = p[i] / hr.
       // only k amount of banans are allowed to be consumed per an hour.


       let low = 1;
       let high = Math.max(...piles);
       let result = high;
    
   

    while (low <= high) {

        let mid = Math.floor((low+high)/2);
        let hours = 0;
        for ( let i = 0; i < piles.length; i++) {
          
             hours += Math.ceil(piles[i]/mid);
        }

        if (hours <= h) {
            result = mid;
            high = mid - 1;

        } else {
            low = mid + 1
        }

    }

    return result;

    }
}
