
  class Solution {
    /**
     * @param {number[][]} image
     * @param {number} sr
     * @param {number} sc
     * @param {number} color
     * @return {number[][]}
     */
    floodFill(image, sr, sc, color) {

        let original = image[sr][sc];

        if (image[sr][sc] === color) {
            return image;
        }

		let ROWS = image.length;
        let COLS = image[0].length;

        function dfs (image, sr, sc, color) {

        if ( Math.min(sr,sc) < 0 || sr >= ROWS || sc >= COLS
		|| image[sr][sc] != original ) {

            return;

        }

        image[sr][sc] = color;

        dfs (image, sr+1, sc, color);
        dfs (image, sr-1, sc, color);
        dfs (image, sr, sc+1, color);
        dfs (image, sr, sc-1, color);


        }

        dfs (image, sr, sc, color);

        return image;


    }
}
