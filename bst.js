class Node {
    constructor(value) {
        this.value = value;
        this.left = null;
        this.right = null;
    }; 
};

class Tree {
    constructor(array) {
        this.root = this.buildTree(array);
    };

    buildTree(array) {

        const newArray = array.filter((element)=> {
            
            for (let i=0; i<array.length; i++) {
                for (let j=i+1; j<array.length; j++) {
                    if (array[i] === array[j]) {
                        return;
                    };
                };
            };
            return element;
        })
        newArray.sort((a,b) => a-b);
    };
};