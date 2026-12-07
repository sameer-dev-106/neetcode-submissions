class Solution {
    /**
     * @param {number} target
     * @param {number[]} position
     * @param {number[]} speed
     * @return {number}
     */
    carFleet(target, position, speed) {
        let st = [];
        let mp = new Map();
        for(let i=0; i< position.length; i++){
            mp.set(position[i], speed[i]);
        }
        position.sort((a,b)=>a-b);
        for(let i=0; i< position.length; i++){
            // get time stack
            st.push((target-position[i])/mp.get(position[i]));
        }
        let count=0, top=0;
        while(st.length>0){
          if(top< st[st.length-1]){
            count++;
            top = st[st.length-1];
          }
          st.pop();
        }
        return count; 
    }
}
//n cars-> position[n] mi, speed[n] mi/h
