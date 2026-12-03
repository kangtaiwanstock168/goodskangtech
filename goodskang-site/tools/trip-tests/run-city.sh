#!/bin/bash
# 跑一個城市的四組測試（必去卡片一致性、預算一致、身分／時間順序／休館日、同一區的日子要連在一起）。任何一項失敗回傳非 0。
# 用法：TRIP_HTML=/絕對路徑/index.html bash run-city.sh 沖繩
T="$(cd "$(dirname "$0")" && pwd)"; c="$1"; rc=0
for w in solo friends family; do
  CITIES=$c WHOS=$w node --max-old-space-size=2500 "$T/t_wish.js" 2>&1 | grep -E '^\{|^FAIL|Error|Cannot find' | sed "s/^/必去卡片 $c $w /"; [ "${PIPESTATUS[0]}" != "0" ] && rc=1
done
CITIES=$c node --max-old-space-size=2500 "$T/t_budget.js" 2>&1 | grep -E '^\{|^FAIL|Error|Cannot find' | sed "s/^/預算 $c /"; [ "${PIPESTATUS[0]}" != "0" ] && rc=1
CITIES=$c node --max-old-space-size=2500 "$T/t_who.js" 2>&1 | grep -E '^\{|^FAIL|Error|Cannot find' | sed "s/^/身分 $c /"; [ "${PIPESTATUS[0]}" != "0" ] && rc=1
CITIES=$c node --max-old-space-size=3500 "$T/t_geo.js" 2>&1 | grep -E '^\{|^FAIL|Error|Cannot find' | sed "s/^/地理順序 $c /"; [ "${PIPESTATUS[0]}" != "0" ] && rc=1
[ $rc = 0 ] && echo "$c 全部通過" || echo "$c 有不一致，擋下"
exit $rc
