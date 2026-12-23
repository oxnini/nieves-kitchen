# shot.sh in.html out.png W H
P=$(mktemp -d); "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --disable-gpu --user-data-dir=$P --allow-file-access-from-files --hide-scrollbars --force-device-scale-factor=${5:-1} --window-size=$3,$4 --virtual-time-budget=4000 --screenshot="$2" "file://$1" >/dev/null 2>&1 & c=$!
for i in $(seq 1 40); do sleep .5; [ -s "$2" ] && break; done; sleep .5; kill $c 2>/dev/null; ls -la "$2"
