class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {

        let counter = new Map();

        for ( let num of nums) {

           if (counter.has(num)) {

            counter.set(num, counter.get(num)+1);
            
            return true;
           
           } else {
            counter.set(num,1);
           }
        }

        return false;
    }
}
