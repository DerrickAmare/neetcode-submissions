class Solution {
    /**
     * @param {number[]} stones
     * @return {number}
     */
    lastStoneWeight(stones) {

        let maxHeap = new MaxPriorityQueue();

        for (const st of stones) {

            maxHeap.enqueue(st);
        }

        while (maxHeap.size() > 1) {

            let x = maxHeap.dequeue();
            let y = maxHeap.dequeue();

            if ( x > y ) {

               maxHeap.enqueue(x-y);
           
            } 

        }

        return maxHeap.size() > 0 ? maxHeap.dequeue() : 0;

    }

}

