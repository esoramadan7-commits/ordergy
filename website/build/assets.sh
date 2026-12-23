#!/bin/bash
# Turns the source models into small web files (meshopt + webp). Needs /tmp/*.glb from assets-src/blender and assets-src/ph from fetch_ph.py.
cd "$(dirname "$0")/.."; G="npx gltf-transform"; O=public/models; mkdir -p $O
one(){ $G optimize "$1" "$O/$2.glb" --compress meshopt --texture-compress webp --texture-size ${3:-512} --simplify ${4:-true} --simplify-error ${5:-0.0006} --join ${6:-true} --flatten ${6:-true} --instance false --palette false >/dev/null 2>&1; echo "$2 $(stat -c%s $O/$2.glb)"; }
one /tmp/bike.glb bike 512 true 0.0002 false & one /tmp/rider.glb rider 512 true 0.0008 false & one /tmp/stand.glb stand 512 true 0.0008 false & one /tmp/merchant.glb merchant 512 true 0.0006 false; wait
one /tmp/customer.glb customer 512 true 0.0006 false & P=assets-src/ph; for m in steel_frame_shelves_01 metal_office_desk street_lamp_01; do one $P/$m/$m.gltf $m 512 & done; wait
for m in rollershutter_door hand_truck potted_plant_04; do one $P/$m/$m.gltf $m 512 & done; wait
for m in covered_car industrial_pipe_lamp exterior_aircon_unit; do one $P/$m/$m.gltf $m 512 true 0.002 & done; wait
