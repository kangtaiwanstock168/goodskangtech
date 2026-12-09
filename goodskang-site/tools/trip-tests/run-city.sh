#!/bin/bash
# 跑一個城市的十六組測試（2.0 第三批：東京 Klook 只留有優惠的票、預算三檔分項加總＝總價、淺草寺評論日期是實際查看日、親子徽章與午睡沿用正式站、2.0 飯店價對不上不搬；2.0 第二批：12 歲票種、星宇雄獅快訊、範例與心得牆；2.0 第一批：配色、寬版、44px、折疊揭露、預設日期、深色切換；版面與GA：勾選區排好後收成一行、手機字級、iPad 兩欄、GA 不算測試流量；樂園照日期算票價：迪士尼／環球影城換不同出發日，卡片門票、明細、總價、系統推薦提醒都要對到官網那天的價格；帶小小孩：系統推薦天的清單名稱、分頁、主圖、評論重點只講卡片上有排的格子，同一天不能兩格午餐、15:00 不能是午餐，郊外一日遊不排固定午睡、午睡排在交通那格、兩個景點中間不空 3 小時、郊外日有去程和午餐且出發加車程不早於到達、不在開門前到、近郊回去睡不晚於 14:00、市區景點不寫郊外、評論主角不是被拿掉的格子；說到做到：預算提示跟住宿實際變化一致、勾景點不改使用者預算、警告提到的按鈕真的存在、休館警告用勾選的名稱、同一景點票價只有一種說法、上方清單換一個只換當天、去回程不同航空照兩張單程票算、換一個／勾選／取消後推薦住宿區＝被選的卡＝計價房價、休館日那格不寫開館、系統推薦排到要買票的樂園或卡片標價 NT$500 以上時總價含門票或明細有提醒、勾了要買票的樂園門票算進總價或寫門票未計入、算進去的票一定是卡片上有排的那一格、0–2 歲票價一律 0；開館與門票：開館前／停止入場後不排、休館日有警告、門票大人小孩加總、0–2 歲不高於 3–5 歲、「門票未計入」；回歸：道頓堀黑門不重複、大人不排樂高、併天說明、系統推薦與換一個、沖繩北谷恩納、住宿單價、預算進位、獨旅不列兒童票；名稱一致：勾的景點要用同一個名字出現在時間軸、時數與空檔、必去卡片一致性、預算一致、身分／時間順序／休館日、同一區的日子要連在一起、文字品質：獨旅不出現小孩字樣／景點不重複／回程說法／玩法與住宿金額一致）。任何一項失敗回傳非 0。
# 用法：TRIP_HTML=/絕對路徑/index.html bash run-city.sh 沖繩
# 2026-12-09 記憶體上限調整（P0 修復）：t_wish 2500→3500、t_geo 3500→5000。原因：單一視窗連續數百次重渲染，jsdom 堆積會 retained 增長；P0 後每組勾選多留約 3MB，新版 t_wish 在 2500 OOM、3000 過，t_geo 在 3500 OOM、5000 過。只調上限，不動任何斷言。
T="$(cd "$(dirname "$0")" && pwd)"; c="$1"; rc=0
for w in solo friends family; do
  CITIES=$c WHOS=$w node --max-old-space-size=3500 "$T/t_wish.js" 2>&1 | grep -E '^\{|^FAIL|Error|Cannot find' | sed "s/^/必去卡片 $c $w /"; [ "${PIPESTATUS[0]}" != "0" ] && rc=1
