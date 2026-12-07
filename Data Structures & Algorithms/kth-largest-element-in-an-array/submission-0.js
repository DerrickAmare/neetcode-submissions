class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number}
     */
    findKthLargest(nums, k) {

        let maxHeap = new MaxPriorityQueue();

        for ( let num of nums) {
            maxHeap.enqueue(num);
        }

      while (k > 0){

            if ( 1 === k) {

                return maxHeap.dequeue();
            }
            
            maxHeap.dequeue();
            k--;
        }
    }
}
