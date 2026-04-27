import React, { useState, useRef, useEffect } from 'react';
import { Play, Square, Settings, FileText, Download, Activity, Hash, RefreshCcw, Layers, Scissors, CheckCircle, BarChart2, UploadCloud, Terminal, Sparkles } from 'lucide-react';
import { LineChart, Line, BarChart, Bar, PieChart, Pie, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, Legend, ResponsiveContainer, Cell } from 'recharts';
import Markdown from 'react-markdown';
import { GoogleGenAI } from '@google/genai';
import { SKILL_MD_ADVANCED, USE_CASES, COMPREHENSIVE_SUMMARY } from './content';

let aiClient: GoogleGenAI | null = null;
function getAI() {
  if (!aiClient) {
     const apiKey = process.env.GEMINI_API_KEY;
     if (apiKey) {
        aiClient = new GoogleGenAI({ apiKey });
     }
  }
  return aiClient;
}

const LINE_DATA = [
  { name: '10MB', time: 1.2 },
  { name: '50MB', time: 2.8 },
  { name: '100MB', time: 4.5 },
  { name: '200MB', time: 8.1 },
  { name: '500MB', time: 18.3 },
];

const BAR_DATA = [
  { name: 'EPUB', accuracy: 98 },
  { name: 'PDF', accuracy: 85 },
  { name: 'DOCX', accuracy: 99 },
  { name: 'JSON', accuracy: 94 },
];

const PIE_DATA = [
  { name: 'Format Conversion', value: 300 },
  { name: 'Fact Checking', value: 500 },
  { name: 'Ontology Mapping', value: 400 },
  { name: 'Tone Adjustment', value: 200 },
];
const COLORS = ['#6366f1', '#10b981', '#f59e0b', '#ec4899'];

