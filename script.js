let secret =
    Math.floor(Math.random()*100)+1;

let attempts=0;
let best=Infinity;

function playGame(){

    let guess =
        Number(document.getElementById(
            "guess").value);

    let msg =
        document.getElementById(
            "message");

    if(guess<1||guess>100){
        msg.innerHTML=
            "⚠ Enter 1-100";
        return;
    }

    attempts++;

    document.getElementById(
        "attempts").innerHTML=
        attempts;

    if(guess===secret){

        msg.innerHTML=
            "🎉 Congratulations!";

        if(attempts<best){
            best=attempts;

            document.getElementById(
                "best").innerHTML=
                best;
        }

    }
    else if(guess<secret){
        msg.innerHTML=
            "📈 Too Low";
    }
    else{
        msg.innerHTML=
            "📉 Too High";
    }
}

function restartGame(){

    secret=
        Math.floor(Math.random()*100)+1;

    attempts=0;

    document.getElementById(
        "attempts").innerHTML=0;

    document.getElementById(
        "message").innerHTML=
        "Start Playing!";

    document.getElementById(
        "guess").value="";
}