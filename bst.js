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
            else if (value > current.value) {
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

        if (current === null) {
            return}
        else if (current === this.root) {
            if (current.right === null && current.left !== null) {
                this.root = current.left;
            }
            else if (current.right !== null && current.left === null) {
                this.root = current.right}
            else if (current.right === null && current.left === null) {
                this.root = null;
            }
            else {
                let newCurrent = current.right;
                let newParent = null;

                while (newCurrent.left !== null) {
                    newParent = newCurrent;
                    newCurrent = newCurrent.left;
                }
                current.value = newCurrent.value;
                if (newParent !== null) {
                    newParent.left = newCurrent.right;
                }
                else {
                    current.right = newCurrent.right;
                }
            };
            return;
        }
        else {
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
            else {
                let newCurrent = current.right;
                let newParent = null;

                while (newCurrent.left !== null) {
                    newParent = newCurrent;
                    newCurrent = newCurrent.left;
                }
                current.value = newCurrent.value;
                if (newParent !== null) {
                    newParent.left = newCurrent.right;
                }
                else {
                    current.right = newCurrent.right;
                }
            }

        };

        
        return;
    };

    levelOrderForEach(callback) {
        
        if (!callback || typeof(callback) !== "function") throw new Error("callback is required");

       const queue = [];
       const node = this.root;
        if (!node) return;
        queue.push(node);
        while(queue.length > 0) {
            const element = queue.shift();
            callback(element.value);
            if (element.left !== null) queue.push(element.left);
            if (element.right !== null) queue.push(element.right);
        };
    };

    preOrderForEach(callback) { //<root> <left> <right>
        if (!callback || typeof(callback) !== "function") throw new Error("callback is required");

        const traverse = (node) => {
            if (node === null) return;
            callback (node.value);
            
            traverse(node.left);
            traverse(node.right);
        }

        traverse (this.root);

    };

    inOrderForEach(callback) { //<left> <root> <right> 
        if (!callback || typeof(callback) !== "function") throw new Error("callback is required");
        
        const traverse = (node) => {
            if (node === null) return;
            
            traverse(node.left);
            callback (node.value);
            traverse(node.right);
        }

        traverse (this.root);
    };

    postOrderForEach(callback) { //<left> <right> <root>
        if (!callback || typeof(callback) !== "function") throw new Error("callback is required");

        const traverse = (node) => {
            if (node === null) return;
            
            traverse(node.left);
            traverse(node.right);
            callback (node.value);
        }

        traverse (this.root);

    };

    height(value) {
        let element;
        
        let current = this.root;

        while (current !== null) {
            if (current.value === value) {
                element = current;
                break;
            };
            if (value < current.value) current = current.left;
            if (value > current.value) current = current.right;
        };

        if (current === null) return undefined;

        const getHeight = (node) => {
            if (node === null) return -1;
            if (node.left === null && node.right === null) return 0; 

            return 1 + Math.max(getHeight(node.left), getHeight(node.right));
        };

        return getHeight(element);
        
    };

    depth(value) {
        let current = this.root;
        let depth = 0; 
        
        while (current !== null) {
            if (current.value === value) {
                return depth;
            }
            else if (value < current.value) {
                current = current.left;
                depth++;
            }
            else {
                current = current.right;
                depth++;
            };
        };
        return undefined;
    };

    isBalanced() {
        
        const getHeight = (element) => {
            if (element === null) return -1;
            if (element.left === null && element.right === null) return 0; 

            return 1 + Math.max(getHeight(element.left), getHeight(element.right));
        };

        const checkBalance = (node) => {
            if (node === null) return true;
            if ((getHeight(node.left) - getHeight(node.right)) < -1
            || (getHeight(node.left) - getHeight(node.right)) > 1) {
                return false;
            }
            else {
                return checkBalance(node.left) && checkBalance(node.right);
            };
        };
        return checkBalance(this.root);
    };     

    rebalance () {
        const arr = [];
        this.inOrderForEach((element) => arr.push(element));
        arr.sort((a,b) => a-b); // tri inutile ici, car normalement inOrderForEach sur un BST renvoie déjà les valeurs dans l’ordre trié.
        this.root = this.buildTree(arr);
    };
  
};

// NOW WE TEST IT !

//function that returns an array of random numbers less than 100
function createRandomArray (length) {
    const array = []; 
    for (let i=1; i<=length; i++) {
        array.push (Math.floor(Math.random()*100));
    };

    return array;
};

const arr = createRandomArray(15);
const tree = new Tree(arr);

console.log("random array : ", arr);
console.log("cleaned arr : ", tree.cleanArray(arr));
console.log("Our initial tree : ",JSON.parse(JSON.stringify(tree)));
console.log("is balanced ? ", tree.isBalanced());

console.log("levelOrderForEach : ")
tree.levelOrderForEach(console.log);

console.log("preOrderForEach : ");
tree.preOrderForEach(console.log);

console.log("postOrderForEach : ");
tree.postOrderForEach(console.log);

console.log("inOrderForEach : ");
tree.inOrderForEach(console.log);

//insert some elements randomly
tree.insert(Math.floor(Math.random() * 100) + 101);
tree.insert(Math.floor(Math.random() * 100) + 101);
tree.insert(Math.floor(Math.random() * 100) + 101);
tree.insert(Math.floor(Math.random() * 100) + 101);
tree.insert(Math.floor(Math.random() * 100) + 101);
tree.insert(Math.floor(Math.random() * 100) + 101);

console.log("inOrderForEach after insert some numbers : ");
tree.inOrderForEach(console.log);
console.log("isBalanced after insert these numbers? ", tree.isBalanced());

console.log("preOrderForEach before rebalance : ");
tree.preOrderForEach(console.log);

tree.rebalance();
console.log("isBalanced after calling 'tree.rebalance()' ?", tree.isBalanced());

console.log("preOrderForEach after rebalance : ");
tree.preOrderForEach(console.log);

console.log("levelOrderForEach after rebalance : ");
tree.levelOrderForEach(console.log);

console.log("inOrderForEach after rebalance : ");
tree.inOrderForEach(console.log);

console.log("postOrderForEach after rebalance : ");
tree.postOrderForEach(console.log);

console.log("Our final tree", tree);
