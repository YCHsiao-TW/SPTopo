import {GUIDE_TEXT} from './locale-guide.mjs';
import {WORKFLOW_TEXT,WORKFLOW_MESSAGES} from './locale-workflow.mjs';
import {DETAIL_TEXT,DETAIL_MESSAGES} from './locale-detail.mjs';
import {BASEMAP_TEXT,BASEMAP_MESSAGES} from './locale-basemap.mjs';
import {CODEGEN_TEXT,CODEGEN_MESSAGES} from './locale-codegen.mjs';
import {WORLD_TEXT,WORLD_MESSAGES} from './locale-world.mjs';
import {LANGUAGES,LOCALE_TEXT} from './locale-core.mjs';
import {ZH_HANS} from './zh-hans.mjs';
export {LANGUAGES};
// English headings and low-level errors are canonicalized before localization.
export const STATIC_COPY={'Upload CSV records, map global biodiversity on terrain up to 9000 m, and export PNG, SVG or PDF.':'上傳 CSV，製作全球地形與物種分布圖，支援共域圓餅及 PNG、SVG、PDF 匯出。','CSV files only.':'僅接受 CSV 檔案。','Save the file as UTF-8 CSV and try again.':'請另存為 UTF-8 CSV 後重新匯入。','MAP STUDIO':'地圖工作室','EXPORT YOUR MAP':'匯出你的地圖','DISTRIBUTION / WORLD':'全球分布','ELEVATION DISTRIBUTION':'海拔分布','FIELD NOTES / 01':'操作筆記 / 01','LEGEND STUDIO':'圖例工作站','Invalid elevation bands':'海拔分帶設定錯誤。','Invalid elevation analysis':'海拔分析設定錯誤。'};
// Application-owned copy only. Imported taxon names, columns and records are never translated.
export const TEXT={...GUIDE_TEXT,...WORKFLOW_TEXT,
 '僅接受 CSV 檔案。':'CSV files only.','請另存為 UTF-8 CSV 後重新匯入。':'Save the file as UTF-8 CSV and try again.',
 '地圖標示與圖層':'Map labels and layers','地形設定':'Terrain settings','進階資料設定':'Advanced data settings','進階點位設定':'Advanced point settings','進階圖例設定':'Advanced legend settings',
 ...WORLD_TEXT,...CODEGEN_TEXT,...BASEMAP_TEXT,...DETAIL_TEXT,
 '地圖工作室':'Map studio','匯出你的地圖':'Export your map','全球分布':'Distribution / World','操作筆記 / 01':'Field notes / 01',
 '海拔分帶設定錯誤。':'Invalid elevation bands','海拔分析設定錯誤。':'Invalid elevation analysis',
 '上傳 CSV，製作全球地形與物種分布圖，支援共域圓餅及 PNG、SVG、PDF 匯出。':'Upload CSV records, map global biodiversity on terrain up to 9000 m, and export PNG, SVG or PDF.',
 '（依範圍調整）':'(adjusted to extent)',
 "海拔分布":"Elevation distribution",
 "物種海拔分布":"Elevation distribution",
 "物種海拔分布圖":"Elevation distribution",
 "海拔示範":"Elevation demo",
 "原始海拔（CSV）":"Original elevation (CSV)",
 "DEM 推估海拔":"DEM-estimated elevation",
 "CSV 優先；缺值用 DEM":"CSV first; fill missing with DEM",
 "獨立樣點":"Unique sites",
 "全部紀錄":"All records",
 "海拔欄（公尺）":"Elevation column (meters)",
 "海拔來源":"Elevation source",
 "統計單位":"Statistical unit",
 "估算／比對 DEM":"Estimate / compare DEM",
 "取消":"Cancel",
 "顯示紀錄":"Show records",
 "顯示樣本數":"Show sample size",
 "海拔分帶":"Elevation bands",
 "分帶邊界（逗號分隔）":"Band boundaries (comma-separated)",
 "分帶名稱（以 | 分隔）":"Band labels",
 "套用分帶":"Apply bands",
 "下載比對 CSV":"Download comparison CSV",
 "下載摘要 CSV":"Download summary CSV",
 "匯出圖表":"Export chart",
 "尚無可繪製的海拔資料":"No elevation data to plot yet",
 "中位數":"Median",
 "核心範圍（25–75%）":"Core range (25–75%)",
 "最小–最大值":"Minimum–maximum",
 "海拔（m）":"Elevation (m)",
 "無":"None",
 "圖表樣式":"Chart style",
 "語言":"Language",
 "語言試用版：部分進階說明沿用英文。":"Language preview: some advanced notes are in English.",
 "跟隨目前勾選的物種。保留原始值與 DEM 推估值，請依資料來源選擇分析欄位。":"Uses the currently selected taxa. Original and DEM elevations are retained; choose a source appropriate to your records.",
 "DEM 固定以 z12 取樣，不隨地圖縮放改變；格網大小不等於垂直精度。估算需連線，無法取得的點會保留缺值。":"DEM sampling uses fixed zoom 12, independent of map zoom. Grid spacing is not vertical accuracy. Internet is required; failed locations remain missing.",
 "獨立樣點依同物種、同座標合併；同點多筆海拔以中位數代表。海拔單位須為公尺。":"Unique sites merge identical coordinates within each taxon; multiple elevations at a site use their median. Elevations must be in meters.",
 "分帶是自訂視覺背景，不代表通用植群分類。學名斜體沿用樣式面板設定。":"Bands are a custom visual background, not universal vegetation zones. Taxon italics follow the Style panel.",
 "鬚線為最小–最大值；盒子為四分位距；符號為中位數。":"Whiskers: min–max; boxes: interquartile range; symbols: median.",
 "顯示點過多時僅抽樣繪點；統計仍使用全部有效資料。":"Dense point clouds are subsampled for display; statistics use all eligible data.",
 "示範資料 · 非真實採集紀錄":"DEMO DATA · NOT OCCURRENCE RECORDS",
 "分帶邊界須為遞增數字，並以逗號分隔。":"Band boundaries must be increasing comma-separated numbers.",
 "DEM 取樣中…":"Sampling DEM…",
 "DEM 取樣失敗。":"DEM sampling failed.",
 "Invalid elevation bands":"Invalid elevation bands",
 "Invalid elevation analysis":"Invalid elevation analysis",
 "圖例工作站":"Legend studio",
 "關閉圖例工作站":"Close legend studio",
 "點選圖例以編輯；直接拖曳可移動。方向鍵可微調，Shift 加速。":"Click a legend to edit, or drag it to move. Arrow keys nudge; Shift moves faster.",
 "所有圖例":"All legends",
 "物種圖例":"Taxon legend",
 "海拔圖例":"Elevation legend",
 "海深圖例":"Depth legend",
 "河湖圖例":"Rivers & lakes legend",
 "圖例開關不影響底圖；對應圖層開啟時才會顯示。":"Legend switches keep map layers visible. A legend appears when its layer is enabled.",
 "編輯區塊":"Edit legend",
 "自訂標題":"Custom title",
 "留空使用預設標題":"Leave blank for the default title",
 "字型":"Font family",
 "襯線字型 · Georgia":"Serif · Georgia",
 "無襯線字型 · Arial":"Sans serif · Arial",
 "等寬字型":"Monospace",
 "標題字級":"Title size",
 "文字字級":"Text size",
 "標題":"Title",
 "文字":"Text",
 "粗體":"Bold",
 "斜體":"Italic",
 "文字顏色":"Text color",
 "行距（0 為自動）":"Row spacing (0 = auto)",
 "色階高度":"Color bar height",
 "底框":"Panel",
 "白色背景":"White background",
 "外框":"Border",
 "物種顯示名稱":"Taxon display name",
 "圖例顯示名稱":"Legend display name",
 "正體": "Upright",
 "清除局部格式": "Clear name formatting",
 "選取名稱中的文字，再按斜體或正體。": "Select text in the name, then choose Italic or Upright.",
 "僅改圖例文字；CSV、分群與樣點對照表保留原始名稱。":"Changes legend text only. CSV records, groups and site tables retain original names.",
 "重設此圖例":"Reset this legend",
 "調整會立即預覽，並保存至設定、專案及匯出圖檔。":"Edits preview immediately and are retained in settings, projects and exports.",
 "點圖上的圖例可開啟工作站，拖曳各圖例可個別調整位置。":"Click a map legend to open the studio. Drag each legend to position it independently.",
 "此圖例已顯示；修改會立即套用。":"This legend is visible. Edits apply immediately.",
 "此圖例目前隱藏；可開啟圖例或對應圖層。":"This legend is hidden. Enable the legend or its map layer.",
 "圖例設定錯誤。":"Invalid legend settings.",
 "每個物種可選 16 種不同輪廓；圖例與匯出同步。共域圓餅維持圓形，自動分配會循環使用 16 種符號。":"Choose from 16 different silhouettes per taxon, shared by the map, legend and exports. Co-occurrence pies remain circular. Automatic assignment cycles through 16 symbols.",
 "▲ 正三角":"▲ Up triangle",
 "▼ 倒三角":"▼ Down triangle",
 "◀ 左三角":"◀ Left triangle",
 "▶ 右三角":"▶ Right triangle",
 "五邊形":"Pentagon",
 "六邊形":"Hexagon",
 "八邊形":"Octagon",
 "四芒星":"Four-point star",
 "五角星":"Five-point star",
 "六芒星":"Six-point star",
 "上箭頭":"Up arrow",
 "下箭頭":"Down arrow",
 "左箭頭":"Left arrow",
 "右箭頭":"Right arrow",
 "心形":"Heart",
 "水滴":"Teardrop",
 "月牙":"Crescent",
 "沙漏":"Hourglass",
 "蝴蝶結":"Bow tie",
 "V 形":"Chevron",
 "物種、配色與符號":"Taxa, colors & symbols",
 "自動分配符號":"Assign symbols",
 "每個物種可選六種符號；圖例與匯出同步。共域圓餅維持圓形，自動分配會循環使用六種符號。":"Choose from six symbols per taxon, shared by the map, legend and exports. Co-occurrence pies remain circular. Automatic assignment cycles through six symbols.",
 "符號設定錯誤。":"Invalid marker-symbol settings.",
 "● 圓形":"● Circle",
 "■ 方形":"■ Square",
 "▲ 三角形":"▲ Triangle",
 "◆ 菱形":"◆ Diamond",
 "＋ 十字":"＋ Plus",
 "× 叉形":"× Cross",

 "海洋水深漸層":"Continuous ocean depth",
 "水深漸層或等深線開啟時，自動保留海洋底色。":"Ocean fill remains visible whenever continuous bathymetry or contours are enabled.",
 "海深依逐像素高程資料連續配色，範圍為 0–11000 m；可與陸地海拔同時顯示。等深線可另外開關。示範按鈕會替換目前點位及視角。":"Ocean pixels use a continuous 0–11000 m depth palette and can accompany land elevation. Contours have an independent toggle. Demo buttons replace the current records and view.",
 "海深使用 Mapzen／ETOPO1 高程圖磚；近岸及局部精度受原始資料限制。河湖與等深線沿用 Natural Earth 概略圖資。湖泊採統一藍色，不代表湖深。此版不含海溫、鹽度或即時海況。":"Ocean depth uses Mapzen/ETOPO1 elevation tiles; coastal and local detail is limited by the source. Rivers, lakes and contours retain generalized Natural Earth vectors. Lakes use a uniform blue, without implying depth. Sea temperature, salinity and live conditions are not included.",
 "連續海深：":"Continuous ocean bathymetry:",
 "（海域主要使用 ETOPO1），依負高程逐像素轉成連續藍色，使用 0–11000 m 漸層圖例。局部圖磚需連線讀取；縮放及高解析度匯出不會增加原始測量精度。":"(ocean areas primarily use ETOPO1). Negative pixel elevations map to continuous blues with a 0–11000 m gradient legend. Local tiles require internet; zoom and high-resolution exports do not add measurement accuracy.",
 "；等深線採 4.1.0，河流與湖泊採 5.0.0，公共領域資料，原始比例尺 1:10,000,000。海洋地形在 SVG 內為點陣，等深線與河湖保留向量。湖泊未提供水深資料，不適合導航或精確水深查詢。":"; ocean contours use 4.1.0, rivers and lakes use 5.0.0; Public Domain, originally 1:10,000,000. Ocean terrain is embedded raster in SVG; contours, rivers and lakes remain vector paths. Lake depth is not provided. Unsuitable for navigation or precise depth lookup.",
 "SVG 的陸地與海洋地形為嵌入點陣圖，等深線與河湖保留向量；PDF 以圖片儲存，文字不可單獨編輯。":"Land and ocean terrain are embedded raster images in SVG; contours, rivers and lakes remain vectors. PDF is rasterized; its text is not individually editable.",

 "水深分帶或等深線開啟時，自動保留海洋底色。":"Ocean fill remains visible whenever depth bands or contours are enabled.",
 "本版全球河湖圖資未收錄臺灣河川及湖泊；臺灣周邊海深圖層可使用。":"This global rivers/lakes dataset does not include Taiwan rivers or lakes. Ocean bathymetry around Taiwan is available.",
 "SPTopo 測試站 · 陸地與水域製圖":"SPTopo test site · Land & water mapping",
 "海洋與淡水圖層":"Marine & freshwater layers",
 "淡藍海洋底色":"Light-blue ocean fill",
 "海洋水深分帶":"Ocean depth bands",
 "海洋等深線":"Ocean depth contours",
 "主要河川":"Major rivers",
 "湖泊與水庫":"Lakes & reservoirs",
 "試看海洋示範":"Try marine demo",
 "試看淡水示範":"Try freshwater demo",
 "海深由淺至深呈藍色分帶，最深級距為 ≥10000 m；可與陸地海拔同時顯示。示範按鈕會替換目前點位及視角。":"Blue depth bands run from shallow water to ≥10000 m, and can accompany land elevation. Demo buttons replace the current records and view.",
 "使用 Natural Earth 1:10,000,000 概略圖資，適合全球與區域分布圖；不涵蓋所有小溪流、池塘或近岸細節。海深不是點位實測值，湖泊不代表水深。此版不含海溫、鹽度或即時海況。":"Generalized Natural Earth data at 1:10,000,000 suit global and regional distribution maps. Small streams, ponds and coastal detail are incomplete. Depths are not site measurements; lake depth is not represented. Sea temperature, salinity and live conditions are not included.",
 "海洋與淡水：":"Marine & freshwater:",
 "（SRTM Plus），以及河流、湖泊 5.0.0，公共領域資料，原始比例尺 1:10,000,000。海深依 0、200、1000 至 10000 m 分帶，經概略化後不適合導航、局部棲地判定或精確水深查詢。水域圖層隨站提供並延遲載入，SVG 保留向量。":"(SRTM Plus), plus rivers and lakes 5.0.0; Public Domain, originally 1:10,000,000. Depth bands use 0, 200 and 1000–10000 m boundaries. Generalized for cartography, unsuitable for navigation, local habitat assessment or precise depth lookup. Bundled water layers load on demand and remain vector paths in SVG.",
 "水域圖層載入失敗，請重新載入或關閉水域圖層。":"Water layers failed to load. Retry or turn off water layers.",
 "水域圖層正在載入，完成後即可匯出。":"Water layers are loading. Export will be available when ready.",

 "極區斜線區域超出目前底圖範圍；85° 邊界是資料截斷線，不是南極海岸線。":"Hatched polar areas lie outside the current basemap coverage. The 85\u00b0 boundary is a data cutoff, not the Antarctic coastline.",

 "省／州／都道府縣界":"Province / state / prefecture boundaries",
 "省州與一級行政區名稱":"Province / state names",
 "省州界線粗細":"Province boundary width",
 "省州界線使用 Natural Earth 一級行政區圖資；名稱於放大後顯示並避開重疊。臺灣沿用縣市圖層。圖資為概略版本，行政區更動不會即時更新。":"Province/state layers use Natural Earth admin-1 data. Names appear when zoomed in, with overlap avoidance. Taiwan retains its county layers. Boundaries are generalized snapshots and do not update in real time.",
 "省州界線與名稱：":"Province/state boundaries and names:",
 "，界線 5.1.0、名稱 5.1.1，原始比例尺 1:10,000,000，公共領域資料。已簡化供瀏覽器製圖，並非地籍或即時行政區圖資。":", boundary lines 5.1.0 and names 5.1.1, originally at 1:10,000,000 scale, in the public domain. Simplified for browser mapping; not cadastral or live administrative data.",
 "省州界線載入失敗，請按重新載入後再匯出。":"Province/state data failed to load. Select Reload before exporting.",
 "省州界線正在載入，完成後即可匯出。":"Province/state data is loading. Export once loading is complete.",

 "SPTopo｜全球互動製圖":"SPTopo | Global Map Studio",
 "SPTopo 首頁":"SPTopo home",
 "全球生物地形地圖":"Global biodiversity & terrain maps",
 "SPTopo 測試站 · 全球海拔 9000 m":"SPTopo preview · Global elevation to 9000 m",
 "TaiwanBioTopoMaps 正式版":"TaiwanBioTopoMaps stable site",
 "全球示範":"Global demo",
 "臺灣示範":"Taiwan demo",
 "↓ 下載臺灣示範 CSV":"↓ Download Taiwan example CSV",
 "可拖曳及縮放的全球物種分布圖。方向鍵平移，加減鍵縮放。":"Interactive global distribution map. Drag to pan, scroll to zoom, or use arrow and plus/minus keys.",
 "正在準備全球界線…":"Preparing global boundaries…",
 "物種名稱與點位為操作範例，非真實採集紀錄。可切換全球／臺灣示範，或上傳你的 CSV。":"Taxon names and locations are synthetic examples, not occurrence records. Choose the global or Taiwan demo, or upload a CSV.",
 "全球 0–9000 m；臺灣 0–4000 m。保留低海拔細緻色階，4000 m 以上延伸為灰白色；圖例依底圖模式同步切換。":"World: 0–9000 m; Taiwan: 0–4000 m. Detailed low-elevation colors are retained, with gray-to-white colors above 4000 m. The legend follows the basemap mode.",
 "全球陸地與國界：":"Global land and country boundaries:",
 "，比例尺 1:50,000,000，公共領域資料。小島與局部界線受概略圖資精度限制，名稱與邊界沿用來源資料。":", at 1:50,000,000 scale, in the public domain. Small islands and local boundaries are generalized; names and boundaries follow the source snapshot.",
 "（Terrarium），依原始 RGB 解碼公尺值。全球色階為 0–9000 m。海域使用對應的陸地界線遮罩，地形陰影於瀏覽器計算。SRTM、GMTED2010 資料由 USGS 提供；ETOPO1：DOC/NOAA/NESDIS/NCEI。":" (Terrarium), decoded from RGB into meters. The global color scale is 0–9000 m. The selected land boundary masks the sea, and hillshade is computed in the browser. SRTM and GMTED2010 courtesy of USGS; ETOPO1: DOC/NOAA/NESDIS/NCEI.",

 '臺灣局部使用 z8–z12，全球低倍率可使用 z0 起的圖磚。精細與最高品質會載入更多資料；範圍過大時自動降低等級。':'Local Taiwan views use z8–z12; global low-zoom views may start at z0. Detailed and Maximum load more data; large extents reduce the level automatically.',
 '1019 測試站 · 全球範圍試用中':'1019 test site · Global mapping preview','正式網站':'Stable website','全球測試版':'Global preview',
 '臺灣與全球':'Taiwan and the world','底圖模式':'Basemap mode','自動 · 依畫面範圍':'Auto · follow map extent','臺灣與離島':'Taiwan and offshore islands','全球':'World',
 '全球國界':'World country boundaries','國家與地區名稱':'Country and region names',
 '快速定位可選全球、各洲或臺灣。世界底圖為概略界線；臺灣保留原行政界線。全球海拔依縮放載入，需網路連線。':'Choose the world, a continent or Taiwan from quick locations. Global boundaries are generalized; Taiwan retains its existing detailed boundaries. Global terrain follows zoom and requires internet.',
 '座標使用 WGS84；經度 −180° 至 180°、緯度 −85° 至 85°。極區受 Web Mercator 投影限制，跨換日線資料目前以全球視角呈現。':'Use WGS84 longitude −180° to 180° and latitude −85° to 85°. Web Mercator excludes polar extremes; dateline-spanning records currently use a global view.',
 '↓ 下載全球示範 CSV':'↓ Download global example CSV','亞洲':'Asia','西太平洋':'Western Pacific','歐洲':'Europe','非洲':'Africa','美洲':'Americas','大洋洲':'Oceania',
 "圖例自由排版":"Legend layout",
 "圖例位置":"Legend position",
 "右側留白":"Right margin",
 "左側留白":"Left margin",
 "圖內右上":"Inside: top right",
 "圖內左上":"Inside: top left",
 "圖內右下":"Inside: bottom right",
 "圖內左下":"Inside: bottom left",
 "圖內自訂位置":"Inside: custom position",
 "圖例字級":"Legend font size",
 "符號半徑":"Symbol radius",
 "圖例欄數":"Legend columns",
 "水平位置 %":"Horizontal position %",
 "垂直位置 %":"Vertical position %",
 "大量物種時會自動縮小以容納圖例。圖內圖例可移至留白處避開點位；排版會同步至所有圖檔。":"Large legends shrink to fit. Move in-map legends clear of records; layout applies to all exported maps.",
 "樣點編號":"Site IDs",
 "顯示樣點編號":"Show site IDs",
 "編號字級":"Site label size",
 "編號依全部有效資料建立；物種篩選與批次圖共用相同編號。變更座標整併設定會重建編號。":"IDs use all valid records and stay consistent across taxon filters and batch maps. Changing coordinate merging rebuilds IDs.",
 "樣點對照表":"Site reference table",
 "↓ 下載樣點對照 CSV":"↓ Download site reference CSV",
 "含已勾選物種的全部樣點、座標、物種筆數與來源列；批次 ZIP 也會附上各圖對照表。":"Includes all sites for selected taxa, coordinates, taxon counts and source rows. Batch ZIPs include a reference table for each map.",
 "完整專案存檔":"Complete project",
 "↓ 保存完整專案":"↓ Save complete project",
 "開啟完整專案":"Open complete project",
 "將全部 CSV 資料、配色、符號、篩選、視角、版面及輸出選項存成一個 .tbm.json；下次開啟即可恢復。檔案包含原始資料，請自行保管。":"Save all CSV records, colors, filters, camera, layout and export options in one .tbm.json file. Open it to resume. The file contains your original records; keep it safe.",
 "不是支援的完整專案檔。":"Unsupported complete project file.",
 "已載入完整專案。":"Complete project restored.",
 "完整專案讀取失敗：":"Could not load project: ",
 "樣點編號不可用。":"Site IDs are unavailable.",
 'TaiwanBioTopoMaps｜互動製圖':'TaiwanBioTopoMaps | Map Studio',
 '臺灣生物地形地圖':'Taiwan biodiversity & terrain maps',
 'TaiwanBioTopoMaps 首頁':'TaiwanBioTopoMaps home',
 '使用說明':'Help','匯出地圖':'Export map','地圖設定':'Map settings','設定分類':'Settings categories',
 '把分布，放回地景。':'Map distributions in context.','從採集紀錄到一張清楚的地圖。':'Turn field records into a clear map.',
 '01 資料':'01 Data','02 樣式':'02 Style','03 輸出':'03 Export',
 '匯入點位':'Import records','載入示範':'Load demo','選擇 CSV 或拖曳到這裡':'Choose or drop a CSV here',
 '經度、緯度，以及物種或分群欄位':'Longitude, latitude and a taxon or group column',
 '建議使用 UTF-8 編碼，以保留特殊字元。':'Use UTF-8 encoding to preserve special characters.',
 '文字編碼':'Text encoding','Big5（Excel 舊版）':'Big5 (legacy Excel)','↓ 下載範例 CSV':'↓ Download sample CSV',
 'CSV 在瀏覽器內處理，原始資料不會上傳。':'CSV files are processed in your browser; raw records are not uploaded.',
 '圖例標題':'Legend title','物種':'Species','分群':'Groups',
 '欄位對應':'Column mapping','自動辨識':'Auto-detected','經度 Longitude':'Longitude','緯度 Latitude':'Latitude','物種／分群':'Taxon / group',
 '↓ 下載排除資料與原因':'↓ Download excluded records & reasons','物種與配色':'Taxa & colors','全選':'Select all',
 '取消勾選以篩選；點色塊調整顏色。':'Uncheck to filter; select a swatch to change its color.',
 '畫面比例':'Page aspect ratio','比例預設':'Aspect preset','5:4 · 原始橫式':'5:4 · Original landscape','4:3 · 橫式':'4:3 · Landscape','3:2 · 橫式':'3:2 · Landscape','16:9 · 寬螢幕':'16:9 · Widescreen','1:1 · 正方形':'1:1 · Square','4:5 · 直式':'4:5 · Portrait','3:4 · 直式':'3:4 · Portrait','2:3 · 直式':'2:3 · Portrait','9:16 · 長直式':'9:16 · Tall portrait','自訂寬高':'Custom dimensions',
 '寬（cm）':'Width (cm)','高（cm）':'Height (cm)','⇄ 交換寬高':'⇄ Swap width & height',
 '25 × 20 cm；預覽與所有匯出格式使用同一比例。':'25 × 20 cm; preview and all exports share the same aspect ratio.',
 '寬、高各 5–60 cm；比例可介於 1:4–4:1。地圖維持正確比例；可拖曳、縮放或按 ↺ 重新定位。':'Width and height: 5–60 cm each; aspect ratio: 1:4–4:1. The map is uniformly scaled. Pan, zoom or use ↺ to refit.',
 '地圖範圍':'Map extent','快速定位':'Jump to','臺灣本島與鄰近島嶼':'Taiwan & nearby islands','臺灣與離島（含金門、馬祖）':'Taiwan & offshore islands (incl. Kinmen, Matsu)','臺灣＋金門':'Taiwan + Kinmen','金門（放大）':'Kinmen (detail)','馬祖（放大）':'Matsu (detail)','澎湖':'Penghu','綠島':'Lyudao (Green Island)','蘭嶼':'Lanyu (Orchid Island)','龜山島':'Guishan Island','小琉球':'Xiaoliuqiu','依目前點位':'Fit selected records','自訂範圍':'Custom extent',
 '最小經度':'West longitude','最大經度':'East longitude','最小緯度':'South latitude','最大緯度':'North latitude','套用範圍':'Apply extent',
 '彩色海拔':'Elevation colors','顯示海拔底圖':'Show elevation','地形陰影 Hillshade':'Hillshade','陰影強度':'Shadow strength','進階地形設定':'Advanced terrain settings','光源方位 °':'Light azimuth °','光源高度 °':'Light altitude °','DEM 精細度':'DEM detail','自動 · 依地圖範圍':'Auto · Match map extent','快速 · 較少圖磚':'Fast · Fewer tiles','精細 · 提高一級':'Detailed · One level higher','最高品質 · 局部可達 z12':'Maximum · Up to z12 locally',
 '自動模式會隨縮放範圍使用 z8–z12；精細與最高品質需要連線並載入更多圖磚。圖磚過多時會自動降低一級，避免瀏覽器卡住。':'Auto uses z8–z12 according to the map extent. Detailed and Maximum require internet access and load more tiles. The level steps down automatically when too many tiles would be needed.',
 '點位與共域':'Markers & co-occurrence','同點整併為共域圓餅':'Merge co-occurring taxa into pies','圓餅比例':'Pie proportions','出現／未出現：各物種等比例':'Presence: equal share for each taxon','樣本數：依紀錄筆數比例':'Count: share by number of records','座標整併：小數位數':'Coordinate merging: decimal places','2 位':'2 places','3 位':'3 places','4 位':'4 places','5 位（與原稿相同）':'5 places (original default)','6 位':'6 places','點位半徑':'Marker radius','共域物種越多，圓餅稍大':'Increase pie size with co-occurring taxa',
 '圖層與圖例':'Layers & legend','縣市界線':'County boundaries','鄉鎮界線':'Township boundaries','縣市名稱':'County names','鄉鎮名稱':'Township names','經緯度外框':'Coordinate frame','經緯網格':'Graticule','指北針':'North arrow','比例尺':'Scale bar','共用物種圖例':'Shared taxon legend','物種名稱斜體':'Italic taxon names','簡潔版：只留底圖與點位':'Minimal: basemap & markers only',
 '讓地圖進入你的研究。':'Bring your map into your research.',
 '匯出目前範圍與已勾選物種。圖檔不含網站操作介面；示範資料會加註示範標記。':'Export the current extent and selected taxa, without interface controls. Demo exports are marked as examples.',
 '檔名前綴':'Filename prefix','檔案格式':'File format','PNG · 圖片':'PNG · Image','SVG · 可編輯點位與界線':'SVG · Editable markers & boundaries','PDF · 高解析度圖片嵌入':'PDF · Embedded high-resolution image','圖檔寬度':'Image width','1,500 px · 快速預覽':'1,500 px · Quick preview','3,000 px · 約 305 dpi':'3,000 px · Approx. 305 dpi','5,906 px · 約 600 dpi':'5,906 px · Approx. 600 dpi',
 'SVG 的海拔與陰影仍為嵌入式點陣圖。PDF 以圖片儲存，文字不可單獨編輯。':'SVG terrain and hillshade remain embedded raster images. PDF is rasterized; its text is not individually editable.',
 '↓ 匯出目前地圖':'↓ Export current map','↓ 全部＋各物種（ZIP）':'↓ All + individual taxa (ZIP)',
 '批次使用目前勾選物種；每張圖維持相同範圍、物種配色與已勾選物種的共用圖例。':'Batch export uses selected taxa. All maps keep the same extent, taxon colors and a shared legend of the selected taxa.',
 '保留製圖設定':'Save map settings','↓ 下載設定 JSON':'↓ Download settings JSON','讀取設定 JSON':'Load settings JSON',
 '保存範圍、樣式、欄位、配色與符號，不包含原始 CSV；下次先匯入相同資料，再讀取設定。':'Save extent, style, language, column mapping, colors and symbols without the raw CSV. Reimport the same records before loading these settings.',
 '專注在資料，讓地景說話。':'Focus on records. Let the landscape speak.',
 '地圖工作區':'Map workspace','地圖預覽':'Map preview','資料檢視':'Data table','示範資料':'Demo data','你的下一張分布圖':'Your next distribution map','有效紀錄':'Valid records','顯示點位':'Shown sites',
 '可拖曳及縮放的臺灣物種分布圖。方向鍵平移，加減鍵縮放。':'Interactive Taiwan distribution map. Drag or use arrow keys to pan; use plus and minus to zoom.',
 '放大':'Zoom in','縮小':'Zoom out','定位目前點位':'Fit selected records','回到所選範圍':'Refit selected extent','正在準備臺灣行政區界線…':'Loading Taiwan administrative boundaries…','準備海拔圖層':'Preparing elevation tiles','重新載入':'Retry',
 '目前使用示範資料。':'Demo data are currently shown.',
 'Species A–E 與點位為操作範例，非真實採集紀錄。上傳你的 CSV 即可替換。':'Species A–E and their coordinates are examples, not occurrence records. Upload your CSV to replace them.',
 '點位資料':'Record table','↓ 篩選後 CSV':'↓ Filtered CSV','← 上一頁':'← Previous','下一頁 →':'Next →','拖曳平移 · 滾輪縮放 · 指向點位查看組成':'Drag to pan · Scroll to zoom · Hover over markers for composition','圖資來源與方法 ↗':'Data sources & methods ↗',
 '關閉說明':'Close help','從 CSV 到分布圖':'From CSV to a distribution map','匯入資料：':'Import records: ',
 'CSV 第一列需是欄位名稱，經緯度使用 WGS84 十進位；支援常見英文及中文欄位。重複紀錄會保留，並納入「樣本數」比例。':'Use a header row and WGS84 decimal coordinates. Common English and Chinese column names are recognized. Duplicate records are retained and included in count-based pies.',
 '調整樣式：':'Adjust style: ',
 '選擇畫面比例或自訂寬高，再調整範圍、地形陰影、圓餅比例與小數位數。座標分組採四捨六入五成雙，與 R 的 round() 相同；它是分格整併，並非半徑搜尋。':'Choose an aspect ratio or custom dimensions, then adjust extent, hillshade, pie proportions and decimal precision. Coordinates use ties-to-even rounding, the same rule as R round(). This groups coordinate cells; it is not a radius search.',
 '匯出：':'Export: ',
 'PNG 為完整圖片；SVG 保留向量點位、界線與文字，地形為點陣；PDF 嵌入高解析度圖片。批次輸出保持相同地圖範圍與完整圖例。':'PNG is a complete raster image. SVG preserves vector markers, boundaries and text with raster terrain. PDF embeds a high-resolution image. Batch maps retain the same extent and full legend.',
 '資料來源':'Data sources',
 '行政界線：內政部國土測繪中心開放圖資，由':'Administrative boundaries: open data from Taiwan’s Ministry of the Interior, NLSC, converted by ',
 '轉為 TopoJSON，再解碼為 GeoJSON。包含 22 縣市、368 鄉鎮市區。這是簡化後的歷史版本，並非即時更新的行政界線。':' to TopoJSON and decoded as GeoJSON. Includes 22 counties/cities and 368 townships/districts. This is a simplified historical snapshot, not a live boundary update.',
 '海拔：':'Elevation: ',
 '（Terrarium），依原始 RGB 解碼公尺值；色階沿用 MAP_TW.R，海域以臺灣陸地界線遮罩。地形陰影於瀏覽器計算。SRTM、GMTED2010 資料由 USGS 提供；ETOPO1：DOC/NOAA/NESDIS/NCEI。':' (Terrarium), decoded from RGB into meters. Colors follow MAP_TW.R; the Taiwan land boundary masks the sea. Hillshade is computed in the browser. SRTM and GMTED2010 courtesy of USGS; ETOPO1: DOC/NOAA/NESDIS/NCEI.',
 '投影為 Web Mercator（EPSG:3857），比例尺按畫面中心緯度計算。網頁與 R 的繪圖引擎不同，因此字型、陰影與符號大小不會逐像素一致。高解析度輸出是增加圖檔像素，不會增加 DEM 精度。':'Maps use Web Mercator (EPSG:3857); scale bars use the center latitude. Browser and R rendering differ, so fonts, shading and symbols are not pixel-identical. Larger exports add image pixels, not source DEM resolution.',
 '全球 z1 與臺灣 z8 圖磚隨網站提供；更精細的層級或其他範圍需向 AWS 讀取。資料來源會保留在圖檔 metadata，以及批次下載的來源說明中。':'Global z1 and Taiwan z8 tiles are bundled. Higher detail or other extents load from AWS. Sources are included in image metadata and batch-download source notes.',
 'Terrain Tiles 資料署名':'Terrain Tiles attribution',
 '不分組（Point）':'No grouping (Point)','來源列':'Source row',
 'CSV 引號後有多餘文字，請檢查分隔符號。':'Unexpected text after a closing CSV quote. Check delimiters.',
 'CSV 有未關閉的雙引號。':'CSV contains an unclosed double quote.',
 '需要標題列與至少一列資料。':'A header and at least one data row are required.',
 '欄位名稱不可空白或重複。':'Column names must be nonempty and unique.',
 '請分別指定不同的經度與緯度欄位。':'Choose different columns for longitude and latitude.',
 '缺少座標':'Missing coordinates','座標不是數字':'Non-numeric coordinates','超出經緯度或 Web Mercator 範圍':'Outside coordinate or Web Mercator limits','沒有可定位的點位。':'No records are available to fit.',
 '寬、高請填入 5–60 cm 的數值。':'Enter width and height between 5 and 60 cm.',
 '畫面比例請介於 1:4 與 4:1 之間。':'Choose an aspect ratio between 1:4 and 4:1.',
 '匯出寬度無效。':'Invalid export width.',
 '請改選 Big5 或另存為 UTF-8 CSV。':'Try Big5 encoding or save the CSV as UTF-8.',
 '請輸入有效範圍：最小值須小於最大值，緯度介於 −85° 與 85°。':'Enter a valid extent: minimum values must be smaller than maximum values, and latitude must lie between −85° and 85°.',
 '請填寫全部範圍。':'Fill in all four extent values.',
 '不是支援的地圖設定檔。':'Unsupported map settings file.','設定數值超出範圍。':'A setting is outside its allowed range.','圓餅比例設定錯誤。':'Invalid pie proportion setting.','圖磚層級或座標精度錯誤。':'Invalid terrain zoom or coordinate precision.','地圖視角設定錯誤。':'Invalid map camera settings.','已套用製圖設定。':'Map settings applied.',
 '設定檔欄位與目前 CSV 不符，請先匯入相同資料。':'The settings columns do not match the current CSV. Import the same dataset first.',
 '行政界線尚未載入。':'Administrative boundaries are still loading.','請至少選擇一個有有效座標的物種。':'Select at least one taxon with valid coordinates.',
 '海拔圖磚載入失敗。請重新載入，或在樣式中關閉海拔底圖。':'Elevation tiles failed to load. Retry, or turn off elevation in Style.',
 '目前範圍的海拔仍在載入，完成後即可匯出。':'Elevation for this extent is still loading. Export when loading completes.',
 '正在繪製圖檔…':'Rendering map…','正在整理 ZIP…':'Preparing ZIP…','圖檔已準備好。':'Your files are ready.','匯出失敗；可先降低解析度再試。':'Export failed. Try a smaller image width.',
 'PNG 建立失敗；請降低圖檔尺寸。':'PNG creation failed. Try a smaller image size.',
 'DEM 讀取逾時':'DEM request timed out','DEM 圖磚載入失敗':'DEM tile failed to load','行政界線無法載入。':'Administrative boundaries could not be loaded.','請重新整理網站。':'Please reload the website.',
 '彩色海拔已關閉 · 行政區底圖':'Elevation off · Administrative basemap'
};
export const MESSAGES={...WORKFLOW_MESSAGES,
 ...WORLD_MESSAGES,...CODEGEN_MESSAGES,...BASEMAP_MESSAGES,...DETAIL_MESSAGES,
 csvRowMismatch:['第 {row} 列欄位數與標題不同；含逗號的文字需加雙引號。','Row {row} has a different number of fields. Quote text containing commas.'],
 largeImage:['圖檔為 {w} × {h} px，請降低匯出寬度後再試。','The image is {w} × {h} px. Reduce the export width and retry.'],
 terrainStatus:['海拔 {loaded}/{total} · DEM z{z}','Elevation {loaded}/{total} · DEM z{z}'],
 failedTiles:[' · {n} 張載入失敗',' · {n} failed'],
 analysisStatus:['有效海拔 {n}/{total} 筆；缺值 {missing} 筆。','Eligible elevations: {n}/{total}; missing: {missing}.'],demProgress:['DEM 圖磚 {done}/{total}；失敗點位 {failed}。','DEM tiles {done}/{total}; failed locations: {failed}.'],demFailedCount:['{n} 個點位無法取得 DEM，保留缺值；可重試。','DEM unavailable for {n} locations; retained as missing. Retry is available.'],
 editLegend:['編輯{name}；拖曳移動','Edit {name}; drag to move'],
 markerShape:['{group} 的符號','Symbol for {group}'],
 waterReady:['水域圖層已就緒','Water layers ready'],waterLoading:['水域圖層載入中…','Loading water layers…'],waterFailed:['水域圖層載入失敗','Water layers failed'],waterDepth:['海深 (m)','Water depth (m)'],waterRivers:['河川','Rivers'],
 polarCoverage:['{edge} 以外：超出目前底圖範圍','Beyond {edge}: outside basemap coverage'],
 admin1Ready:['省州圖層已就緒','Province/state layer ready'],admin1Loading:['省州圖層載入中…','Loading province/state layer…'],admin1Failed:['省州圖層載入失敗','Province/state layer failed to load'],
 pageHint:['{w} × {h} cm；預覽與所有匯出格式使用同一比例。','{w} × {h} cm; preview and all exports share the same aspect ratio.'],
 dpi:['{pixels} px · 約 {dpi} dpi','{pixels} px · Approx. {dpi} dpi'],
 output:['輸出 {w} × {h} px。','Output: {w} × {h} px.'],
 precision:['在 {lat}°N 附近，每格約 {east}（東西）× {north}（南北）。這是座標分格，非距離半徑。','Near {lat}°N, each cell is about {east} (E–W) × {north} (N–S). This is coordinate-cell grouping, not a radius.'],
 validation:['{valid} 列有效 · {invalid} 列排除','{valid} valid rows · {invalid} excluded'],
 invalidHint:['；請檢查欄位對應與座標。','; check column mapping and coordinates.'],
 demoBadge:['示範資料 · {n} 個分群','Demo data · {n} groups'],
 color:['{group} 的顏色','Color for {group}'],
 imported:['已匯入 {file}','Imported {file}'],
 importFailed:['匯入失敗：{reason}','Import failed: {reason}'],
 selectedRows:['目前篩選 {selected} / {total} 列有效資料','Showing {selected} / {total} valid records'],
 recordCount:['{n} 筆','{n} records'],
 configFailed:['設定讀取失敗：{reason}','Could not load settings: {reason}'],
 exported:['已匯出 {file}','Exported {file}'],
 rendering:['正在繪製 {i}/{n}：{name}','Rendering {i}/{n}: {name}'],
 batchDone:['完成：全部＋{n} 個物種，已打包 ZIP。','Done: combined map + {n} taxa packed into ZIP.'],
 exportFailed:['匯出失敗：{reason}','Export failed: {reason}'],
 legendSpecies:['物種','Species'],legendGroups:['分群','Groups'],
 groups:['物種／分群','Groups'],elevation:['海拔（m）','Elevation (m)'],demoMap:['示範資料 · 非真實採集紀錄','DEMO DATA · NOT OCCURRENCE RECORDS']
};
const STORAGE_KEY='SPTopo.languagePreference';
export const normalizeLanguage=value=>Object.hasOwn(LANGUAGES,value)?value:'en';
const localize=(text,lang)=>{if(lang==='zh-Hans')return ZH_HANS[text]??text;const key=text.trim(),value=LOCALE_TEXT[lang]?.[key];return value===undefined?text:text.replace(key,value);};
export function readLanguage(storage){
 try{
  const prefs=storage??globalThis.localStorage;
  const chosen=prefs?.getItem(STORAGE_KEY);
  if(chosen!=null)return normalizeLanguage(chosen);
  // Earlier versions automatically saved Traditional Chinese on first load.
  const legacy=prefs?.getItem('WorldBioTopoMaps.language');
  return legacy==='zh-Hant'?'en':normalizeLanguage(legacy);
 }catch{return 'en';}
}
let language='en';
export const getLanguage=()=>language;
export function setLanguage(value,storage){language=normalizeLanguage(value);try{(storage??globalThis.localStorage)?.setItem(STORAGE_KEY,language);}catch{}return language;}
export function tx(key,values={},lang=language){const pair=MESSAGES[key];if(!pair)throw Error('Unknown translation key: '+key);return (lang==='zh-Hant'?pair[0]:lang==='zh-Hans'?localize(pair[0],lang):localize(pair[1],lang)).replace(/\{(\w+)\}/g,(_,name)=>String(values[name]??''));}
export function t(text,lang=language){text=STATIC_COPY[String(text)]??String(text);if(lang==='zh-Hant')return text;const dynamic=dynamicTranslation(text,lang);if(dynamic!==null)return dynamic;if(lang==='zh-Hans')return localize(text,lang);return localize(Object.hasOwn(TEXT,text)?TEXT[text]:text,lang);}
function dynamicTranslation(text,lang){let m;
 if((m=text.match(/^第 (\d+) 列欄位數與標題不同；含逗號的文字需加雙引號。$/)))return tx('csvRowMismatch',{row:m[1]},lang);
 if((m=text.match(/^圖檔為 (\d+) × (\d+) px，請降低匯出寬度後再試。$/)))return tx('largeImage',{w:m[1],h:m[2]},lang);
 if((m=text.match(/^海拔 (\d+)\/(\d+) · DEM z(\d+)(（依範圍調整）)?(?: · (\d+) 張載入失敗)?$/)))return tx('terrainStatus',{loaded:m[1],total:m[2],z:m[3]},lang)+(m[4]?' '+t('（依範圍調整）',lang):'')+(m[5]?tx('failedTiles',{n:m[5]},lang):'');
 return null;
}
const originalText=new WeakMap(),originalAttrs=new WeakMap();
const ignored='[data-user-content],#analysisPlot,#legendHandles,#legendEditTaxon,#groupList,#tableHead,#tableBody,#tooltip,#fileLabel,#lonCol,#latCol,#groupCol,#analysisColumn,#languageSelect,script,style';
// The initial HTML is English. Keep the source keys in the same WeakMaps
// used by applyLanguage, before the app creates dynamic or user-owned nodes.
function rememberEnglishDefaults(doc){
 const keys=new Map(Object.entries(TEXT).map(([key,en])=>[en.trim(),key]));
 function source(raw,el){
  const en=raw.trim();
  let key=keys.get(en);
  // Distinct source strings share these English translations.
  if(en==='Fit selected records')key=el.id==='fitBtn'?'定位目前點位':'依目前點位';
  if(en==='Elevation distribution')key=el.id==='analysisPlot'?'物種海拔分布圖':el.id==='elevationTab'?'海拔分布':'物種海拔分布';
  return key ? raw.replace(TEXT[key] || en,()=>key) : raw;
 }
 const walker=doc.createTreeWalker(doc.body,4);
 let node;
 while((node=walker.nextNode())){
  const el=node.parentElement;
  if(!el||el.closest(ignored))continue;
  const raw=source(node.nodeValue,el);
  if(raw!==node.nodeValue)originalText.set(node,raw);
 }
 for(const el of doc.querySelectorAll('[aria-label],[title],[placeholder]')){
  if(el.closest(ignored)&&!['languageSelect','analysisPlot','codePreview'].includes(el.id))continue;
  const attrs={};
  for(const key of ['aria-label','title','placeholder']){
   if(el.hasAttribute(key))attrs[key]=source(el.getAttribute(key),el);
  }
  originalAttrs.set(el,attrs);
 }
}
if(globalThis.document?.body)rememberEnglishDefaults(document);
export function applyLanguage(root=document){
 const doc=root.ownerDocument||root;doc.documentElement.lang=language;doc.documentElement.dir=language==='ar'?'rtl':'ltr';
 const walker=doc.createTreeWalker(root.body||root,4);let node;
 while((node=walker.nextNode())){if(node.parentElement?.closest(ignored))continue;const raw=originalText.get(node)??node.nodeValue,trim=raw.trim();if(!originalText.has(node))originalText.set(node,raw);if(Object.hasOwn(TEXT,trim)||Object.hasOwn(STATIC_COPY,trim))node.nodeValue=raw.replace(trim,t(trim));}
 for(const el of root.querySelectorAll('[aria-label],[title],[placeholder]')){if(el.closest(ignored)&&!['languageSelect','analysisPlot','codePreview'].includes(el.id))continue;let attrs=originalAttrs.get(el);if(!attrs){attrs={};for(const key of ['aria-label','title','placeholder'])if(el.hasAttribute(key))attrs[key]=el.getAttribute(key);originalAttrs.set(el,attrs);}for(const [key,value] of Object.entries(attrs))el.setAttribute(key,t(value));}
 doc.title=language==='zh-Hant'?'SPTopo｜生物多樣性與物種分布製圖 · Biodiversity Occurrence Mapping':language==='en'?'SPTopo – Free Species Distribution Mapping Tool':t('SPTopo｜全球互動製圖')+' · Biodiversity Occurrence Mapping';const description=doc.querySelector('meta[name=description]');if(description)description.content=language==='zh-Hant'?'免費的全球生物地形製圖工具。 Create species occurrence maps with topography, bathymetry, elevation summaries and reproducible R scripts.':language==='en'?'Create species occurrence maps from CSV coordinates with global terrain and ocean depth. Export PNG, SVG or PDF maps and reproducible R scripts with SPTopo.':t('上傳 CSV，製作全球地形與物種分布圖，支援共域圓餅及 PNG、SVG、PDF 匯出。')+' Biodiversity occurrence mapping and reproducible R scripts.';const select=doc.getElementById('languageSelect');if(select)select.value=language;const button=doc.getElementById('languageBtn');if(button){button.textContent=language==='en'?'中文':'EN';button.setAttribute('aria-label',language==='en'?'切換為繁體中文':'Switch to English');button.title=language==='en'?'繁體中文':'English';button.setAttribute('aria-pressed',String(language==='en'));}
}
