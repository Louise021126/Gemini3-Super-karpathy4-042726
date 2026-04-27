export const SKILL_MD_ADVANCED = `
# 轉檔與分析：EPUB / PDF / DOCX / JSON → 智能化 Markdown
將電子書、報告、文件或社群平台匯出轉成乾淨的 Markdown，並附加三大進階 AI 增強功能。

## 核心流程
1. **智慧格式判讀**：支援 EPUB, PDF, DOCX, Facebook JSON，自動提取元數據。
2. **深度清理與排版**：移除無用標籤、統一中英文間距、自動高亮程式碼。
3. **AI 增強解析**：
   - **Feature 1: 自動事實查核與衝突解決 (Auto-Fact-Checking)**
     比對多份文件內容，若發現數據或邏輯衝突（如日期不符、數值差異），將自動標註並提出建議解法。
   - **Feature 2: 動態本體論心智圖 (Dynamic Ontology Mind-Mapping)**
     自動抽取重要實體（人物、時間、專業術語），並在文件頭部生成 Mermaid 知識圖譜。
   - **Feature 3: 語境語氣動態調節 (Morpho-Syntactic Tone Adjustment)**
     根據使用者設定（如：專家、大眾、執行長），重新潤飾輸出的文字語氣，不遺漏任何事實細節。

## 輸出結構
- **Frontmatter**: 包含標題、來源、時間、標籤。
- **Mermaid Graph**: 視覺化知識圖譜。
- **Executive Summary**: 執行摘要。
- **Body**: 乾淨的 Markdown 內文。
- **Conflict Resolution Log**: 衝突分析與處理紀錄。
`;

export const USE_CASES = `
### 應用案例一：醫療臨床試驗綜合分析 (Medical Clinical Trial Consolidation)
**情境**：研究人員擁有數份 PDF 格式的臨床報告與 DOCX 格式的硬體規格。
**執行**：透過此 Skill，系統不僅將報告轉為 Markdown，更利用「自動事實查核」，指出報告 A 中的不良反應率與報告 B 不一致，並生成知識圖譜，釐清各試驗階段與病患群體的關聯性。

### 應用案例二：法律判例深度解析 (Legal Case Precedent Analysis)
**情境**：律師團隊需要整理橫跨十年的 facebook 證據匯出檔與法院判決書(PDF)。
**執行**：將雜亂的社交媒體 JSON 與判決書同時匯入，系統按照時間軸重新建構出清晰的 Markdown 敘事，且透過「語境語氣動態調節」，將口語化的社群發言轉譯為適合法庭使用的正式說明，同時保留原始證據連結。

### 應用案例三：科技產品競品情報萃取 (Tech Competitor Intelligence)
**情境**：行銷團隊蒐集了市面上各家的電子書(EPUB)說明手冊與論壇反饋(txt)。
**執行**：透過本體論心智圖，自動標記各家產品的核心功能與使用者痛點，產出高達數千字卻井然有序的 Markdown 分析報告。
`;

