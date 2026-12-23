#!/bin/sh
# Preview copy of dist/ for hosts that refuse .bin: film packs become text. Usage: tools-artifact.sh outdir (after npm run build)
set -e; rm -rf "$1"; cp -r dist "$1"; cd "$1"
node -e 'const fs=require("fs");for(const k of ["land","port"]){const d="film/"+k+"/";for(const f of fs.readdirSync(d))if(f.endsWith(".bin")){fs.writeFileSync(d+f.replace(".bin",".json"),JSON.stringify({d:fs.readFileSync(d+f).toString("base64")}));fs.unlinkSync(d+f)}const p=JSON.parse(fs.readFileSync(d+"plan.json"));p.b64=1;fs.writeFileSync(d+"plan.json",JSON.stringify(p))}'