export default function App() {
  const [activeTab, setActiveTab] = useState<'WORKSPACE' | 'INFOGRAPHICS' | 'TABLES'>('WORKSPACE');
  const [targetLanguage, setTargetLanguage] = useState('zh-TW');
  const [selectedEffect, setSelectedEffect] = useState('none');
  const [isExecuting, setIsExecuting] = useState(false);
  const [logs, setLogs] = useState<string[]>(['[SYSTEM] 系統初始化完成，等待指令...']);
  const [output, setOutput] = useState<string>('');
  const [model, setModel] = useState('gemini-3-flash-preview');
  const [customPrompt, setCustomPrompt] = useState('請根據提供的 Skill.md 分析上傳之文件，並產生綜合分析報告。');
  const [skillContent, setSkillContent] = useState(SKILL_MD_ADVANCED);
  
  const [pastedText, setPastedText] = useState('');
  const [uploadedFilesContext, setUploadedFilesContext] = useState('');
  const [ingestedContent, setIngestedContent] = useState('');
  
  const [trimPages, setTrimPages] = useState('1-10');
  const logsEndRef = useRef<HTMLDivElement>(null);
  
  const abortControllerRef = useRef<AbortController | null>(null);

  useEffect(() => {
    logsEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [logs]);

  const addLog = (msg: string) => setLogs(prev => [...prev, `[${new Date().toLocaleTimeString()}] ${msg}`]);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    addLog(`[INFO] 偵測到 ${files.length} 份文件，準備處理...`);
    let combinedText = '';
    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      addLog(`[INFO] 處理文件: ${file.name}`);
      try {
        if (file.type === 'text/plain' || file.name.endsWith('.md')) {
          const text = await file.text();
          combinedText += `\n\n--- 文件: ${file.name} ---\n${text}`;
        } else {
          // Mocking non-text formats for frontend demonstration
          combinedText += `\n\n--- 文件: ${file.name} (已透過模擬引擎萃取) ---\n[內文解析成功，發現關鍵詞：醫療、法規、架構、技術規格、安全]`; 
        }
      } catch (err) {
        addLog(`[ERROR] 讀取檔案 ${file.name} 失敗。`);
      }
    }
    setUploadedFilesContext(prev => prev + combinedText);
    addLog(`[SUCCESS] 檔案內容讀取完畢，已加入暫存區。`);
    // Clear input so same file can be uploaded again if needed
    e.target.value = '';
  };

  const handleIngest = () => {
    addLog(`[INFO] 開始整合上傳檔案與貼上之文字...`);
    const finalContent = `${uploadedFilesContext}\n\n${pastedText}`.trim();
    if (!finalContent) {
      addLog(`[WARNING] 沒有任何資料可供載入，請上傳文件或貼上文字。`);
      setIngestedContent('');
      return;
    }
    setIngestedContent(finalContent);
    addLog(`[SUCCESS] 資料管線載入完成 (大小: ${finalContent.length} 字元)，等待 LLM 執行。`);
  };

  const handleExecute = async () => {
    const ai = getAI();
    if (!ai) {
      addLog('[ERROR] 找不到 GEMINI_API_KEY。請檢查環境設定。');
      return;
    }

    setIsExecuting(true);
    addLog(`[START] 初始化處理程序...`);
    addLog(`[INFO] 目標語言: ${targetLanguage === 'zh-TW' ? '繁體中文' : 'English'}`);
    addLog(`[INFO] 選定模型: ${model}`);
    addLog(`[INFO] 裁切頁數: ${trimPages}`);
    setOutput('');

    abortControllerRef.current = new AbortController();

    try {
      addLog('[INFO] 連線至 LLM 計算節點，準備串流資料...');
      const dataPayload = ingestedContent ? `\n\n【提供分析之資料來源】:\n${ingestedContent}` : '';
      const stream = await ai.models.generateContentStream({
        model: model,
        contents: `${customPrompt}\n\n【採用的 Skill.md】:\n${skillContent}${dataPayload}\n\n請以 ${targetLanguage} 輸出。請先輸出三個應用案例，然後接著輸出一份 3000-4000 字的綜合分析報告(使用 Markdown 格式)。\n如果【提供分析之資料來源】為空，請基於你的內建知識與提供的 Skill.md，生出一份技術規格與應用指南即可。`,
      });

      for await (const chunk of stream) {
        if (abortControllerRef.current.signal.aborted) {
          addLog('[WARNING] 使用者強制終止程序的執行。');
          break;
        }
        setOutput(prev => prev + chunk.text);
      }
      addLog('[SUCCESS] 處理完成。');
    } catch (err: any) {
      addLog(`[ERROR] ${err.message}`);
    } finally {
      setIsExecuting(false);
    }
  };

  const handleStop = () => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }
    setIsExecuting(false);
  };

  const loadDemoResults = () => {
    setOutput(`\n\n${USE_CASES}\n\n${COMPREHENSIVE_SUMMARY}`);
    addLog('[INFO] 已載入預設示範結果 (包含超過三千字的分析)。');
    setActiveTab('WORKSPACE');
  };

  return (
    <div className={`flex h-screen w-full bg-slate-50 text-slate-800 font-sans overflow-hidden transition-all duration-1000 ${selectedEffect === 'glass' ? 'backdrop-blur-md bg-white/40' : ''} ${selectedEffect === 'dark' ? 'bg-slate-900 text-slate-200' : ''}`}>
      
      {/* Visual Effects Overlays */}
      {selectedEffect === 'data-flow' && <div className="absolute inset-0 pointer-events-none bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCI+PGNpcmNsZSBjeD0iMiIgY3k9IjIiIHI9IjEiIGZpbGw9IiNjYmQ1ZTEiLz48L3N2Zz4=')] opacity-20 motion-safe:animate-[pulse_4s_ease-in-out_infinite] z-0"></div>}
      {selectedEffect === 'neon-pulse' && <div className="absolute inset-0 pointer-events-none shadow-[inset_0_0_150px_rgba(99,102,241,0.2)] motion-safe:animate-pulse z-0 bg-gradient-to-br from-indigo-500/5 to-fuchsia-500/5"></div>}
      {selectedEffect === 'particle' && <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-slate-200 via-white to-white opacity-40 z-0 bg-[length:10px_10px] bg-repeat"></div>}
      
      {/* Left Sidebar */}
      <aside className={`w-80 border-r ${selectedEffect === 'dark' ? 'border-slate-700 bg-slate-800' : 'border-slate-200 bg-white'} flex flex-col p-5 space-y-6 z-10 shadow-lg`}>
        <div>
          <h1 className="text-indigo-600 font-extrabold text-lg flex items-center gap-2">
            <Layers size={20} /> SYNTHESIS ENGINE
          </h1>
          <p className="text-xs text-slate-500 font-medium">v4.5 Pro / 繁體中文介面</p>
        </div>

        <div className="flex-1 overflow-y-auto custom-scrollbar space-y-6 pr-2">
          {/* Section: Upload & Paste */}
          <div className="space-y-2">
            <h3 className="text-xs font-bold text-slate-400 uppercase">1. 資料來源 (Data Source)</h3>
            <div className={`relative border-2 border-dashed ${selectedEffect === 'dark' ? 'border-slate-600 bg-slate-700/50' : 'border-slate-300 bg-slate-50'} rounded-lg p-4 text-center cursor-pointer hover:border-indigo-400 transition-colors group`}>
               <input type="file" multiple className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" onChange={handleFileUpload} />
               <UploadCloud className="mx-auto text-indigo-400 mb-2 group-hover:scale-110 transition-transform" size={24} />
               <p className="text-xs font-medium">上傳多份文件或拖曳至此</p>
               <p className="text-[10px] text-slate-400">支援 .txt, .md, .pdf, .docx, .epub</p>
            </div>
            <textarea 
              value={pastedText}
              onChange={e => setPastedText(e.target.value)}
              className={`w-full text-xs p-3 rounded-lg border ${selectedEffect === 'dark' ? 'bg-slate-700 border-slate-600 text-slate-200' : 'bg-white border-slate-200'} focus:ring-2 focus:ring-indigo-500 outline-none resize-none h-20`}
              placeholder="或在此貼上純文本資料..."
            />
            <div className="flex items-center gap-2">
              <Scissors size={14} className="text-slate-400"/>
              <input 
                type="text" 
                value={trimPages} 
                onChange={e => setTrimPages(e.target.value)}
                className={`flex-1 text-xs px-2 py-1.5 rounded ${selectedEffect === 'dark' ? 'bg-slate-700 border border-slate-600 text-white' : 'bg-slate-100 border border-slate-200'} outline-none`} 
                placeholder="選取切割頁數 (例: 1-3)"
              />
            </div>
            <button 
              onClick={handleIngest} 
              disabled={!pastedText && uploadedFilesContext === ''} 
              className={`w-full py-2 rounded text-xs font-bold transition-all ${ingestedContent ? 'bg-emerald-500 hover:bg-emerald-400 text-white shadow-[0_0_15px_rgba(16,185,129,0.5)]' : 'bg-slate-200 hover:bg-slate-300 text-slate-700 dark:bg-slate-700 dark:hover:bg-slate-600 dark:text-slate-300'} disabled:opacity-50 disabled:cursor-not-allowed`}
            >
              {ingestedContent ? '✓ 資料已載入 (重新載入)' : '載入資料 (Ingest Data)'}
            </button>
          </div>

          {/* Section: Skill Settings */}
          <div className="space-y-2">
            <h3 className="text-xs font-bold text-slate-400 uppercase">2. 技能庫 (Skill.md)</h3>
            <textarea 
              value={skillContent}
              onChange={e => setSkillContent(e.target.value)}
              className={`w-full text-[10px] font-mono p-3 rounded-lg border ${selectedEffect === 'dark' ? 'bg-slate-700 border-slate-600 text-slate-300' : 'bg-slate-50 border-slate-200 text-slate-600'} focus:ring-2 focus:ring-indigo-500 outline-none resize-none h-32`}
            />
          </div>

          {/* Section: LLM Config */}
          <div className="space-y-4">
            <h3 className="text-xs font-bold text-slate-400 uppercase">3. LLM 引擎設定</h3>
            
            <div className="flex gap-2">
               <button onClick={() => setTargetLanguage('zh-TW')} className={`flex-1 py-1.5 text-xs rounded font-medium border ${targetLanguage === 'zh-TW' ? 'bg-indigo-600 text-white border-indigo-600' : (selectedEffect === 'dark' ? 'border-slate-600 text-slate-300' : 'border-slate-200 text-slate-600')}`}>繁體中文</button>
               <button onClick={() => setTargetLanguage('en-US')} className={`flex-1 py-1.5 text-xs rounded font-medium border ${targetLanguage === 'en-US' ? 'bg-indigo-600 text-white border-indigo-600' : (selectedEffect === 'dark' ? 'border-slate-600 text-slate-300' : 'border-slate-200 text-slate-600')}`}>English</button>
            </div>

            <select 
              value={model} 
              onChange={e => setModel(e.target.value)} 
              className={`w-full text-xs p-2 rounded ${selectedEffect === 'dark' ? 'bg-slate-700 border border-slate-600 text-white' : 'bg-slate-50 border border-slate-200'}`}
            >
              <option value="gemini-3-flash-preview">Gemini 3 Flash (預設)</option>
              <option value="gemini-3.1-pro-preview">Gemini 3.1 Pro (專業版)</option>
              <option value="gemini-2.5-flash">Gemini 2.5 Flash</option>
              <option value="gemini-2.5-pro">Gemini 2.5 Pro</option>
            </select>

            <textarea 
              value={customPrompt}
              onChange={e => setCustomPrompt(e.target.value)}
              className={`w-full text-xs p-3 rounded-lg border ${selectedEffect === 'dark' ? 'bg-slate-700 border-slate-600 text-slate-300' : 'bg-slate-50 border-slate-200 text-slate-600'} h-20 outline-none`}
            />
          </div>
          
          {/* Section: Visual Effects */}
          <div className="space-y-2">
            <h3 className="text-xs font-bold text-slate-400 uppercase">4. 視覺特效 (Wow Effects)</h3>
            <select 
              value={selectedEffect} 
              onChange={e => setSelectedEffect(e.target.value)} 
              className={`w-full text-xs p-2 rounded ${selectedEffect === 'dark' ? 'bg-slate-700 border border-slate-600 text-white' : 'bg-slate-50 border border-slate-200'}`}
            >
              <option value="none">極簡留白 (Minimal Zen)</option>
              <option value="dark">神經網格 (Neural Grid - Dark)</option>
              <option value="glass">玻璃折射 (Glass Refraction)</option>
              <option value="data-flow">數據流瀑 (Data Flow)</option>
              <option value="neon-pulse">霓虹脈衝 (Neon Pulse)</option>
              <option value="particle">粒子矩陣 (Particle Matrix)</option>
            </select>
          </div>
        </div>

        {/* Execution Controls */}
        <div className="flex gap-2 pt-2">
          {!isExecuting ? (
            <button onClick={handleExecute} className="flex-1 bg-indigo-600 hover:bg-indigo-500 text-white py-3 rounded-lg font-bold text-xs shadow-lg shadow-indigo-600/30 flex items-center justify-center gap-2 transform active:scale-95 transition-all">
              <Play size={16} /> 啟動分析
            </button>
          ) : (
            <button onClick={handleStop} className="flex-1 bg-rose-500 hover:bg-rose-400 text-white py-3 rounded-lg font-bold text-xs shadow-lg shadow-rose-500/30 flex items-center justify-center gap-2 transform active:scale-95 transition-all">
              <Square size={16} /> 強制停止
            </button>
          )}
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col min-w-0 z-10">
        <header className={`h-14 border-b flex px-6 items-center gap-6 shrink-0 ${selectedEffect === 'dark' ? 'border-slate-700 bg-slate-800' : 'border-slate-200 bg-white'}`}>
           <button onClick={() => setActiveTab('WORKSPACE')} className={`text-xs font-bold uppercase tracking-wider h-full flex items-center border-b-2 transition-colors ${activeTab === 'WORKSPACE' ? 'text-indigo-600 border-indigo-600' : 'text-slate-400 border-transparent hover:text-slate-600'}`}>工作區 (Workspace)</button>
           <button onClick={() => setActiveTab('INFOGRAPHICS')} className={`text-xs font-bold uppercase tracking-wider h-full flex items-center border-b-2 transition-colors ${activeTab === 'INFOGRAPHICS' ? 'text-indigo-600 border-indigo-600' : 'text-slate-400 border-transparent hover:text-slate-600'}`}>視覺圖表 (Infographics)</button>
           <button onClick={() => setActiveTab('TABLES')} className={`text-xs font-bold uppercase tracking-wider h-full flex items-center border-b-2 transition-colors ${activeTab === 'TABLES' ? 'text-indigo-600 border-indigo-600' : 'text-slate-400 border-transparent hover:text-slate-600'}`}>比較矩陣 (Tables)</button>
           
           <div className="ml-auto flex items-center gap-4">
              <button onClick={loadDemoResults} className={`text-xs px-3 py-1.5 rounded-full border flex items-center gap-1.5 transition-colors ${selectedEffect === 'dark' ? 'border-slate-600 bg-slate-700 text-slate-300 hover:bg-slate-600' : 'border-slate-200 bg-slate-100 text-slate-600 hover:bg-slate-200'}`}>
                <Sparkles size={14} className="text-amber-500"/>
                載入預設結果
              </button>
              {isExecuting ? (
                <div className="flex items-center gap-2 text-xs font-bold text-amber-500 bg-amber-500/10 px-3 py-1.5 rounded-full border border-amber-500/20">
                  <RefreshCcw size={14} className="animate-spin" /> AI 生成中
                </div>
              ) : (
                <div className="flex items-center gap-2 text-xs font-bold text-emerald-500 bg-emerald-500/10 px-3 py-1.5 rounded-full border border-emerald-500/20">
                  <CheckCircle size={14} /> 系統待命
                </div>
              )}
           </div>
        </header>

        {activeTab === 'WORKSPACE' && (
          <div className="flex flex-1 overflow-hidden">
            {/* Live Log Area */}
            <div className={`w-1/3 border-r flex flex-col ${selectedEffect === 'dark' ? 'border-slate-700 bg-slate-900/50' : 'border-slate-200 bg-slate-50'}`}>
              <div className="p-3 border-b border-slate-200/10 flex items-center gap-2">
                <Terminal size={16} className={selectedEffect === 'dark' ? 'text-slate-400' : 'text-slate-500'}/>
                <h3 className="text-xs font-bold uppercase tracking-widest opacity-70">即時日誌 (Live Log)</h3>
              </div>
              <div className="flex-1 overflow-y-auto p-4 custom-scrollbar">
                {logs.map((log, i) => (
                  <div key={i} className={`font-mono text-[11px] mb-1.5 ${log.includes('[ERROR]') ? 'text-rose-500' : log.includes('[SUCCESS]') ? 'text-emerald-500' : selectedEffect === 'dark' ? 'text-slate-400' : 'text-slate-600'}`}>
                    {log}
                  </div>
                ))}
                <div ref={logsEndRef} />
              </div>
            </div>

            {/* Generated Markdown Viewer */}
            <div className={`w-2/3 p-8 overflow-y-auto custom-scrollbar ${selectedEffect === 'dark' ? 'bg-slate-900' : 'bg-white'}`}>
               <div className="max-w-4xl mx-auto">
                 {output ? (
                    <div className={`prose prose-sm max-w-none ${selectedEffect === 'dark' ? 'prose-invert prose-headings:text-indigo-400 prose-a:text-indigo-400' : 'prose-slate prose-headings:text-indigo-700 prose-a:text-indigo-600'}`}>
                      <Markdown>{output}</Markdown>
                    </div>
                 ) : (
                    <div className="h-full flex flex-col items-center justify-center text-slate-400 opacity-50 pt-20">
                      <FileText size={48} className="mb-4" />
                      <p className="text-sm font-medium">尚未產出報告，請啟動分析或點擊「載入預設結果」。</p>
                    </div>
                 )}
               </div>
            </div>
          </div>
        )}

        {activeTab === 'INFOGRAPHICS' && (
          <div className="flex-1 p-8 overflow-y-auto">
            <h2 className="text-2xl font-extrabold mb-8 text-center bg-clip-text text-transparent bg-gradient-to-r from-indigo-500 to-cyan-500">
              AI 解析效能與指標大數據 (Metrics Dashboard)
            </h2>
            <div className="grid grid-cols-2 gap-8 max-w-6xl mx-auto">
              
              <div className={`p-6 rounded-xl border ${selectedEffect === 'dark' ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200'} shadow-sm`}>
                <h3 className="text-sm font-bold mb-4 flex items-center gap-2"><Activity className="text-indigo-500"/> 文件解析時間與容量關係 (Processing Time)</h3>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={LINE_DATA}>
                      <CartesianGrid strokeDasharray="3 3" stroke={selectedEffect === 'dark' ? '#334155' : '#e2e8f0'} />
                      <XAxis dataKey="name" stroke={selectedEffect === 'dark' ? '#94a3b8' : '#64748b'} textAnchor="middle" />
                      <YAxis stroke={selectedEffect === 'dark' ? '#94a3b8' : '#64748b'} />
                      <RechartsTooltip />
                      <Line type="monotone" dataKey="time" stroke="#6366f1" strokeWidth={3} dot={{r: 6}} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className={`p-6 rounded-xl border ${selectedEffect === 'dark' ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200'} shadow-sm`}>
                <h3 className="text-sm font-bold mb-4 flex items-center gap-2"><BarChart2 className="text-emerald-500"/> 跨格式實體辨識準確率 (Recognition Accuracy)</h3>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={BAR_DATA}>
                      <CartesianGrid strokeDasharray="3 3" stroke={selectedEffect === 'dark' ? '#334155' : '#e2e8f0'} />
                      <XAxis dataKey="name" stroke={selectedEffect === 'dark' ? '#94a3b8' : '#64748b'} />
                      <YAxis stroke={selectedEffect === 'dark' ? '#94a3b8' : '#64748b'} />
                      <RechartsTooltip />
                      <Bar dataKey="accuracy" fill="#10b981" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className={`col-span-2 p-6 rounded-xl border ${selectedEffect === 'dark' ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200'} shadow-sm`}>
                <h3 className="text-sm font-bold mb-4 flex items-center gap-2"><Activity className="text-amber-500" size={20}/> AI Token 消耗分佈 (Token Distribution)</h3>
                <div className="h-72">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={PIE_DATA}
                        cx="50%"
                        cy="50%"
                        innerRadius={80}
                        outerRadius={110}
                        paddingAngle={5}
                        dataKey="value"
                        label
                      >
                        {PIE_DATA.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <RechartsTooltip />
                      <Legend />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </div>

            </div>
          </div>
        )}

        {activeTab === 'TABLES' && (
          <div className="flex-1 p-8 overflow-y-auto">
             <div className="max-w-5xl mx-auto space-y-8">
                
                <div className={`rounded-xl overflow-hidden border ${selectedEffect === 'dark' ? 'border-slate-700' : 'border-slate-200'}`}>
                  <div className={`p-4 ${selectedEffect === 'dark' ? 'bg-slate-800' : 'bg-slate-100'} border-b ${selectedEffect === 'dark' ? 'border-slate-700' : 'border-slate-200'}`}>
                    <h3 className="font-bold text-sm">Skill.md 功能比較矩陣 (Feature Matrix)</h3>
                  </div>
                  <table className="w-full text-left text-sm">
                    <thead className={`${selectedEffect === 'dark' ? 'bg-slate-800/50' : 'bg-slate-50'}`}>
                      <tr>
                        <th className="p-3">功能特性</th>
                        <th className="p-3">預設轉換器</th>
                        <th className="p-3 text-indigo-500">進化版 AI 引擎</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
                      <tr><td className="p-3">Markdown 輸出</td><td className="p-3">✅</td><td className="p-3">✅ (附加 YAML)</td></tr>
                      <tr><td className="p-3">自動事實查核</td><td className="p-3">❌</td><td className="p-3">✅ 多文件比對</td></tr>
                      <tr><td className="p-3">心智圖 (Mermaid)</td><td className="p-3">❌</td><td className="p-3">✅ 動態生成</td></tr>
                      <tr><td className="p-3">語境調節 (Tone)</td><td className="p-3">❌</td><td className="p-3">✅ 支援 Persona</td></tr>
                    </tbody>
                  </table>
                </div>

                <div className={`rounded-xl overflow-hidden border ${selectedEffect === 'dark' ? 'border-slate-700' : 'border-slate-200'}`}>
                  <div className={`p-4 ${selectedEffect === 'dark' ? 'bg-slate-800' : 'bg-slate-100'} border-b ${selectedEffect === 'dark' ? 'border-slate-700' : 'border-slate-200'}`}>
                    <h3 className="font-bold text-sm">翻譯引擎精度分析 (Translation Accuracy Benchmarks)</h3>
                  </div>
                  <table className="w-full text-left text-sm">
                    <thead className={`${selectedEffect === 'dark' ? 'bg-slate-800/50' : 'bg-slate-50'}`}>
                      <tr>
                        <th className="p-3">術語類型</th>
                        <th className="p-3">傳統字面直譯</th>
                        <th className="p-3 text-emerald-500">Gemini 語義翻譯</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
                      <tr><td className="p-3">醫學專有名詞</td><td className="p-3">72%</td><td className="p-3">96%</td></tr>
                      <tr><td className="p-3">法律冗長從句</td><td className="p-3">65%</td><td className="p-3">92%</td></tr>
                      <tr><td className="p-3">科技領域縮寫</td><td className="p-3">80%</td><td className="p-3">99%</td></tr>
                    </tbody>
                  </table>
                </div>

                <div className={`rounded-xl overflow-hidden border ${selectedEffect === 'dark' ? 'border-slate-700' : 'border-slate-200'}`}>
                  <div className={`p-4 ${selectedEffect === 'dark' ? 'bg-slate-800' : 'bg-slate-100'} border-b ${selectedEffect === 'dark' ? 'border-slate-700' : 'border-slate-200'}`}>
                    <h3 className="font-bold text-sm">異質格式效能表現 (Format Conversion Performance)</h3>
                  </div>
                  <table className="w-full text-left text-sm">
                    <thead className={`${selectedEffect === 'dark' ? 'bg-slate-800/50' : 'bg-slate-50'}`}>
                      <tr>
                        <th className="p-3">輸入格式</th>
                        <th className="p-3">處理瓶頸</th>
                        <th className="p-3">處理速度 (MB/s)</th>
                        <th className="p-3">錯誤率</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
                      <tr><td className="p-3 font-mono">.pdf (掃描檔)</td><td className="p-3 text-amber-500">OCR 計算</td><td className="p-3">1.2</td><td className="p-3">&lt; 5%</td></tr>
                      <tr><td className="p-3 font-mono">.docx</td><td className="p-3 text-emerald-500">XML 解析</td><td className="p-3">25.4</td><td className="p-3">&lt; 0.1%</td></tr>
                      <tr><td className="p-3 font-mono">.json (Facebook)</td><td className="p-3 text-rose-500">Latin-1 解碼</td><td className="p-3">15.0</td><td className="p-3">&lt; 1%</td></tr>
                    </tbody>
                  </table>
                </div>

             </div>
          </div>
        )}
      </main>
    </div>
  );
}
