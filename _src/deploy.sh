#!/bin/sh
# Usage : sh _src/deploy.sh "message de commit"
# Commit + push sur GitHub, puis déclenche le déploiement Hostinger, vérifie l'accueil et prévient IndexNow.
# L'URL du webhook Hostinger est lue dans .deploy-webhook (fichier local, exclu de Git).
set -e
cd "$(dirname "$0")/.."
git add -A
git commit -q -m "$1

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>" || echo "(rien à committer)"
GIT_TERMINAL_PROMPT=0 git push -q origin main
curl -s -o /dev/null -w "webhook Hostinger : %{http_code}\n" -X POST -H "Content-Type: application/json" -d "{}" "$(cat .deploy-webhook)"
sleep 25
local_size=$(wc -c < index.html | tr -d ' ')
live_size=$(curl -s "https://loyb.fr/?v=$(date +%s)" | wc -c | tr -d ' ')
echo "accueil : local $local_size octets / en ligne $live_size octets"
[ "$local_size" = "$live_size" ] && echo "OK : en ligne" || echo "ATTENTION : la version en ligne diffère"
# prévenir Bing / IndexNow des pages à jour (ChatGPT et Copilot s'appuient sur l'index de Bing)
node _src/indexnow.mjs || echo "(IndexNow : échec, sans conséquence pour le site)"
