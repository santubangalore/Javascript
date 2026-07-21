
const person ={

	myName: 'Caroline Prit',
	introduce : function () {
	  return ` hi I am ${this.myName}`
	  }
	  
}


const introducer= new person();


console.log(introducer.introducer())
