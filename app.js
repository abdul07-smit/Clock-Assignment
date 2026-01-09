function startClock() {
    var now = new Date();
    
    var h = now.getHours();
    var m = now.getMinutes();
    var s = now.getSeconds();
    
    var period = (h >= 12) ? "A.M." : "A.M."; 
    period = (h >= 12) ? "P.M." : "A.M.";

    h = h % 12;
    if (h === 0) { h = 12; }

    var displayH = (h < 10 ? "0" : "") + h;
    var displayM = (m < 10 ? "0" : "") + m;
    var displayS = (s < 10 ? "0" : "") + s;

    document.getElementById('hours').innerHTML = displayH;
    document.getElementById('minutes').innerHTML = displayM;
    document.getElementById('seconds').innerHTML = displayS;
    document.getElementById('ampm').innerHTML = period;
}

// This will keep the clock running
setInterval(startClock, 1000);
startClock();