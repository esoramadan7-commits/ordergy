#!/bin/sh
# Preview copy of dist/ for hosts that refuse .glb: models become text. Usage: tools-artifact.sh outdir (after npm run build)
set -e; rm -rf "$1"; cp -r dist "$1"; cd "$1"
node -e 'const fs=require("fs"),z=JSON.parse(fs.readFileSync("models/sizes.json"));for(const f of fs.readdirSync("models"))if(f.endsWith(".glb")){const o=JSON.stringify({d:fs.readFileSync("models/"+f).toString("base64")}),n="models/"+f.replace(".glb",".json");fs.writeFileSync(n,o);fs.unlinkSync("models/"+f);z[n]=o.length;delete z["models/"+f]}z.b64=1;fs.writeFileSync("models/sizes.json",JSON.stringify(z))'
