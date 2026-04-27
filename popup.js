
loadDashboard();

function formatTime(ms) {
    let totalSeconds = Math.floor(ms / 1000);

    let hours = Math.floor(totalSeconds / 3600);
    let minutes = Math.floor((totalSeconds % 3600) / 60);
    let seconds = totalSeconds % 60;

    return (
        String(hours).padStart(2, "0") + ":" +
        String(minutes).padStart(2, "0") + ":" +
        String(seconds).padStart(2, "0")
    );
}

function loadDashboard() {
    chrome.storage.local.get(["timeData"], (result) => {
        let data = result.timeData || {};

        let list = document.getElementById("list");
        list.innerHTML = "";

        for (let site in data) {
            let div = document.createElement("div");
            div.className = "site";

            div.innerHTML = `
                <span>${site}</span>
                <span>${formatTime(data[site])}</span>
            `;

            list.appendChild(div);
        }
    });
}

document.getElementById("refresh").addEventListener("click", () => {
    loadDashboard();
});
