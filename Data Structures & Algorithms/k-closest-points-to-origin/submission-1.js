class Solution {
    /**
     * @param {number[][]} points
     * @param {number} k
     * @return {number[][]}
     */
    kClosest(points, k) {

        let distance = [];
        let result = [];
       

        for ( let i = 0; i < points.length; i++){
            let x = points[i][0];
            let y = points[i][1];
            distance.push([Math.pow(x,2) + Math.pow(y,2),points[i]]);
        }

    distance.sort((a,b)=> a[0] - b[0]);

        for ( let i = 0; i < distance.length; i++) {
            if (result.length < k) {

                result.push(distance[i][1]);
            
            }
        }

        return result;

    }
}
