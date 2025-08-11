


const h = document.getElementById("hrs");
const m = document.getElementById("min")
const s = document.getElementById("sec")



setInterval(() => {

    const t = new Date() 

    h.innerHTML = (t.getHours()<10?"0":"") + t.getHours();

    m.innerHTML = ( t.getMinutes()<10?"0":"") + t.getMinutes();

    s.innerHTML = ( t.getSeconds()<10?"0":"" )+ t.getSeconds();

}, 1000)

