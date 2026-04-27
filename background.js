let currentTab= null;
let startTime = null;
let timeData = {};

loadData();
// Função que pega o tempo atual e atualiza caso ja tenha um site aberto
function handleTabChange(newUrl) {
    let now = Date.now();

    if (currentTab && startTime) {
        let timeSpent = now - startTime;

        let domain = extractDomain(currentTab);

        if (!timeData[domain]) {
            timeData[domain] = 0;
        }

        startTime = Date.now();

        saveData();
    }

    currentTab = newUrl;
    startTime = now;
}


chrome.tabs.onActivated.addListener(async (activeInfo) => {
    let tab = await chrome.tabs.get(activeInfo.tabId);

    handleTabChange(tab.url);
});

// Retorna o nome do dominio (ex: https://www.youtube.com/watch?v=abc == youtube.com)
function extractDomain(url) {
    try {
        return new URL(url).hostname;
    } catch {
        return "unknown";
    }
}

// salva dados
function saveData() {
    chrome.storage.local.set({ timeData: timeData });
}
// carrega dados
function loadData() {
    chrome.storage.local.get(["timeData"], (result) => {
        if (result.timeData) {
            timeData = result.timeData;
        }
    });
}

// gerar relatório
function generateReport() {
    let report = {
        date: new Date().toISOString(),
        data: timeData
    };

    let blob = new Blob([JSON.stringify(report, null, 2)], {
        type: "application/json"
    });

    let url = URL.createObjectURL(blob);

    chrome.downloads.download({
        url: url,
        filename: `relatorio-${Date.now()}.json`
    });
}

chrome.alarms.create("weeklyReport", {
    periodInMinutes: 10080 // 7 dias
});

chrome.alarms.onAlarm.addListener((alarm) => {
    if (alarm.name === "weeklyReport") {
        generateReport();
        timeData = {}; // reseta semana
        saveData();
    }
});

setInterval(() => {
    if (!currentTab || !startTime) return;

    let now = Date.now();
    let elapsed = now - startTime;

    let domain = extractDomain(currentTab);

    if (!timeData[domain]) {
        timeData[domain] = 0;
    }

    timeData[domain] += 1000; // adiciona 1 segundo

    saveData();

    startTime = now; // reinicia base do cálculo
}, 1000);