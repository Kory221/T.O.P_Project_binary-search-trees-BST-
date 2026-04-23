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

    insert (value) {

        if(this.root === null) {
            this.root = new Node(value);
            return;
        };

        let current = this.root;
        let parent = null;

        while (current !== null) {
            if (current.value === value) return;

            if (value < current.value) {
                parent = current;
                current = current.left;
            }
            if (value > current.value) {
                parent = current;
                current = current.right;
            }
        };

        if (value < parent.value) parent.left = new Node(value)
            else if (value > parent.value) parent.right = new Node(value);

    };

    deleteItem(value) {
        
        if (this.root === null) return;
        let current = this.root;
        let parent = null;

        while (current !== null && current.value !== value) {

            if (value < current.value) {
                parent = current;
                current = current.left;
            }
            else if (value > current.value) {
                parent = current;
                current = current.right;
            };
        };

        if (current === null) return;

        if (value < parent.value && current.left === null && current.right === null) {
            parent.left = null;
        }
        else if (value > parent.value && current.left === null && current.right === null) {
            parent.right = null;
        }
        else if (value < parent.value && current.left === null) {
            parent.left = current.right;
        }
        else if (value < parent.value && current.right === null) {
            parent.left = current.left;
        }
         else if (value > parent.value && current.left === null) {
            parent.right = current.right;
        }
        else if (value > parent.value && current.right === null) {
            parent.right = current.left;
        } 
        return;
    };
};