
function colorChanger(x){
  let colors = ['#FFDD6E', '#68EC89', '#FF342A']
  let y = Math.floor(Math.random() * 3)
  document.getElementsByClassName(x)[0].style.color = colors[y]
  return 0 
}
