#!/bin/sh
curl -s --noproxy "*" --max-time 90 --data-binary "$2" http://127.0.0.1:$1/
