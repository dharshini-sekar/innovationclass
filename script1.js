let arr = ['vivo','oppo','ios', 'IQOO','samsung','oneplus','realme','redme','samsung galaxy']
function handlesearch(){
  let input = document.getElementById("type").value
  let filArr= arr.filter((val)=>val.toLowerCase().includes(input.toLowerCase()))
  filArr.map((val)=>document.getElementById("result").innerHTML+= '<h1>'+val+'</h1>')

}