done
CITIES=$c node --max-old-space-size=2500 "$T/t_budget.js" 2>&1 | grep -E '^\{|^FAIL|Error|Cannot find' | sed "s/^/預算 $c /"; [ "${PIPESTATUS[0]}" != "0" ] && rc=1
CITIES=$c node --max-old-space-size=2500 "$T/t_who.js" 2>&1 | grep -E '^\{|^FAIL|Error|Cannot find' | sed "s/^/身分 $c /"; [ "${PIPESTATUS[0]}" != "0" ] && rc=1
CITIES=$c node --max-old-space-size=5000 "$T/t_geo.js" 2>&1 | grep -E '^\{|^FAIL|Error|Cannot find' | sed "s/^/地理順序 $c /"; [ "${PIPESTATUS[0]}" != "0" ] && rc=1
CITIES=$c node --max-old-space-size=3500 "$T/t_text.js" 2>/dev/null | grep -E '^\{|^FAIL|Error|Cannot find' | sed "s/^/文字品質 $c /"; [ "${PIPESTATUS[0]}" != "0" ] && rc=1
CITIES=$c node --max-old-space-size=3000 "$T/t_hours.js" 2>/dev/null | grep -E '^\{|^FAIL|Error|Cannot find' | sed "s/^/時數與空檔 $c /"; [ "${PIPESTATUS[0]}" != "0" ] && rc=1
CITIES=$c node --max-old-space-size=3000 "$T/t_name.js" 2>/dev/null | grep -E '^\{|^FAIL|Error|Cannot find' | sed "s/^/名稱一致 $c /"; [ "${PIPESTATUS[0]}" != "0" ] && rc=1
CITIES=$c node --max-old-space-size=3000 "$T/t_open.js" 2>/dev/null | grep -E '^\{|^FAIL|Error|Cannot find' | sed "s/^/開館與門票 $c /"; [ "${PIPESTATUS[0]}" != "0" ] && rc=1
CITIES=$c node --max-old-space-size=3000 "$T/t_keep.js" 2>/dev/null | grep -E '^\{|^FAIL|Error|Cannot find' | sed "s/^/回歸八項 $c /"; [ "${PIPESTATUS[0]}" != "0" ] && rc=1
CITIES=$c node --max-old-space-size=3000 "$T/t_say.js" 2>/dev/null | grep -E '^\{|^FAIL|Error|Cannot find' | sed "s/^/說到做到 $c /"; [ "${PIPESTATUS[0]}" != "0" ] && rc=1
CITIES=$c node --max-old-space-size=3500 "$T/t_kid.js" 2>/dev/null | grep -E '^\{|^FAIL|Error|Cannot find' | sed "s/^/帶小小孩 $c /"; [ "${PIPESTATUS[0]}" != "0" ] && rc=1
CITIES=$c node --max-old-space-size=3000 "$T/t_park.js" 2>/dev/null | grep -E '^\{|^FAIL|Error|Cannot find' | sed "s/^/樂園照日期算票價 $c /"; [ "${PIPESTATUS[0]}" != "0" ] && rc=1
CITIES=$c node --max-old-space-size=3000 "$T/t_layout.js" 2>/dev/null | grep -E '^\{|^FAIL|Error|Cannot find' | sed "s/^/版面與GA $c /"; [ "${PIPESTATUS[0]}" != "0" ] && rc=1
CITIES=$c node --max-old-space-size=3000 "$T/t_v2a.js" 2>/dev/null | grep -E '^\{|^FAIL|Error|Cannot find' | sed "s/^/2.0第一批 $c /"; [ "${PIPESTATUS[0]}" != "0" ] && rc=1
CITIES=$c node --max-old-space-size=3000 "$T/t_v2b.js" 2>/dev/null | grep -E '^\{|^FAIL|Error|Cannot find' | sed "s/^/2.0第二批 $c /"; [ "${PIPESTATUS[0]}" != "0" ] && rc=1
CITIES=$c node --max-old-space-size=3000 "$T/t_v2c.js" 2>/dev/null | grep -E '^\{|^FAIL|Error|Cannot find' | sed "s/^/2.0第三批 $c /"; [ "${PIPESTATUS[0]}" != "0" ] && rc=1
[ $rc = 0 ] && echo "$c 全部通過" || echo "$c 有不一致，擋下"
exit $rc
