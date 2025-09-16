    
        let startTime = 0;
        let elapsedTime = 0;
        let timerInterval;
        let lapCount = 0;
        let running = false;

        function timeToString(time) {
            let diffInHrs = Math.floor(time / 3600000);
            let diffInMin = Math.floor((time % 3600000) / 60000);
            let diffInSec = Math.floor((time % 60000) / 1000);

            let formattedHrs = diffInHrs.toString().padStart(2, "0");
            let formattedMin = diffInMin.toString().padStart(2, "0");
            let formattedSec = diffInSec.toString().padStart(2, "0");

            return `${formattedHrs}:${formattedMin}:${formattedSec}`;
        }

        function startTimer() {
            if (!running) {
                running = true;
                startTime = Date.now() - elapsedTime;
                timerInterval = setInterval(function () {
                    elapsedTime = Date.now() - startTime;
                    document.getElementById("display").textContent = timeToString(elapsedTime);
                }, 1000);
            }
        }

        function pauseTimer() {
            if (running) {
                clearInterval(timerInterval);
                running = false;
            }
        }

        function resetTimer() {
            clearInterval(timerInterval);
            running = false;
            elapsedTime = 0;
            lapCount = 0;
            document.getElementById("display").textContent = "00:00:00";
            document.getElementById("laps").innerHTML = "";
        }

        function lapTimer() {
            if (running) {
                lapCount++;
                let lapTime = timeToString(elapsedTime);
                let li = document.createElement("li");
                li.textContent = Lap `${lapCount}: ${lapTime}`;
                document.getElementById("laps").appendChild(li);
            }
        }

        document.getElementById("startBtn").addEventListener("click", startTimer);
        document.getElementById("pauseBtn").addEventListener("click", pauseTimer);
        document.getElementById("resetBtn").addEventListener("click", resetTimer);
        document.getElementById("lapBtn").addEventListener("click", lapTimer);
    