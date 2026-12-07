class KthLargest {
    /**
     * @param {number} k
     * @param {number[]} nums
     */
    constructor(k, nums) {

        this.minHeap = new MinPriorityQueue();
        this.k = k;

        for ( const m of nums) {

            this.minHeap.enqueue(m);

             }

   

    }

    /**
     * @param {number} val
     * @return {number}
     */
    add(val) {

        this.minHeap.enqueue(val);

                  while ( this.k < this.minHeap.size()) {

        this.minHeap.dequeue();
    }
 
    return this.minHeap.front();

    }
}
