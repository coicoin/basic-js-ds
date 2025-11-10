const { NotImplementedError } = require('../lib/errors');
const { ListNode } = require('../extensions/list-node.js');

/**
 * Implement the Queue with a given interface via linked list (use ListNode extension above).
 *
 * @example
 * const queue = new Queue();
 *
 * queue.enqueue(1); // adds the element to the queue
 * queue.enqueue(3); // adds the element to the queue
 * queue.dequeue(); // returns the top element from queue and deletes it, returns 1
 * queue.getUnderlyingList() // returns { value: 3, next: null }
 */
class Queue {
  constructor() {
    this.head = null;
    this.count = 0;
  }

  getUnderlyingList() {
    if (!this.head) {
      return null;
    }
    return JSON.parse(JSON.stringify(this.head));
  }

  enqueue(value) {
    this.count++;
    if (!this.head) {
      this.head = new ListNode(value);
      return;
    }

    let currentNode = this.head;
    while (currentNode.next) {
      currentNode = currentNode.next;
    }
    currentNode.next = new ListNode(value);
  }

  dequeue() {
    if (!this.head) {
      return undefined;
    }
    this.count--;
    let result = this.head.value;
    this.head = this.head.next;

    return result;
  }
}

module.exports = {
  Queue
};
