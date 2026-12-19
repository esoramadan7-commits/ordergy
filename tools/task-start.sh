#!/usr/bin/env bash
# بداية أي مهمة: يسجل الوقت ويتأكد من الفرع وتزامن الملفات. usage: tools/task-start.sh "اسم المهمة"
cd "$(dirname "$0")/.."
echo "$(date +%s)|$1" > /tmp/og_task_start
echo "الفرع: $(git branch --show-current) | تعديلات غير محفوظة: $(git status --short | grep -v results | wc -l)"
python3 tools/build-parts.py --check && echo "المصدر متزامن مع apps-script" || echo "تنبيه: شغّل tools/build-parts.py"