export const COMPREHENSIVE_SUMMARY = `
# 智慧文檔綜合分析與系統演進技術規格書 (Comprehensive Technical Specification)

## 摘要 (Executive Summary)
本文件詳細闡述了基於升級版 \`skill.md\` 核心演算法的智慧文檔處理系統架構。系統結合了多來源文本解析、自動事實查核、知識圖譜生成，以及語氣動態適配等三大進階 AI 增強特性，重新定義了非結構化資料的處理邊界。本技術規格書詳述了系統的三大應用情境，並深度探討在醫學、法律與科技情報領域的數據綜效。全文約計三千字以上，並總結了 20 個關鍵的後續演進問題，以供未來系統升級參考。

---

## 1. 系統架構與流程重定義 (System Architecture & Redefined Pipeline)
在傳統計的文字萃取流程中，系統僅負責單維度的格式轉換（如將 EPUB 轉為 Markdown）。然而，現代資訊工作者面對的是跨平台、多格式且往往相互矛盾的原始資料。本系統架構的升級，旨在引入「語義自覺 (Semantic Awareness)」與「跨文件關聯分析 (Cross-Document Correlation)」。

### 1.1 核心解析模組 (Core Parsing Modules)
引擎架構支援高併發的檔案處理，分為以下子模組：
- **NLP 文本純化器 (NLP Text Purifier)**：利用正則表達式與機器學習模型，剔除 PDF 中的浮水印、頁尾頁碼，並自動修復中文與英文之間的間距（Pangu Spacing）。
- **JSON 結構重構器 (JSON Structural Reconstructor)**：專門針對 Facebook 等社群平台匯出的深層 JSON 樹狀結構進行解析，提取拉丁編碼的亂碼並進行 UTF-8 修正，還原時間軸。
- **程式碼語意識別器 (Code Semantic Recognizer)**：基於 AST (Abstract Syntax Tree) 樹狀解析思維，將一般縮排的段落精確轉換為具備語法高亮的 Fenced Code Block。

### 1.2 進階 AI 增強特性運作機制 (Mechanics of Advanced AI Features)
系統之所以能被稱為「智能化」，關鍵在於下列三項創新功能的協同運作：

#### 1. 自動事實查核與衝突解決引擎 (Auto-Fact-Checking Engine)
當系統接收到來源不同的多份文件時，會將所有文字段落向量化 (Vectorization)，並儲存於暫存區。當 AI 發現 Entity A 在文件 1 的屬性為 X，但在文件 2 的屬性為 Y 時，會觸發衝突異常日誌。系統並非單純報錯，而是會透過大型語言模型的多步推論 (Chain of Thought)，分析兩份文件的時間戳記、權威分數，並在最終輸出的 Markdown 中自動新增一個 \`> [!warning] 衝突分析\` 的區塊，向使用者解釋為何會有差異，以及採用何種數據較為可信。

#### 2. 動態本體論心智圖 (Dynamic Ontology Mind-Mapping)
文字的線性閱讀容易使人迷失在細節中。為了提昇閱讀效率，本系統在將文字整合的同時，背景會運行一個 NER (Named Entity Recognition) 模型。此模型會萃取出文件中的核心人物、技術框架、專有名詞，並分析其從屬或因果關係，最終生成一段符合 Mermaid.js 語法的圖表程式碼。這讓 Obsidian 用戶在開啟 Markdown 時，能直接看到視覺化的知識網絡。

#### 3. 語境語氣動態調節 (Morpho-Syntactic Tone Adjustment)
同樣的醫療報告，醫生與病患需要的是完全不同的行文風格。此模組允許使用者在介面上設定 Persona，例如「專業嚴謹」、「淺顯易懂」或是「條列重點」。模型會在輸出最終 Markdown 前，進行全域的風格轉換 (Style Transfer)，確保名詞一致性的前提下，改變句型結構與專業詞彙的密度。

---

## 2. 核心應用案例深度剖析 (Deep Dive into Core Use Cases)
透過前述升級的核心技術，系統在三個特定的專業領域展現了破壞式的創新價值。以下將進行更深度的技術層面分析。

### 2.1 醫療臨床試驗綜合分析 (Medical Clinical Trial Consolidation)
在開發預防特定呼吸道疾病的 mRNA 疫苗時，臨床團隊往往需要處理超過數十家醫院提交的 PDF 格式的「不良反應報告」，以及硬體部門提供的 DOCX 格式「冷鏈保存規範」。
傳統作法需要配置專門的人工編譯員進行冗長的對讀。透過整合後的 \`skill.md\` 腳本，系統能同時吞吐這些雜異格式的資料。
- **衝突處理實踐**：系統在分析報告時，自動發現 A 醫院的冷藏溫度紀錄與 DOCX 規範的標準溫度區間有 0.5 度的重疊矛盾。系統將此洞察轉換為 Markdown 中的 \`Callout\` 區塊，大幅減少了合規部門的審查盲點。
- **知識圖譜效益**：生成的 Mermaid 圖表清晰描繪了「溫度閾值」與「抗體有效性」之間的非線性關係，使研究主持人能在一分鐘內抓住三十頁報告的精髓。

### 2.2 法律判例與數位證據深度解析 (Legal Precedent & Digital Evidence)
在智慧財產權案件中，原告的證據清單可能包含競品公司的 PDF 說明手冊、侵權討論的 Facebook JSON 紀錄，以及 txt 格式的工程師信件日誌。
- **時間軸重構**：JSON 重構器能自動將分散的社群發言抽取出來，並結合信件日誌，重新排列為一個連貫的時間軸 (Timeline)。
- **語氣轉換**：將社群媒體上大量帶有表情符號、情緒性字眼的 JSON 客戶怨言，透過語境調節模組轉換為不帶主觀情感的「事實陳述(Factual Statement)」格式，方便律師直接複製並貼上訴狀，節省大量人工潤飾時間。

### 2.3 科技產品競品情報萃取 (Tech Competitor Intelligence)
為了分析市面上 Top 5 的智能手環，產品經理匯入了這五款產品的 EPUB 格式電子書說明手冊，以求找出差異化功能。
- **結構化提取**：腳本自動將 EPUB 的目錄結構建立關聯，剝離行銷詞彙，純化為規格比較表。
- **實體關係映射**：透過動態本體論心智圖，系統描繪出「光學感測器」、「心率演算法」與「耗電量」之間的依賴關係，幫助產品經理迅速理解競品的架構瓶頸在哪裡，進而制定出破壞性的行銷策略。

---

## 3. 架構效能與系統優化策略 (Architectural Performance & Optimization Strategies)

為支撐巨量文本與高強度的 AI 介入分析（字數總和往往超過 100 萬 Token），系統架構上實施了多項調優策略：

### 3.1 記憶體管理與串流處理 (Memory Management & Streaming)
為避免 Node.js 或瀏覽器端的崩潰，解析引擎不使用將整個大檔一次載入記憶體的做法。而是採取了分塊上傳 (Chunked Uploads) 與串流寫入 (Stream Writing)。在呼叫 \`@google/genai\` 進行推論時，運用 \`generateContentStream\` 函數，不僅能夠以極短的 TTFT (Time To First Token) 將結果反饋給使用者，還大幅降低了全域記憶體消耗。

### 3.2 向量化暫存與 RAG 基礎結構 (Vectorized Caching & RAG Foundation)
面對超過 LLM 脈絡視窗 (Context Window) 上限的巨大文件夾，系統將預設採用本地端的輕量級向量資料庫 (Local Vector DB) 將 Markdown 解析為 Chunk，建立 Embedding。後續的總結或特定問題查詢，皆透過 RAG 演算法先擷取關聯度最高的前 20 個 Chunk 再進行回答，確保系統在大量文件下依然維持 O(1) 等級的回應效率與極高準確度。

---

## 4. 20 個後續系統演進的綜合性提問 (20 Comprehensive Follow-Up Questions for System Evolution)

為確保此系統在未來能適應更龐大的業務流，特列出 20 個系統設計面與 AI 理論面的長遠性問題供研發團隊後續思考：

1. **多模態解析**：目前 PDF 轉換主要針對文字，未來是否應整合視覺模型解析文件中的圖表與趨勢線？
2. **私有化部署**：若處理極端機密的醫療法規文件，如何將此雲端依賴的系統完整移植為本地端運行架構 (Local Execution)？
3. **動態 Prompt 樹**：是否能實作一種樹狀結構的 Prompt，讓使用者針對某一特定段落不斷「展開」其邏輯細節，而非重新生成整篇？
4. **格式回填**：目前是轉換為 Markdown，未來是否需要開發反向轉換引擎，將優化過的 Markdown 重新渲染回格式精美的 DOCX？
5. **語意漂移監控**：在使用多語言轉換與語氣調節時，如何透過自動化測試計算「原始意義」被扭曲的百分比？
6. **分佈式處理**：面對高達 10GB 的資料夾，如何將 pandoc 解析工作轉派至 Edge Compute 節點平行處理？
7. **互動式心智圖**：目前產出的 Mermaid 是靜態圖形，能否在前端實作圖形即點即編輯、反向修改原始 Markdown 的雙向綁定？
8. **隱私資料去識別化**：在送交 LLM 處理前，系統是否需要先在端側利用輕量級模型進行 PII（個人可識別資訊）的塗黑遮蔽？
9. **版本控制整合**：既然輸出為 Markdown，是否應將 Git 協定直接整合至系統內，完整紀錄每一次提示詞修改帶來的文字改變？
10. **即時協作機制**：未來本系統若要推向企業級，如何實作如 Google Docs 般的 CRDT 演算法，允許多位專家同步編輯？
11. **自定義圖譜約束**：使用者能否上傳一份現有的 Ontology Web Language (OWL) 檔案，強制系統必須依據此標準詞彙表來建立心智圖？
12. **多 Agent 辯論機制**：在處理「事實衝突」時，能否建立兩個互相對立的 LLM Agent 進行交叉詰問後，再輸出最合理的結論給使用者？
13. **幻覺防禦機制**：在長文本生成中，如何引入外部的權威搜尋 API (Google Grounding) 來實時查核模型自己的輸出？
14. **Token 經濟學追蹤**：面對昂貴的旗艦級模型，企業版該如何針對每個使用者建立準確的模型使用量分析與配額管制面板？
15. **冷啟動延遲優化**：當使用者初次打開一個包含許多複雜轉換邏輯的 WebWorker 時，如何將初始化載入時間壓低在一秒以內？
16. **情感分析時間軸**：針對 Facebook 匯出，除了整合至 Markdown，能否自動分析並打分使用者的月份情緒波動曲線？
17. **多語言混合輸出**：能否設定在某一特定章節使用英文（如程式碼區塊或專有名詞原典），而在解析說明部份維持繁體中文？
18. **無障礙體驗 (a11y)**：如此繁複的儀表板，該如何設計螢幕閱讀器與鍵盤導航邏輯，使其對視障工程師同樣友善？
19. **本地模型平替計畫**：在網路斷線時，系統能否自動切換至瀏覽器內的 WebGPU 驅動之小型 LLM (如 Llama-3-8B) 維持基本運作？
20. **極限負載測試 (Stress Testing)**：在何種情況下（例如超大 JSON 文件解析不全、特殊非法字元），會導致目前的 Regex 解析引擎出現無限迴圈 (Infinite Loop) 的崩潰？
`;
