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

    cleanArray(array) {
        array = array.filter((element, index)=> {
            return array.indexOf(element) === index;
        });
        array.sort((a,b) => a-b);
        return array;   
    }

    buildTree(array, start=0, end=array.length -1) {

        if (start > end) return null;

        if (start === 0 && end === array.length - 1 && end !==0){
            array = this.cleanArray(array);
            end = array.length - 1;
        };

        const mid = Math.floor((start + end)/2);
        const root = new Node(array[mid]);
        root.left = this.buildTree(array, start, mid-1);
        root.right = this.buildTree(array, mid+1, end);

        return root;

    };


    includes(value) {
        let current = this.root;

        while (current !== null) {
            if (current.value === value) return true;
            if (value < current.value) current = current.left;
            if (value > current.value) current = current.right;
        };

        return false;
    };
};