const containsnearbyDuplicate = function(nums, k){
    let myMap = new Map()
    for(let i = 0; i < nums.length; i++){
        let currentNum = nums[i]
        if(myMap.has(currentNum) && i - myMap.get(currentNum) <= k){
            return true
        } else {
            myMap.set(nums[i], i)
        }
    }
    return false;
}