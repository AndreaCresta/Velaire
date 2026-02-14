#!/bin/bash

# Ottieni l'indirizzo IP locale (filtra loopback)
# Cerca l'interfaccia attiva (spesso en0 su Mac per Wi-Fi)
IP=$(ipconfig getifaddr en0)

# Se ipconfig non trova nulla (es. non sei su Wi-Fi ma via cavo), prova metodo generico
if [ -z "$IP" ]; then
    IP=$(ifconfig | grep "inet " | grep -v 127.0.0.1 | awk '{print $2}' | head -n 1)
fi

PORT=8000

clear
echo "=========================================================="
echo "   🚀  SERVER LOCALE VÉLAIRE AVVIATO"
echo "=========================================================="
echo ""
echo "📡  Per vedere il sito dal tuo smartphone:"
echo "    1. Assicurati di essere collegato allo stesso Wi-Fi"
echo "    2. Apri Safari o Chrome sul telefono"
echo "    3. Vai a questo indirizzo:"
echo ""
echo "    👉  http://$IP:$PORT"
echo ""
echo "=========================================================="
echo "Premi Ctrl+C per fermare il server."
echo ""

# Avvia il server Python
python3 -m http.server $PORT
