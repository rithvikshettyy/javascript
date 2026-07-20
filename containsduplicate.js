const containsDuplicate = function(nums) {
    let bag = new Set();
    for (let i = 0; i < nums.length; i++){
        if (bag.has(nums[i])) return true;
        bag.add(nums[i]);
    }
    return false;
}

// working:  for loop increments by 1 after checking that if the number is not in the set or is it repeating, if it repeats it is checked using bag.has() and if not there then adds using bag.add().

