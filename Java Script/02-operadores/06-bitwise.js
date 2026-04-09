
//decimal:0,1,2,3,4,5,6,7,8,9
//binario:0,1
// bit=0/1
//byte= 8 bits
//byte=00000000->0
//byte=00000001->1
//byte=00000010->2
//byte=00000011->3
//byte=00000100->4
//byte=00000101->5
//byte=00000110->6

console.log(1|3)////byte=00000011->3
console.log(1|4)////byte=00000101->5
console.log(3|5)////byte=00000111->7


console.log(1&3)////byte=00000001->1
console.log(1&4)////byte=00000000->0
console.log(3&5)////byte=00000001->1