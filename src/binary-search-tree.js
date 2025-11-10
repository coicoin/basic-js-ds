const { NotImplementedError } = require('../lib/errors');
const { Node } = require('../extensions/list-tree.js');

/**
* Implement simple binary search tree according to task description
* using Node from extensions
*/
class BinarySearchTree {
  constructor() {
    this.rootNode = null;
    this.count = 0;
  }

  root() {
    return this.rootNode;
  }

  add(data) {
    if (!this.root()) {
      this.rootNode = new Node(data);
      this.count++;
      return;
    }

    const addNewNode = (currentNode) => {
      if (data < currentNode.data) {
        if (!currentNode.left) {
          currentNode.left = new Node(data);
        } else {
          addNewNode(currentNode.left);
        }
      } else if (data > currentNode.data) {
        if (!currentNode.right) {
          currentNode.right = new Node(data);
        } else {
          addNewNode(currentNode.right);
        }
      } else {
        return;
      }
    }

    addNewNode(this.root());
  }

  find(data) {
    let currentNode = this.root();

    while(currentNode) {
      if (currentNode.data === data) {
        return currentNode;
      } else if (data < currentNode.data) {
        currentNode = currentNode.left;
      } else {
        currentNode = currentNode.right;
      }
    }

    return null;
  }

  has(data) {
    let currentNode = this.root();

      while(currentNode) {
        if (currentNode.data === data) {
          return true;
        } else if (data < currentNode.data) {
          currentNode = currentNode.left;
        } else {
          currentNode = currentNode.right;
        }
      }

      return false;
  }

  remove(data) {
    const removeNode = (currentNode, value) => {
      if (!currentNode) {
        return null;
      }
      if (value < currentNode.data) {
        currentNode.left = removeNode(currentNode.left, value);
        return currentNode;
      } else if (value > currentNode.data) {
        currentNode.right = removeNode(currentNode.right, value);
        return currentNode;
      } else {
        if (!currentNode.left && !currentNode.right) {
          return null;
        }

        if (!currentNode.left) {
          return currentNode.right;
        }

        if (!currentNode.right) {
          return currentNode.left;
        }

        let eligableForDeletingLeftElem = currentNode.right;
        while (eligableForDeletingLeftElem && eligableForDeletingLeftElem.left) {
          eligableForDeletingLeftElem = eligableForDeletingLeftElem.left;
        }
        currentNode.data = eligableForDeletingLeftElem.data;
        currentNode.right = removeNode(currentNode.right, eligableForDeletingLeftElem.data);
        return currentNode;
      }
    }
    
    this.rootNode = removeNode(this.root(), data);
  }

  min() {
    let currentNode = this.root();

    if (!currentNode) {
      return null;
    }

    while(currentNode.left) {
      currentNode = currentNode.left;
    }

    return currentNode.data;
  }

  max() {
    let currentNode = this.root();

    if (!currentNode) {
      return null;
    }

    while(currentNode.right) {
      currentNode = currentNode.right;
    }

    return currentNode.data;
  }
}

module.exports = {
  BinarySearchTree
};