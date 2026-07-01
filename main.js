let s = 0
let m = 0
let h = 0
let ms = 0
let todo = false

let sh = ""
let sm = ""
let ss = ""
let sms = ""
let finalout = ""

function format() {

    if (sh < 10) {

        sh = "0" + h

    }

    else {

        sh = h

    }

    if (m < 10) {

        sm = "0" + m


    }

    else {

        sm = m

    }

    if (s < 10) {

        ss = "0" + s

    }

    else {

        ss = s

    }

    if (ms < 10) {

        sms = "00" + ms

    } else if (ms >= 10 && ms < 100) {

        sms = "0" + ms

    } else {

        sms = ms

    }

    finalout = sh + ":" + sm + ":" + ss + "." + "<sub>" + sms + "</sub>"

    return finalout

} 

function change() {

    if (todo == true) {

        if (ms == 1000) {

            ms = 0

            s += 1

        }
        else {

            ms += 1

        }

        if (s == 60) {

            s = 0

            m += 1

        }

        if (m == 60) {

            m = 0

            h += 1

        }

        document.getElementById("time").innerHTML = format()

        format()

    }

}



function start() {

    s = 0
    m = 0
    h = 0
    ms = 0

    todo = true

    setInterval(change , 1)

}

function stop() {
    todo = false

}

function reset () {

    s = 0
    m = 0
    h = 0
    ms = 0

    document.getElementById("time").innerHTML = "00:00:00.<sub>000</sub>"

}









