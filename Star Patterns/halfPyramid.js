function halfPyramid(nums) {
    
    for (let i = 1; i <= nums; i++){
        let row = "";
        for (let j = 1; j <= i; j++){
            row += "* ";
        }
        console.log(row);
    }
}

 halfPyramid(5);
 