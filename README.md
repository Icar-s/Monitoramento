# Time Tracker Extension

Uma extensão simples para navegador que monitora o tempo real de uso em cada site e gera relatórios semanais em formato JSON.

---

## O que esse projeto faz

- Monitora o site ativo no navegador
- Conta o tempo de uso em tempo real
- Salva os dados localmente no navegador
- Exibe um dashboard simples no popup
- Gera um relatório semanal automático em `.json`
- Faz download do relatório para o computador

---

## Como funciona

A extensão roda em background e:

1. Detecta qual site está ativo
2. Atualiza o tempo de uso continuamente
3. Armazena os dados usando `chrome.storage.local`
4. Exibe os dados no popup da extensão
5. Exporta um relatório semanal automaticamente

---

## Como instalar

1. Abra o Chrome
2. Vá em: chrome://extensions/
3. Ative o modo desenvolvedor
4. Clique em **“Carregar sem compactação”**
5. Selecione a pasta do projeto

---

## Formato do relatório

O relatório é gerado em JSON e segue este formato:

```json
{
  "date": "2026-04-27T00:00:00.000Z",
  "data": {
   "youtube.com": 3600000,
   "github.com": 1800000
  }
}
```
Os valores representam tempo em milissegundos.

## Estrutura do projeto

time-tracker-extension/\n
    ├── manifest.json\n
    ├── background.js\n
    ├── popup.html\n
    ├── popup.js\n
