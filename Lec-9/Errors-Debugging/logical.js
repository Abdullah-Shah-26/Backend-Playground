const logical = ()=>{
  console.log("FILE FOR LOGICAL ERRORS");

  let num = 5
  //* Should have been == or === 
  if(num = 10)
  {
    console.log(num);
  }
}
module.exports = logical;