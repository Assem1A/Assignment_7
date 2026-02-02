var removeElement=(nums, val)=> {
    let count = 0;
    for (let i = 0; i < nums.length; i++) {
        // If the element is not val
        if (nums[i] !== val) {
            nums[count] = nums[i];
            count++
        }
    }
    return count;
}
console.log(removeElement([3,2,2,3],3));
//accepted on leetcode
