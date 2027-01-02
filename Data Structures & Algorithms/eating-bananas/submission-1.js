class Solution {
    /**
     * @param {number[]} piles
     * @param {number} h
     * @return {number}
     */
    minEatingSpeed(piles, h) {
        let max = piles[0];
        for (let i = 0; i < piles.length; i++) {
            if (piles[i] > max) max = piles[i];
        }

        let start = 1, end = max;
        while (start <= end) {
            let mid = Math.floor(start + ((end - start) / 2));
            let maxTime = this.totalTime(piles, mid);
            if (maxTime <= h) {
                end = mid - 1;
            } else {
                start = mid + 1;
            }
        }

        return start;
    }

    totalTime(piles, limit) {
        let time = 0;
        for (let i = 0; i < piles.length; i++) {
            time += Math.ceil(piles[i] / limit);
        }
        return time;
    }
}
