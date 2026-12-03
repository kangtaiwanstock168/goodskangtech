#!/bin/bash
# 旅遊 App 上線前一致性測試。任何一項失敗就回傳非 0，不要上線。
# 用法：cd goodskang-site/static/trip && bash ../../tools/trip-tests/run.sh   （需要 node 與 jsdom：npm i -g jsdom）
T="$(cd "$(dirname "$0")" && pwd)"; rc=0
CITIES="東京 大阪 京都 福岡 熊本 沖繩 北海道 名古屋 首爾 釜山"
for c in $CITIES; do
  for w in solo friends family; do
    CITIES=$c WHOS=$w node --max-old-space-size=2500 "$T/t_wish.js" 2>&1 | grep -E '^\{|^FAIL' | sed "s/^/必去卡片 $c $w /"; [ "${PIPESTATUS[0]}" != "0" ] && rc=1
  done
  CITIES=$c node --max-old-space-size=2500 "$T/t_budget.js" 2>&1 | grep -E '^\{|^FAIL' | sed "s/^/預算 $c /"; [ "${PIPESTATUS[0]}" != "0" ] && rc=1
  CITIES=$c node --max-old-space-size=2500 "$T/t_who.js" 2>&1 | grep -E '^\{|^FAIL' | sed "s/^/身分 $c /"; [ "${PIPESTATUS[0]}" != "0" ] && rc=1
done
[ $rc = 0 ] && echo "全部通過，可以上線" || echo "有不一致，不要上線"
exit $rc
