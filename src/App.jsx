import React, { useState, useEffect, useRef } from 'react';
import {
  Calendar, CheckSquare, Info, MapPin, User,
  ExternalLink, Settings, Edit3, Save,
  Plane, Coffee, Hotel, CalendarDays, Link as LinkIcon, PlusCircle, Trash2, Shield, TrendingUp, ArrowUp, ArrowDown, X, Gift, PhoneCall, FileText, Image as ImageIcon, Upload, Loader2, Copy, Check, Printer, Table, Flag, Monitor, Smartphone, Sun, Moon, Download, Search, BookOpen, Globe, Lock, HelpCircle, Car, RotateCcw, KeyRound, CheckCircle2, AlertTriangle, Navigation, Wrench, ChevronUp, ChevronDown
} from 'lucide-react';
import { initializeApp } from 'firebase/app';
import { getFirestore, doc, getDoc } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyAzO6RTxbdgy1eOUJzWVXa10BD09TBZYCc",
  authDomain: "tourapp-d7926.firebaseapp.com",
  projectId: "tourapp-d7926",
  storageBucket: "tourapp-d7926.firebasestorage.app",
  messagingSenderId: "907439445985",
  appId: "1:907439445985:web:c86296309a31a8c3eea4a0"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

const defaultData = {
  brandName: "Lowge securities",
  eventTitle: "12月Semicon JP",
  eventLocation: "東京",
  eventDate: "2026.12.1 — 12.03",
  activeEvent: null,
  itinerary: {
    1: { date: "9/13", weekday: "週日", title: "集合出發", events: [
      { time: "09:40", endTime: "13:50", icon: "plane", title: "JL96 台北松山 → 東京羽田", subtitle: "TSA → HND\n日本航空", note: "請攜帶護照 9:45 松山機場集合", mapUrl: "" },
      { time: "13:00", endTime: "", icon: "hotel", title: "東急STAY銀座", subtitle: "飯店入住休息", note: "", mapUrl: "" }
    ]},
    2: { date: "9/14", weekday: "週一", title: "企業參訪", events: [
      { time: "10:00", endTime: "11:00", icon: "pin", title: "FAMIMA PARK 麻布台", subtitle: "東京都港区虎ノ門5丁目2-10", note: "大廳集合", mapUrl: "" },
      { time: "11:30", endTime: "", icon: "coffee", title: "穴子や 神谷町 (星鰻)", subtitle: "東京都港区虎ノ門5-3-10 1F", note: "", mapUrl: "" },
      { time: "13:00", endTime: "", icon: "activity", title: "伊藤忠商事", subtitle: "加藤宏基 / IR部長代行\n意えりか / IR部シニアマネジャー", note: "東京都港区赤坂2丁目17-22", mapUrl: "" },
      { time: "14:30", endTime: "15:30", icon: "activity", title: "泛太平洋國際控股", subtitle: "根本 眞悠", note: "東京都渋谷区道玄坂2-25-12 8F", mapUrl: "" }
    ]},
    3: { date: "9/15", weekday: "週二", title: "企業參訪", events: [
      { time: "10:00", endTime: "11:00", icon: "activity", title: "三住集團", subtitle: "IR室總經理 示野功雄 部長", note: "東京都千代田区九段南1-6-5", mapUrl: "" },
      { time: "11:45", endTime: "", icon: "coffee", title: "美食米門 品川港南", subtitle: "日式定食\n東京都港区港南2-16-3 1F", note: "", mapUrl: "" },
      { time: "13:00", endTime: "", icon: "activity", title: "豐田通商", subtitle: "IR室 室長 高木麻也子\n木下真智子、加藤周平", note: "東京都港区港南2-3-13", mapUrl: "" },
      { time: "14:30", endTime: "15:30", icon: "activity", title: "川崎重工", subtitle: "IR部長の勝野弘之\nIR課長の杉原淳史", note: "東京都港区海岸1-14-5", mapUrl: "" }
    ]},
    4: { date: "9/16", weekday: "週三", title: "企業參訪", events: [
      { time: "10:00", endTime: "11:00", icon: "activity", title: "住友商事", subtitle: "永井 祐介\nインベスターリレーションズ部 部長", note: "大手町プレイス", mapUrl: "" },
      { time: "11:30", endTime: "", icon: "coffee", title: "焼肉会席 ともび", subtitle: "燒肉\n東京都港区西新橋1-1-1 2F", note: "", mapUrl: "" },
      { time: "13:00", endTime: "", icon: "activity", title: "龜甲萬", subtitle: "片桐 大輔 コーポレートコミュニケーション部\n高坂 知世 コーポレートコミュニケーション部", note: "東京都港区西新橋2-1-1", mapUrl: "" },
      { time: "14:30", endTime: "15:30", icon: "activity", title: "兼松", subtitle: "東京都千代田区丸の内2-7-2 16F", note: "", mapUrl: "" }
    ]},
    5: { date: "9/17", weekday: "週四", title: "企業參訪", events: [
      { time: "10:00", endTime: "11:00", icon: "activity", title: "丸紅", subtitle: "IR 関 芳樹、水谷 空良、矢口 諒", note: "大手町1-4-2", mapUrl: "" },
      { time: "11:30", endTime: "", icon: "coffee", title: "Delirium Cafe Tokyo", subtitle: "排餐\n東京都千代田区霞が関3-2-6 1F", note: "", mapUrl: "" },
      { time: "13:30", endTime: "14:30", icon: "activity", title: "雙日控股", subtitle: "IR課 課長 村田千尋\nIR課 上級主任 本間裕大", note: "東京都千代田区内幸町2-1-1", mapUrl: "" }
    ]},
    6: { date: "9/18", weekday: "週五", title: "電玩展參訪", events: [
      { time: "10:00", endTime: "10:30", icon: "guide", title: "東京電玩展 TGS 2026", subtitle: "千葉市美浜区中瀬2-1 幕張メッセ", note: "幕張メッセ", mapUrl: "" },
      { time: "10:30", endTime: "11:30", icon: "guide", title: "CAPCOM 卡普空", subtitle: "攤位07-S01\n(含遊戲試玩30分+攤位導覽)", note: "", mapUrl: "" },
      { time: "12:00", endTime: "", icon: "coffee", title: "會場美食區", subtitle: "會場自由用餐", note: "", mapUrl: "" },
      { time: "13:30", endTime: "14:00", icon: "guide", title: "Gungho 玩和線上娛樂", subtitle: "攤位06-C06", note: "", mapUrl: "" }
    ]}
  },
  checklist: [
    { id: '1', label: '護照 / 證件' },
    { id: '2', label: 'Visit Japan Web 登錄證明' },
    { id: '3', label: '行動網路 / 漫遊開通' },
    { id: '4', label: '日幣現金 (應急)' },
    { id: '5', label: '國際信用卡' },
    { id: '6', label: '大容量行動電源' },
    { id: '7', label: '商務名片 (充足)' },
    { id: '8', label: '展覽入場 QR Code' }
  ],
  infoCards: [
    {
      id: 'contact_main',
      title: "主要聯絡窗口",
      iconType: "user",
      name: "Peter Liu",
      items: [
        { label: "LINE ID", value: "lowgeliu" },
        { label: "電話號碼", value: "+886 976034854" }
      ]
    },
    {
      id: 'driver_info',
      title: "專車司機資訊",
      iconType: "car",
      name: "佐藤 先生 (Sato)",
      items: [
        { label: "司機電話", value: "+81 90-1234-5678" },
        { label: "車牌號碼", value: "東京 500 あ 12-34" }
      ]
    },
    {
      id: 'gift_info',
      title: "推薦伴手禮",
      iconType: "gift",
      name: "人氣採買清單",
      items: [
        { label: "首選推薦", value: "東京車站限定 NY起司餅乾" },
        { label: "機場免稅", value: "白色戀人、薯條三兄弟" }
      ]
    }
  ]
};

export default function App() {
  const getUrlTourId = () => {
    const params = new URLSearchParams(window.location.search);
    return params.get('tour') || 'default';
  };

  const [currentTourId, setCurrentTourId] = useState(getUrlTourId);
  const [availableTours, setAvailableTours] = useState(['default']);
  const [copied, setCopied] = useState(false);

  const [initialPanelAuth] = useState(() => {
    try {
      const rawHash = String(window.location.hash || '').replace(/^#/, '');
      if (rawHash) {
        const hp = new URLSearchParams(rawHash);
        const rt = String(hp.get('rt') || '').trim();
        if (rt && /^[A-Za-z0-9._-]{16,200}$/.test(rt)) {
          localStorage.setItem('tourapp_research_token', rt);
          hp.delete('rt');
          const rest = hp.toString();
          window.history.replaceState(null, '', window.location.pathname + window.location.search + (rest ? `#${rest}` : ''));
          return { token: rt, fromPanel: true };
        }
      }
      return { token: localStorage.getItem('tourapp_research_token') || '', fromPanel: false };
    } catch {
      return { token: '', fromPanel: false };
    }
  });
  const [activeTab, setActiveTab] = useState('itinerary');
  const [isAdmin, setIsAdmin] = useState(() => Boolean(initialPanelAuth.fromPanel));
  const isAdminRef = useRef(isAdmin);
  useEffect(() => {
    isAdminRef.current = isAdmin;
  }, [isAdmin]);
  const [selectedDay, setSelectedDay] = useState(1);
  const selectedDayRef = useRef(1);
  useEffect(() => { selectedDayRef.current = selectedDay; }, [selectedDay]);
  const [appData, setAppData] = useState(defaultData);
  const [editData, setEditData] = useState(defaultData);
  const appDataRef = useRef(defaultData);
  const editDataRef = useRef(defaultData);
  const tourHydratedRef = useRef(false);
  useEffect(() => { appDataRef.current = appData; }, [appData]);
  useEffect(() => { editDataRef.current = editData; }, [editData]);
  const [uploadingIndex, setUploadingIndex] = useState(null);
  const [savingToCloud, setSavingToCloud] = useState(false);
  const [deletingTour, setDeletingTour] = useState(false);

  // 電腦版可一鍵切換預覽手機寬度（預設為電腦寬版）
  const [forceMobileView, setForceMobileView] = useState(false);
  const d = (desktopClasses) => (forceMobileView ? '' : desktopClasses);
  const topBarRef = useRef(null);
  const dayStripRef = useRef(null);

  useEffect(() => {
    const el = topBarRef.current;
    if (!el) return;
    const syncHeight = () => {
      const h = Math.ceil(el.getBoundingClientRect().height || 50);
      document.documentElement.style.setProperty('--tour-topbar-h', `${h}px`);
    };
    syncHeight();
    if (typeof ResizeObserver !== 'undefined') {
      const ro = new ResizeObserver(syncHeight);
      ro.observe(el);
      return () => ro.disconnect();
    }
    window.addEventListener('resize', syncHeight);
    return () => window.removeEventListener('resize', syncHeight);
  }, []);

  useEffect(() => {
    const strip = dayStripRef.current;
    if (!strip) return;
    const activeBtn = strip.querySelector(`[data-day-pill="${selectedDay}"]`);
    if (activeBtn && typeof activeBtn.scrollIntoView === 'function') {
      activeBtn.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' });
    }
  }, [selectedDay]);

  // 個人化深淺色模式與字體大小（各自保留於本機瀏覽器 localStorage）
  const [themeMode, setThemeMode] = useState(() => {
    try {
      const saved = localStorage.getItem('tourapp_theme');
      return saved === 'light' ? 'light' : 'dark';
    } catch {
      return 'dark';
    }
  });
  const [fontSize, setFontSize] = useState(() => {
    try {
      const saved = localStorage.getItem('tourapp_font_size');
      return (saved === 'lg' || saved === 'xl') ? saved : 'std';
    } catch {
      return 'std';
    }
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', themeMode);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute('content', themeMode === 'light' ? '#F6F4EF' : '#0E100E');
    try { localStorage.setItem('tourapp_theme', themeMode); } catch { /* ignore storage error */ }
  }, [themeMode]);

  useEffect(() => {
    document.documentElement.setAttribute('data-font-size', fontSize);
    try { localStorage.setItem('tourapp_font_size', fontSize); } catch { /* ignore storage error */ }
  }, [fontSize]);

  const [toast, setToast] = useState(null); // { message, kind: 'info'|'success'|'error' }
  const toastTimerRef = useRef(null);
  const showToast = (message, kind = 'info') => {
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    setToast({ message: String(message || ''), kind });
    toastTimerRef.current = setTimeout(() => setToast(null), kind === 'error' ? 4200 : 2800);
  };
  useEffect(() => () => { if (toastTimerRef.current) clearTimeout(toastTimerRef.current); }, []);

  const isSafeHttpUrl = (raw) => /^https?:\/\//i.test(String(raw || '').trim());
  const isSafeImgUrl = (raw) => {
    const s = String(raw || '').trim();
    return /^https?:\/\//i.test(s) || /^data:image\/(png|jpe?g|webp|gif);base64,/i.test(s);
  };
  const isSafeApiBase = (raw) => {
    const s = String(raw || '').trim();
    return /^https:\/\/[^\s]+/i.test(s) || /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?(\/.*)?$/i.test(s);
  };
  const stripUndefinedDeep = (val) => {
    if (Array.isArray(val)) return val.map(stripUndefinedDeep);
    if (val && typeof val === 'object') {
      const out = {};
      Object.keys(val).forEach((k) => {
        if (val[k] !== undefined) out[k] = stripUndefinedDeep(val[k]);
      });
      return out;
    }
    return val;
  };
  const getDefaultAdminPassword = () => String(import.meta.env?.VITE_ADMIN_PASSWORD || '1234');

  const [modalContent, setModalContent] = useState(null);
  const [exportingDm, setExportingDm] = useState(false);
  const [includePngWithDm, setIncludePngWithDm] = useState(false);

  // ===== 研究助理資料庫串接（預設私密，僅管理員手動觸發）=====
  const [researchApiBase, setResearchApiBase] = useState(() => {
    try {
      return (localStorage.getItem('tourapp_research_api_base') || 'https://webex-ai-backend-us.onrender.com').replace(/\/+$/, '');
    } catch {
      return 'https://webex-ai-backend-us.onrender.com';
    }
  });
  const [researchToken, setResearchToken] = useState(() => initialPanelAuth.token);
  const bootPanelToastRef = useRef(false);
  useEffect(() => {
    if (initialPanelAuth.fromPanel && !bootPanelToastRef.current) {
      bootPanelToastRef.current = true;
      showToast('已透過法服控制台免密碼解鎖管理模式', 'success');
    }
  }, [initialPanelAuth.fromPanel]);
  const [reportModal, setReportModal] = useState(null); // { day, idx, title }
  const [reportQuery, setReportQuery] = useState('');
  const [reportResults, setReportResults] = useState([]);
  const [reportLoading, setReportLoading] = useState(false);
  const [reportError, setReportError] = useState('');
  const [reportSelectedIds, setReportSelectedIds] = useState([]);
  const [reportAppendSummary, setReportAppendSummary] = useState(false);
  const [expandedReportCards, setExpandedReportCards] = useState({});
  const [showTokenSettings, setShowTokenSettings] = useState(false);
  const [calSyncBusyKey, setCalSyncBusyKey] = useState('');
  const [calSyncPrompt, setCalSyncPrompt] = useState(null); // { day, idx, ev, dateIso }
  const reportSearchSeqRef = useRef(0);

  useEffect(() => {
    try { localStorage.setItem('tourapp_research_api_base', String(researchApiBase || '').replace(/\/+$/, '')); } catch { /* ignore */ }
  }, [researchApiBase]);
  useEffect(() => {
    try { localStorage.setItem('tourapp_research_token', String(researchToken || '')); } catch { /* ignore */ }
  }, [researchToken]);

  const isVisitOrBoothEvent = (ev) => {
    const ic = String(ev?.icon || 'activity');
    if (ic === 'activity' || ic === 'guide') return true;
    return /參訪|拜訪|攤位/.test(`${ev?.title || ''} ${ev?.subtitle || ''}`);
  };

  const inferIsoDateFromTour = (tourEventDate, dayDate) => {
    const dMatch = String(dayDate || '').match(/(\d{1,2})\s*[/\-月]\s*(\d{1,2})/);
    if (!dMatch) return '';
    const dMo = Number(dMatch[1]);
    const dDay = Number(dMatch[2]);
    const yMatch = String(tourEventDate || '').match(/(20\d{2})/);
    let year = yMatch ? Number(yMatch[1]) : new Date().getFullYear();
    const smMatch = String(tourEventDate || '').match(/20\d{2}[.\-/](\d{1,2})/);
    if (smMatch && Number(smMatch[1]) === 12 && dMo === 1) year += 1;
    if (dMo < 1 || dMo > 12 || dDay < 1 || dDay > 31) return '';
    return `${String(year).padStart(4, '0')}-${String(dMo).padStart(2, '0')}-${String(dDay).padStart(2, '0')}`;
  };

  const runReportSearch = async (queryText, tokenOverride) => {
    const base = String(researchApiBase || '').trim().replace(/\/+$/, '');
    const tok = String(tokenOverride !== undefined ? tokenOverride : researchToken || '').trim();
    if (!base || !isSafeApiBase(base)) {
      setShowTokenSettings(true);
      setReportError('請填入有效的後端網址（須為 https:// 或本機 localhost）。');
      return;
    }
    if (!tok) {
      setShowTokenSettings(true);
      setReportError('尚未連線：請從「研究助理控制面板」點「行程助理」免密碼進入，或於上方填入存取密碼。');
      return;
    }
    const mySeq = ++reportSearchSeqRef.current;
    setReportLoading(true);
    setReportError('');
    try {
      const qs = new URLSearchParams({ q: String(queryText || '').trim(), limit: '20' });
      const res = await fetch(`${base}/api/tour/reports/search?${qs.toString()}`, {
        method: 'GET',
        headers: { 'X-Panel-Token': tok },
      });
      const data = await res.json().catch(() => null);
      if (mySeq !== reportSearchSeqRef.current) return;
      if (res.status === 401) {
        setShowTokenSettings(true);
        setReportError('連線授權已失效（401）：請從「研究助理控制面板」重開「行程助理」自動更新授權，或確認控制面板存取密碼。');
        setReportResults([]);
        return;
      }
      if (!res.ok || !data || data.status !== 'ok') {
        setReportError((data && data.message) || `搜尋失敗（HTTP ${res.status}）`);
        setReportResults([]);
        return;
      }
      setReportResults(Array.isArray(data.items) ? data.items : []);
      setReportSelectedIds([]);
      setShowTokenSettings(false);
    } catch (err) {
      if (mySeq !== reportSearchSeqRef.current) return;
      setReportError(`連線研究資料庫失敗：${err.message || err}`);
      setReportResults([]);
    } finally {
      if (mySeq === reportSearchSeqRef.current) setReportLoading(false);
    }
  };

  const openImportReportModal = (day, idx, ev) => {
    const initQ = String(ev?.title || '').trim();
    setReportModal({ day, idx, title: initQ || '參訪行程' });
    setReportQuery(initQ);
    setReportResults([]);
    setReportSelectedIds([]);
    setReportError('');
    setShowTokenSettings(!String(researchToken || '').trim());
    if (String(researchToken || '').trim()) {
      runReportSearch(initQ);
    }
  };

  const toggleSelectReport = (id) => {
    setReportSelectedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const applyImportedReports = () => {
    if (!reportModal) return;
    const picked = reportResults.filter((it) => reportSelectedIds.includes(it.id));
    if (!picked.length) {
      showToast('請先勾選至少一篇要匯入的報告', 'error');
      return;
    }
    const { day, idx } = reportModal;
    setEditData((prev) => {
      const events = [...(prev?.itinerary?.[day]?.events || [])];
      const curEv = { ...(events[idx] || {}) };
      const curReports = Array.isArray(curEv.importedReports) ? [...curEv.importedReports] : [];
      const seenKeys = new Set(curReports.map((r) => String(r?.id || r?.url || r?.title || '').trim()));
      const addedNotes = [];
      picked.forEach((rep) => {
        const safeUrl = isSafeHttpUrl(rep.url) ? String(rep.url).trim() : '';
        const key = String(rep.id || safeUrl || rep.title || '').trim();
        if (!key || seenKeys.has(key)) return;
        seenKeys.add(key);
        curReports.push({
          id: String(rep.id || `rep_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`),
          type: String(rep.type || 'report'),
          date: String(rep.date || ''),
          org: String(rep.org || ''),
          industry: String(rep.industry || ''),
          sub_industry: String(rep.sub_industry || ''),
          title: String(rep.title || '(無標題報告)'),
          summary: String(rep.summary || '').trim().slice(0, 420),
          full_summary: String(rep.full_summary || rep.summary || '').trim().slice(0, 3000),
          url: safeUrl,
        });
        if (reportAppendSummary && (rep.summary || rep.full_summary)) {
          const dtTag = rep.date ? `(${rep.date}) ` : '';
          const orgTag = rep.org ? `【${rep.org}】` : '';
          addedNotes.push(`• ${dtTag}${orgTag}${rep.title}\n  ${String(rep.summary || rep.full_summary).trim().slice(0, 320)}`);
        }
      });
      curEv.importedReports = curReports;
      if (addedNotes.length > 0) {
        curEv.showResearch = true;
        const prevRp = String(curEv.researchPoint || '').trim();
        curEv.researchPoint = prevRp ? `${prevRp}\n\n${addedNotes.join('\n\n')}` : addedNotes.join('\n\n');
      }
      events[idx] = curEv;
      return {
        ...prev,
        itinerary: { ...prev.itinerary, [day]: { ...prev.itinerary[day], events } },
      };
    });
    setReportModal(null);
    showToast(`已匯入 ${picked.length} 篇話題報告卡至本參訪站，記得儲存同步`, 'success');
  };

  const removeImportedReport = (day, eventIndex, repId) => {
    setEditData((prev) => {
      const events = [...(prev?.itinerary?.[day]?.events || [])];
      const curEv = { ...(events[eventIndex] || {}) };
      curEv.importedReports = (Array.isArray(curEv.importedReports) ? curEv.importedReports : []).filter(
        (r) => String(r?.id || '') !== String(repId || '')
      );
      events[eventIndex] = curEv;
      return {
        ...prev,
        itinerary: { ...prev.itinerary, [day]: { ...prev.itinerary[day], events } },
      };
    });
  };

  const toggleImportedReportCard = (cardKey) => {
    setExpandedReportCards((prev) => ({ ...prev, [cardKey]: !prev[cardKey] }));
  };

  const copyReportExcerpt = async (rep) => {
    const hdr = [rep.date, rep.org, rep.title ? `《${rep.title}》` : ''].filter(Boolean).join(' ');
    const body = String(rep.full_summary || rep.summary || '').trim();
    const link = isSafeHttpUrl(rep.url) ? `\n\n原始報告：${rep.url}` : '';
    const txt = `${hdr}\n\n${body}${link}`.trim();
    try {
      await navigator.clipboard.writeText(txt);
      showToast('已複製報告摘錄', 'success');
    } catch {
      window.prompt('請複製以下摘錄：', txt);
    }
  };

  const renderImportedReportCards = (ev, dayNum, evIdx, editable) => {
    const list = Array.isArray(ev?.importedReports) ? ev.importedReports.filter((r) => r && r.title) : [];
    if (!list.length) return null;
    return (
      <div className={`tour-topic-stack ${editable ? 'mt-2' : 'mt-3 pt-2.5 border-t border-[#F1F5F9]'}`}>
        <div className="tour-topic-section-label">
          <BookOpen size={11} /> 相關研究報告（{list.length} 篇）
        </div>
        {list.map((rep, rIdx) => {
          const repKey = String(rep.id || rep.url || rep.title || rIdx);
          const evKey = String(ev?.calendarEventId || ev?.title || dayNum).trim();
          const cardKey = `${dayNum}_${evKey}_${repKey}`;
          const isOpen = !!expandedReportCards[cardKey];
          const typeLbl = rep.type === 'ir' ? 'IR Call' : (rep.type === 'memo' ? 'Call Memo' : '研究報告');
          const excerptText = String(rep.full_summary || rep.summary || '（無摘錄文字，請點擊「原始報告」檢視原檔）').trim();
          return (
            <div key={repKey} className={`tour-topic-card ${isOpen ? 'is-open' : ''}`}>
              <div className="tour-topic-hdr" role="button" tabIndex={0} aria-expanded={isOpen} onClick={() => toggleImportedReportCard(cardKey)} onKeyDown={(ke) => { if (ke.key === 'Enter' || ke.key === ' ') { ke.preventDefault(); toggleImportedReportCard(cardKey); } }}>
                <div className="tour-topic-hdr-left">
                  {rep.date && <span className="tour-topic-date">{rep.date}</span>}
                  {rep.org && <span className="tour-topic-org">{rep.org}</span>}
                  <span className="tour-topic-title">《{rep.title}》</span>
                </div>
                <div className="tour-topic-hdr-right">
                  {isOpen ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
                  {editable && (
                    <button
                      type="button"
                      aria-label={`移除報告 ${rep.title}`}
                      title="移除此篇報告"
                      className="tour-topic-remove"
                      onClick={(e) => { e.stopPropagation(); removeImportedReport(dayNum, evIdx, rep.id); }}
                    >
                      <X size={12} />
                    </button>
                  )}
                </div>
              </div>
              {isOpen && (
                <div className="tour-topic-body">
                  <div className="tour-topic-toolbar">
                    <div className="tour-topic-badges">
                      <span className="tour-topic-type-pill">
                        <FileText size={11} /> {typeLbl}
                      </span>
                      {rep.sub_industry && <span className="tour-topic-sub-pill">{rep.sub_industry}</span>}
                    </div>
                    <div className="tour-topic-actions">
                      {isSafeHttpUrl(rep.url) && (
                        <button
                          type="button"
                          className="tour-topic-act-btn"
                          onClick={() => setModalContent({ eventTitle: ev?.title || '參訪行程', title: rep.title || '原始報告', webUrl: rep.url })}
                        >
                          <FileText size={11} /> 原始報告
                        </button>
                      )}
                      <button type="button" className="tour-topic-act-btn" onClick={() => copyReportExcerpt(rep)}>
                        <Copy size={11} /> 複製摘錄
                      </button>
                      <button type="button" aria-label="收合報告" className="tour-topic-act-btn" onClick={() => toggleImportedReportCard(cardKey)}>
                        <X size={11} />
                      </button>
                    </div>
                  </div>
                  <div className="tour-topic-summary">{excerptText}</div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    );
  };

  const openCalendarSyncPrompt = (day, idx, ev) => {
    if (!String(researchToken || '').trim()) {
      setShowTokenSettings(true);
      openImportReportModal(day, idx, ev);
      return;
    }
    const dayObj = editData?.itinerary?.[day] || {};
    const guessed = inferIsoDateFromTour(editData?.eventDate, dayObj?.date);
    setCalSyncPrompt({ day, idx, ev, dateIso: guessed || '' });
  };

  const confirmSyncStopToCalendar = async () => {
    if (!calSyncPrompt) return;
    const { day, idx, ev, dateIso } = calSyncPrompt;
    const cleanDate = String(dateIso || '').trim();
    if (!/^\d{4}-\d{2}-\d{2}$/.test(cleanDate)) {
      showToast('請填寫正確的 YYYY-MM-DD 日期', 'error');
      return;
    }
    const base = String(researchApiBase || '').trim().replace(/\/+$/, '');
    if (!isSafeApiBase(base)) {
      showToast('後端網址無效，須為 https:// 或本機 localhost', 'error');
      return;
    }
    const tok = String(researchToken || '').trim();
    const busyK = `${day}_${idx}`;
    setCalSyncBusyKey(busyK);
    try {
      const res = await fetch(`${base}/api/tour/calendar/sync`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'X-Panel-Token': tok },
        body: JSON.stringify({
          tour_id: currentTourId || 'default',
          event_id: ev?.calendarEventId || '',
          icon: ev?.icon || 'activity',
          title: ev?.title || '',
          company: ev?.title || '',
          subtitle: ev?.subtitle || '',
          note: ev?.note || '',
          map_url: isSafeHttpUrl(ev?.mapUrl) ? ev.mapUrl : '',
          research_point: ev?.showResearch ? (ev?.researchPoint || '') : '',
          event_date: cleanDate,
          start_time: ev?.time || '09:00',
          end_time: ev?.endTime || '',
        }),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok || !data || data.status !== 'ok') {
        showToast(`同步失敗：${(data && data.message) || `HTTP ${res.status}`}`, 'error');
        return;
      }
      handleEventChange(day, idx, 'calendarEventId', data.event_id);
      handleEventChange(day, idx, 'calendarEventDate', cleanDate);
      setCalSyncPrompt(null);
      showToast('已選擇性發布至「近期行程」，記得儲存並同步雲端', 'success');
    } catch (err) {
      showToast(`同步連線異常：${err.message || err}`, 'error');
    } finally {
      setCalSyncBusyKey('');
    }
  };

  const unsyncStopFromCalendar = async (day, idx, ev) => {
    const calId = String(ev?.calendarEventId || '').trim();
    if (!calId) return;
    if (!window.confirm('確定要將此參訪站從「近期行程」撤回，恢復為僅私下可見？')) return;
    const base = String(researchApiBase || '').trim().replace(/\/+$/, '');
    if (!isSafeApiBase(base)) {
      showToast('後端網址無效，須為 https:// 或本機 localhost', 'error');
      return;
    }
    const tok = String(researchToken || '').trim();
    if (!tok) {
      showToast('請先在「匯入報告」視窗設定研究助理存取密碼', 'error');
      return;
    }
    const busyK = `${day}_${idx}`;
    setCalSyncBusyKey(busyK);
    try {
      const res = await fetch(`${base}/api/tour/calendar/sync/${encodeURIComponent(calId)}`, {
        method: 'DELETE',
        headers: { 'X-Panel-Token': tok },
      });
      const data = await res.json().catch(() => null);
      if (!res.ok || !data || data.status !== 'ok') {
        showToast(`撤回失敗：${(data && data.message) || `HTTP ${res.status}`}`, 'error');
        return;
      }
      handleEventChange(day, idx, 'calendarEventId', '');
      handleEventChange(day, idx, 'calendarEventDate', '');
      showToast('已從「近期行程」撤回，恢復為私下行程', 'success');
    } catch (err) {
      showToast(`撤回連線異常：${err.message || err}`, 'error');
    } finally {
      setCalSyncBusyKey('');
    }
  };

  const loadScriptOnce = (src) => {
    return new Promise((resolve, reject) => {
      if (document.querySelector(`script[src="${src}"]`)) {
        resolve();
        return;
      }
      const s = document.createElement('script');
      s.src = src;
      s.async = true;
      s.onload = () => resolve();
      s.onerror = () => reject(new Error(`載入失敗：${src}`));
      document.head.appendChild(s);
    });
  };

  const triggerFileDownload = (source, filename) => {
    const a = document.createElement('a');
    if (typeof source === 'string') {
      a.href = source;
    } else {
      a.href = URL.createObjectURL(source);
    }
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    if (typeof source !== 'string') {
      setTimeout(() => URL.revokeObjectURL(a.href), 2500);
    }
  };

  const handleExportVerticalDm = async () => {
    try {
      setExportingDm(true);
      const srcData = displayData || appData || defaultData;
      const brandName = srcData.brandName || 'Lowge securities';
      const eventTitle = srcData.eventTitle || '機構法人專屬參訪交流';
      const eventDate = srcData.eventDate || '日期待確認';
      const eventLocation = srcData.eventLocation || '詳情洽業務窗口';

      const dayKeys = Object.keys(srcData.itinerary || {})
        .map(Number)
        .filter((n) => !Number.isNaN(n))
        .sort((a, b) => a - b);

      const flightNotes = [];
      const hotelNotes = [];
      const groupedAgendaRows = [];

      dayKeys.forEach((dNum) => {
        const dObj = srcData.itinerary[dNum];
        const dayLabel = `${dObj?.date || `D${dNum}`}(${dObj?.weekday || ''})`;
        const dayEvents = dObj?.events || [];
        const dayCoreItems = [];

        dayEvents.forEach((ev) => {
          const rawTitle = String(ev?.title || '').trim();
          if (!rawTitle) return;
          const subClean = String(ev?.subtitle || '').replace(/\n+/g, ' / ').trim();

          if (ev?.icon === 'plane' || /航班|機票|航空|機場/.test(rawTitle)) {
            flightNotes.push(subClean ? `${rawTitle}（${subClean}）` : rawTitle);
          }
          if (ev?.icon === 'hotel' || /飯店|酒店|入住|STAY/i.test(rawTitle)) {
            hotelNotes.push(subClean ? `${rawTitle}（${subClean}）` : rawTitle);
          }

          const isExcluded =
            ['plane', 'hotel', 'coffee'].includes(ev?.icon) ||
            /自由用餐|自理/.test(rawTitle);

          if (!isExcluded) {
            dayCoreItems.push(subClean ? `${rawTitle}（${subClean}）` : rawTitle);
          }
        });

        if (dayCoreItems.length > 0) {
          groupedAgendaRows.push({
            day: dayLabel,
            items: dayCoreItems
          });
        }
      });

      (srcData.infoCards || []).forEach((card) => {
        const cTitle = String(card?.title || '');
        const cText = [card?.name, ...(card?.items || []).map((i) => `${i.label} ${i.value}`)]
          .filter(Boolean)
          .join(' / ');
        if (!cText) return;
        if (/機票|航班|航空/.test(cTitle) && flightNotes.length === 0) flightNotes.push(cText);
        if (/飯店|住宿|司機|交通/.test(cTitle) && hotelNotes.length === 0) hotelNotes.push(cText);
      });

      const flightSummary = flightNotes.length > 0 ? flightNotes.slice(0, 2).join('；') : '請填寫航班資訊';
      const hotelSummary = hotelNotes.length > 0 ? hotelNotes.slice(0, 2).join('；') : '請填寫飯店資訊';

      const mainContact =
        (srcData.infoCards || []).find((c) => c.iconType === 'user') ||
        (srcData.infoCards || [])[0];
      const contactParts = mainContact
        ? [
            mainContact.name || '',
            (mainContact.items || []).map((it) => `${it.label || ''} ${it.value || ''}`.trim()).filter(Boolean).join(' / ')
          ].filter(Boolean)
        : [];
      const contactInfoText = contactParts.length > 0 ? contactParts.join('｜') : '請聯繫您的專屬業務窗口';

      const stamp = new Date().toISOString().slice(0, 10).replace(/-/g, '');
      const safeTitle = String(eventTitle).replace(/[\\/:*?"<>|]/g, '_').slice(0, 24) || 'DM';

      const activeDays = groupedAgendaRows.slice(0, 6);
      const flatAgendaRows = [];
      if (activeDays.length === 0) {
        flatAgendaRows.push({ day: eventDate, text: '請填寫參訪企業與接洽窗口', span: 1, isFirst: true, bg: '#FFFFFF' });
      } else {
        activeDays.forEach((grp, gIdx) => {
          const itemsList = grp.items.slice(0, 4);
          const bg = gIdx % 2 === 0 ? '#FFFFFF' : '#F8FAFC';
          itemsList.forEach((itemText, iIdx) => {
            flatAgendaRows.push({
              day: grp.day,
              text: itemText,
              span: itemsList.length,
              isFirst: iIdx === 0,
              bg
            });
          });
        });
      }

      if (includePngWithDm) {
        const DPI = 200;
        const W = Math.round(8.27 * DPI);
        const H = Math.round(11.69 * DPI);
        const canvas = document.createElement('canvas');
        canvas.width = W;
        canvas.height = H;
        const ctx = canvas.getContext('2d');
        const px = (inch) => inch * DPI;
        const fontStr = (pt, bold = true) => `${bold ? 'bold ' : ''}${(pt * DPI) / 72}px "Microsoft JhengHei", "微軟正黑體", sans-serif`;

        const fillRect = (x, y, w, h, color) => {
          ctx.fillStyle = color;
          ctx.fillRect(px(x), px(y), px(w), px(h));
        };
        const strokeRect = (x, y, w, h, color, pt = 0.75) => {
          ctx.strokeStyle = color;
          ctx.lineWidth = Math.max(1, (pt * DPI) / 72);
          ctx.strokeRect(px(x), px(y), px(w), px(h));
        };
        const drawTextBox = (text, x, y, w, h, { pt = 9.5, color = '#0F172A', align = 'left', valign = 'middle', padX = 0.1, padY = 0.06 } = {}) => {
          ctx.save();
          ctx.font = fontStr(pt, true);
          ctx.fillStyle = color;
          ctx.textBaseline = 'middle';
          const maxW = px(w - padX * 2);
          const lineH = ((pt * 1.32) * DPI) / 72;

          const rawLines = String(text || '').split('\n');
          const lines = [];
          rawLines.forEach((rawLine) => {
            let cur = '';
            for (const ch of rawLine) {
              const test = cur + ch;
              if (ctx.measureText(test).width > maxW && cur.length > 0) {
                lines.push(cur);
                cur = ch;
              } else {
                cur = test;
              }
            }
            if (cur) lines.push(cur);
          });

          const totalH = lines.length * lineH;
          let startY;
          if (valign === 'top') {
            startY = px(y + padY) + lineH / 2;
          } else {
            startY = px(y) + (px(h) - totalH) / 2 + lineH / 2;
          }

          lines.forEach((ln, i) => {
            let drawX = px(x + padX);
            if (align === 'center') {
              ctx.textAlign = 'center';
              drawX = px(x + w / 2);
            } else if (align === 'right') {
              ctx.textAlign = 'right';
              drawX = px(x + w - padX);
            } else {
              ctx.textAlign = 'left';
            }
            ctx.fillText(ln, drawX, startY + i * lineH);
          });
          ctx.restore();
        };

        fillRect(0, 0, 8.27, 11.69, '#FFFFFF');
        fillRect(0, 0, 8.27, 0.56, '#0F2C59');
        fillRect(0, 0.56, 8.27, 0.04, '#C8963E');
        drawTextBox(`${brandName}  |  INSTITUTIONAL CORPORATE ACCESS`, 0.42, 0.08, 7.43, 0.4, {
          pt: 11, color: '#FFFFFF', align: 'left', valign: 'middle', padX: 0
        });

        fillRect(0.42, 0.82, 5.2, 0.64, '#F8FAFC');
        fillRect(0.42, 0.82, 0.1, 0.64, '#0F2C59');
        fillRect(0.42, 1.43, 5.2, 0.03, '#C8963E');
        drawTextBox(eventTitle, 0.62, 0.84, 4.92, 0.58, {
          pt: 24, color: '#0F2C59', align: 'left', valign: 'middle', padX: 0
        });

        fillRect(5.72, 0.82, 2.13, 0.64, '#FEF3C7');
        drawTextBox(`${eventDate}\n${eventLocation}`, 5.72, 0.82, 2.13, 0.64, {
          pt: 10, color: '#0F2C59', align: 'center', valign: 'middle', padX: 0.06
        });

        drawTextBox('一、活動與聯絡資訊', 0.42, 1.66, 7.43, 0.26, { pt: 10.5, color: '#0F2C59', padX: 0 });
        const t1Y = 1.94;
        fillRect(0.42, t1Y, 1.1, 0.34, '#F1F5F9');
        fillRect(1.52, t1Y, 2.61, 0.34, '#FFFFFF');
        fillRect(4.13, t1Y, 1.1, 0.34, '#F1F5F9');
        fillRect(5.23, t1Y, 2.62, 0.34, '#FFFFFF');
        strokeRect(0.42, t1Y, 1.1, 0.34, '#94A3B8');
        strokeRect(1.52, t1Y, 2.61, 0.34, '#94A3B8');
        strokeRect(4.13, t1Y, 1.1, 0.34, '#94A3B8');
        strokeRect(5.23, t1Y, 2.62, 0.34, '#94A3B8');
        drawTextBox('活動期間', 0.42, t1Y, 1.1, 0.34, { pt: 9.2, color: '#0F2C59' });
        drawTextBox(eventDate, 1.52, t1Y, 2.61, 0.34, { pt: 9.2, color: '#0F172A' });
        drawTextBox('考察地點', 4.13, t1Y, 1.1, 0.34, { pt: 9.2, color: '#0F2C59' });
        drawTextBox(eventLocation, 5.23, t1Y, 2.62, 0.34, { pt: 9.2, color: '#0F172A' });

        const t1Y2 = t1Y + 0.34;
        fillRect(0.42, t1Y2, 1.1, 0.34, '#F1F5F9');
        fillRect(1.52, t1Y2, 6.33, 0.34, '#FFFFFF');
        strokeRect(0.42, t1Y2, 1.1, 0.34, '#94A3B8');
        strokeRect(1.52, t1Y2, 6.33, 0.34, '#94A3B8');
        drawTextBox('聯絡窗口', 0.42, t1Y2, 1.1, 0.34, { pt: 9.2, color: '#0F2C59' });
        drawTextBox(contactInfoText, 1.52, t1Y2, 6.33, 0.34, { pt: 9.2, color: '#0F172A' });

        drawTextBox('二、導覽重點', 0.42, 2.84, 7.43, 0.26, { pt: 10.5, color: '#0F2C59', padX: 0 });
        fillRect(0.42, 3.12, 7.43, 1.1, '#FFFFFF');
        strokeRect(0.42, 3.12, 7.43, 1.1, '#94A3B8');
        drawTextBox('（請在此填寫本次活動／展會／參訪導覽簡介）', 0.42, 3.12, 7.43, 1.1, {
          pt: 9.5, color: '#475569', valign: 'top', padX: 0.12, padY: 0.1
        });

        drawTextBox('三、行程議程明細表', 0.42, 4.44, 7.43, 0.26, { pt: 10.5, color: '#0F2C59', padX: 0 });
        const t3Y = 4.72;
        const headerH = 0.3;
        fillRect(0.42, t3Y, 1.25, headerH, '#0F2C59');
        fillRect(1.67, t3Y, 6.18, headerH, '#0F2C59');
        strokeRect(0.42, t3Y, 1.25, headerH, '#94A3B8', 0.65);
        strokeRect(1.67, t3Y, 6.18, headerH, '#94A3B8', 0.65);
        drawTextBox('日期', 0.42, t3Y, 1.25, headerH, { pt: 9, color: '#FFFFFF', align: 'center' });
        drawTextBox('行程／參訪企業與接洽窗口', 1.67, t3Y, 6.18, headerH, { pt: 9, color: '#FFFFFF', align: 'left' });

        const agendaTableH = 4.32;
        const perDataRowH = (agendaTableH - headerH) / Math.max(flatAgendaRows.length, 1);
        let curY = t3Y + headerH;

        flatAgendaRows.forEach((row) => {
          fillRect(1.67, curY, 6.18, perDataRowH, row.bg);
          strokeRect(1.67, curY, 6.18, perDataRowH, '#94A3B8', 0.65);
          drawTextBox(row.text, 1.67, curY, 6.18, perDataRowH, { pt: 8.6, color: '#0F172A', align: 'left' });

          if (row.isFirst) {
            const spanH = perDataRowH * row.span;
            fillRect(0.42, curY, 1.25, spanH, row.bg);
            strokeRect(0.42, curY, 1.25, spanH, '#94A3B8', 0.65);
            drawTextBox(row.day, 0.42, curY, 1.25, spanH, { pt: 8.8, color: '#0F2C59', align: 'center', padX: 0.04 });
          }
          curY += perDataRowH;
        });

        const infoSecY = 9.26;
        drawTextBox('四、行程資訊', 0.42, infoSecY, 7.43, 0.26, { pt: 10.5, color: '#0F2C59', padX: 0 });
        const infoRows = [
          { label: '機票', val: flightSummary, color: '#0F172A' },
          { label: '飯店', val: hotelSummary, color: '#0F172A' },
          { label: '預計費用', val: '（請填寫預計費用或分攤說明）', color: '#475569' }
        ];
        infoRows.forEach((ir, idx) => {
          const ry = infoSecY + 0.28 + idx * 0.46;
          fillRect(0.42, ry, 1.25, 0.46, '#F1F5F9');
          fillRect(1.67, ry, 6.18, 0.46, '#FFFFFF');
          strokeRect(0.42, ry, 1.25, 0.46, '#94A3B8');
          strokeRect(1.67, ry, 6.18, 0.46, '#94A3B8');
          drawTextBox(ir.label, 0.42, ry, 1.25, 0.46, { pt: 9, color: '#0F2C59' });
          drawTextBox(ir.val, 1.67, ry, 6.18, 0.46, { pt: 9, color: ir.color });
        });

        fillRect(0, 11.16, 8.27, 0.53, '#0F2C59');
        drawTextBox('*本行程表僅供機構投資人邀約參考，實際拜訪與議程安排以最終確認為準。', 0.42, 11.2, 7.43, 0.44, {
          pt: 8.8, color: '#FFFFFF', align: 'center', valign: 'middle', padX: 0
        });

        triggerFileDownload(canvas.toDataURL('image/png'), `${safeTitle}_A4行程DM_${stamp}.png`);
        return;
      }

      await loadScriptOnce('https://cdn.jsdelivr.net/npm/pptxgenjs@3.12.0/dist/pptxgen.bundle.js');
      if (window.PptxGenJS) {
        const pptx = new window.PptxGenJS();
        pptx.defineLayout({ name: 'A4_PORTRAIT_DM', width: 8.27, height: 11.69 });
        pptx.layout = 'A4_PORTRAIT_DM';
        pptx.author = brandName;
        pptx.title = `${brandName} - ${eventTitle}`;

        const fontFace = '微軟正黑體';
        const navyHeader = '0F2C59';
        const goldAccent = 'C8963E';
        const softTint = 'F1F5F9';
        const borderColor = '94A3B8';

        const slide = pptx.addSlide();
        slide.background = { color: 'FFFFFF' };

        slide.addShape(pptx.ShapeType.rect, { x: 0, y: 0, w: 8.27, h: 0.56, fill: { color: navyHeader } });
        slide.addShape(pptx.ShapeType.rect, { x: 0, y: 0.56, w: 8.27, h: 0.04, fill: { color: goldAccent } });
        slide.addText(`${brandName}  |  INSTITUTIONAL CORPORATE ACCESS`, {
          x: 0.42, y: 0.1, w: 7.43, h: 0.36,
          fontFace, fontSize: 11, bold: true, color: 'FFFFFF', valign: 'middle'
        });

        slide.addShape(pptx.ShapeType.rect, { x: 0.42, y: 0.82, w: 5.2, h: 0.64, fill: { color: 'F8FAFC' } });
        slide.addShape(pptx.ShapeType.rect, { x: 0.42, y: 0.82, w: 0.1, h: 0.64, fill: { color: navyHeader } });
        slide.addShape(pptx.ShapeType.rect, { x: 0.42, y: 1.43, w: 5.2, h: 0.03, fill: { color: goldAccent } });
        slide.addText(eventTitle, {
          x: 0.62, y: 0.85, w: 4.92, h: 0.56,
          fontFace, fontSize: 25, bold: true, color: navyHeader, valign: 'middle'
        });
        slide.addText(`${eventDate}\n${eventLocation}`, {
          x: 5.72, y: 0.82, w: 2.13, h: 0.64,
          fontFace, fontSize: 10, bold: true, color: navyHeader,
          align: 'center', valign: 'middle', fill: { color: 'FEF3C7' }
        });

        slide.addText('一、活動與聯絡資訊', {
          x: 0.42, y: 1.66, w: 7.43, h: 0.26,
          fontFace, fontSize: 10.5, bold: true, color: navyHeader
        });

        slide.addTable(
          [
            [
              { text: '活動期間', options: { bold: true, fill: { color: softTint }, color: navyHeader } },
              { text: eventDate, options: { bold: true, fill: { color: 'FFFFFF' } } },
              { text: '考察地點', options: { bold: true, fill: { color: softTint }, color: navyHeader } },
              { text: eventLocation, options: { bold: true, fill: { color: 'FFFFFF' } } }
            ],
            [
              { text: '聯絡窗口', options: { bold: true, fill: { color: softTint }, color: navyHeader } },
              { text: contactInfoText, options: { bold: true, colspan: 3, fill: { color: 'FFFFFF' } } }
            ]
          ],
          {
            x: 0.42, y: 1.94, w: 7.43,
            colW: [1.1, 2.61, 1.1, 2.62],
            rowH: [0.34, 0.34],
            fontFace, fontSize: 9.2, bold: true, color: '0F172A',
            valign: 'middle',
            border: { type: 'solid', pt: 0.75, color: borderColor }
          }
        );

        slide.addText('二、導覽重點', {
          x: 0.42, y: 2.84, w: 7.43, h: 0.26,
          fontFace, fontSize: 10.5, bold: true, color: navyHeader
        });

        slide.addTable(
          [
            [
              {
                text: '（請在此填寫本次活動／展會／參訪導覽簡介）',
                options: { bold: true, fill: { color: 'FFFFFF' }, color: '475569', valign: 'top' }
              }
            ]
          ],
          {
            x: 0.42, y: 3.12, w: 7.43,
            colW: [7.43],
            rowH: [1.1],
            fontFace, fontSize: 9.5, bold: true,
            border: { type: 'solid', pt: 0.75, color: borderColor }
          }
        );

        slide.addText('三、行程議程明細表', {
          x: 0.42, y: 4.44, w: 7.43, h: 0.26,
          fontFace, fontSize: 10.5, bold: true, color: navyHeader
        });

        const agendaRows = [
          [
            { text: '日期', options: { bold: true, align: 'center', fill: { color: navyHeader }, color: 'FFFFFF' } },
            { text: '行程／參訪企業與接洽窗口', options: { bold: true, fill: { color: navyHeader }, color: 'FFFFFF' } }
          ]
        ];

        flatAgendaRows.forEach((row) => {
          if (row.isFirst) {
            agendaRows.push([
              {
                text: row.day,
                options: {
                  bold: true, align: 'center', valign: 'middle',
                  rowspan: row.span,
                  fill: { color: row.bg.replace('#', '') },
                  color: navyHeader
                }
              },
              {
                text: row.text,
                options: { bold: true, valign: 'middle', fill: { color: row.bg.replace('#', '') }, color: '0F172A' }
              }
            ]);
          } else {
            agendaRows.push([
              {
                text: row.text,
                options: { bold: true, valign: 'middle', fill: { color: row.bg.replace('#', '') }, color: '0F172A' }
              }
            ]);
          }
        });

        const totalDataRows = Math.max(agendaRows.length - 1, 1);
        const agendaTableH = 4.32;
        const headerH = 0.3;
        const perDataRowH = Math.max(0.25, (agendaTableH - headerH) / totalDataRows);
        const rowHeights = [headerH, ...Array(totalDataRows).fill(perDataRowH)];

        slide.addTable(agendaRows, {
          x: 0.42, y: 4.72, w: 7.43,
          colW: [1.25, 6.18],
          rowH: rowHeights,
          fontFace, fontSize: 8.8, bold: true,
          valign: 'middle',
          border: { type: 'solid', pt: 0.65, color: borderColor }
        });

        const infoSecY = 9.26;
        slide.addText('四、行程資訊', {
          x: 0.42, y: infoSecY, w: 7.43, h: 0.26,
          fontFace, fontSize: 10.5, bold: true, color: navyHeader
        });

        slide.addTable(
          [
            [
              { text: '機票', options: { bold: true, fill: { color: softTint }, color: navyHeader } },
              { text: flightSummary, options: { bold: true, fill: { color: 'FFFFFF' } } }
            ],
            [
              { text: '飯店', options: { bold: true, fill: { color: softTint }, color: navyHeader } },
              { text: hotelSummary, options: { bold: true, fill: { color: 'FFFFFF' } } }
            ],
            [
              { text: '預計費用', options: { bold: true, fill: { color: softTint }, color: navyHeader } },
              { text: '（請填寫預計費用或分攤說明）', options: { bold: true, fill: { color: 'FFFFFF' }, color: '475569' } }
            ]
          ],
          {
            x: 0.42, y: infoSecY + 0.28, w: 7.43,
            colW: [1.25, 6.18],
            rowH: [0.46, 0.46, 0.46],
            fontFace, fontSize: 9, bold: true, color: '0F172A',
            valign: 'middle',
            border: { type: 'solid', pt: 0.75, color: borderColor }
          }
        );

        slide.addShape(pptx.ShapeType.rect, {
          x: 0, y: 11.16, w: 8.27, h: 0.53,
          fill: { color: navyHeader }
        });
        slide.addText('*本行程表僅供機構投資人邀約參考，實際拜訪與議程安排以最終確認為準。', {
          x: 0.42, y: 11.23, w: 7.43, h: 0.38,
          fontFace, fontSize: 8.8, bold: true, color: 'FFFFFF', align: 'center', valign: 'middle'
        });

        const pptBlob = await pptx.write({ outputType: 'blob' });
        triggerFileDownload(pptBlob, `${safeTitle}_A4行程DM_${stamp}.pptx`);
      }
    } catch (err) {
      console.error('匯出 DM 失敗：', err);
      showToast(`匯出 DM 失敗：${err.message || err}`, 'error');
    } finally {
      setExportingDm(false);
    }
  };

  const [showMatrixModal, setShowMatrixModal] = useState(false);
  const [matrixViewMode, setMatrixViewMode] = useState(() => (
    typeof window !== 'undefined' && window.innerWidth < 768 ? 'list' : 'table'
  ));
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [passwordInput, setPasswordInput] = useState("");

  useEffect(() => {
    if (modalContent || showMatrixModal || reportModal || calSyncPrompt || showPasswordModal) {
      const originalStyle = window.getComputedStyle(document.body).overflow;
      document.body.style.overflow = 'hidden';
      document.body.style.touchAction = 'none';
      const onKeyDown = (ev) => {
        if (ev.key !== 'Escape') return;
        if (showPasswordModal) setShowPasswordModal(false);
        else if (calSyncPrompt) setCalSyncPrompt(null);
        else if (reportModal) setReportModal(null);
        else if (modalContent) setModalContent(null);
        else if (showMatrixModal) setShowMatrixModal(false);
      };
      window.addEventListener('keydown', onKeyDown);
      return () => {
        window.removeEventListener('keydown', onKeyDown);
        document.body.style.overflow = originalStyle;
        document.body.style.touchAction = 'auto';
      };
    }
  }, [modalContent, showMatrixModal, reportModal, calSyncPrompt, showPasswordModal]);

  const mergeLoadedTour = (serverData) => ({
    ...defaultData,
    ...(serverData || {}),
    infoCards: (serverData?.infoCards && Array.isArray(serverData.infoCards) && serverData.infoCards.length > 0)
      ? serverData.infoCards
      : defaultData.infoCards
  });

  const applyLoadedTour = (tid, serverData, forceSyncEdit = false) => {
    const mergedData = mergeLoadedTour(serverData);
    const shouldSyncEdit = forceSyncEdit
      || !isAdminRef.current
      || !tourHydratedRef.current
      || JSON.stringify(editDataRef.current) === JSON.stringify(appDataRef.current);
    setAppData(mergedData);
    appDataRef.current = mergedData;
    if (shouldSyncEdit) {
      setEditData(mergedData);
      editDataRef.current = mergedData;
    }
    tourHydratedRef.current = true;
    const availDays = Object.keys(mergedData?.itinerary || {}).map(Number).filter((n) => !Number.isNaN(n)).sort((a, b) => a - b);
    if (availDays.length > 0 && !mergedData?.itinerary?.[selectedDayRef.current]) {
      setSelectedDay(availDays[0]);
    }
    try { localStorage.setItem(`tourapp_cache_${tid}`, JSON.stringify(mergedData)); } catch { /* ignore quota */ }
  };

  useEffect(() => {
    if (!isAdmin || !String(researchToken || '').trim()) return;
    let alive = true;
    const base = String(researchApiBase || '').trim().replace(/\/+$/, '');
    const tok = String(researchToken || '').trim();
    const loadList = async () => {
      const mergedSet = new Set(['default']);
      let driveListOk = false;
      try {
        const res = await fetch(`${base}/api/tour/store/list`, { headers: { 'X-Panel-Token': tok } });
        if (res.status === 401) {
          if (alive) {
            showToast('法服控制台授權已失效（401），請從控制台重開「行程助理」免密碼連線', 'error');
          }
        } else if (res.ok) {
          const js = await res.json().catch(() => null);
          if (js && Array.isArray(js.list)) {
            driveListOk = true;
            js.list.forEach((x) => { if (x) mergedSet.add(String(x)); });
          }
        }
      } catch { /* ignore */ }
      if (!driveListOk) {
        try {
          const snap = await getDoc(doc(db, 'tourConfig', 'tourList'));
          if (snap.exists() && Array.isArray(snap.data()?.list)) {
            snap.data().list.forEach((x) => { if (x) mergedSet.add(String(x)); });
          }
        } catch { /* legacy read-only fallback */ }
      }
      if (alive) setAvailableTours(Array.from(mergedSet));
    };
    loadList();
    return () => { alive = false; };
  }, [isAdmin, researchToken, researchApiBase]);

  useEffect(() => {
    let alive = true;
    const tid = currentTourId || 'default';
    tourHydratedRef.current = false;
    // 先載入本機快取提供秒開體驗
    try {
      const cachedRaw = localStorage.getItem(`tourapp_cache_${tid}`);
      if (cachedRaw) {
        const parsed = JSON.parse(cachedRaw);
        if (parsed && parsed.itinerary) {
          applyLoadedTour(tid, parsed, true);
        }
      }
    } catch { /* ignore */ }

    const loadTour = async () => {
      const base = String(researchApiBase || '').trim().replace(/\/+$/, '');
      let driveNotFound = false;
      if (isSafeApiBase(base)) {
        try {
          const res = await fetch(`${base}/api/tour/store/${encodeURIComponent(tid)}`);
          if (res.ok) {
            const js = await res.json().catch(() => null);
            if (alive && js && js.found && js.data) {
              applyLoadedTour(tid, js.data);
              return;
            }
            if (js && js.found === false) {
              driveNotFound = true;
            }
          }
        } catch { /* fallback below */ }
      }

      // 若 Google Drive 尚未存過此行程，嘗試唯讀搬移舊版 Firebase 資料（下次儲存即寫入 Google Drive）
      try {
        const docPath = tid === 'default' ? ['tourConfig', 'mainContent'] : ['tours', tid];
        const snap = await getDoc(doc(db, docPath[0], docPath[1]));
        if (alive && snap.exists()) {
          applyLoadedTour(tid, snap.data());
          return;
        }
      } catch { /* Firebase rules expired or unreachable */ }

      if (alive && !localStorage.getItem(`tourapp_cache_${tid}`)) {
        if (!driveNotFound) {
          showToast('雲端行程暫時無法連線，暫以預設範本顯示；請先勿按儲存覆寫', 'error');
        }
        applyLoadedTour(tid, {
          ...defaultData,
          eventTitle: tid === 'default' ? defaultData.eventTitle : `新考察行程 (${tid})`
        });
      }
    };
    loadTour();
    return () => { alive = false; };
  }, [currentTourId, researchApiBase]);

  const isDirty = isAdmin && JSON.stringify(editData) !== JSON.stringify(appData);

  useEffect(() => {
    if (!isDirty) return;
    const onBeforeUnload = (e) => {
      e.preventDefault();
      e.returnValue = '';
    };
    window.addEventListener('beforeunload', onBeforeUnload);
    return () => window.removeEventListener('beforeunload', onBeforeUnload);
  }, [isDirty]);

  const handleSwitchTour = (newTourId) => {
    if (newTourId === currentTourId) return;
    if (isDirty && !window.confirm('目前有尚未儲存的變更，確定要切換行程並放棄編輯嗎？')) {
      return;
    }
    setCurrentTourId(newTourId);
    setSelectedDay(1);
    const url = new URL(window.location);
    if (newTourId === 'default') {
      url.searchParams.delete('tour');
    } else {
      url.searchParams.set('tour', newTourId);
    }
    window.history.pushState({}, '', url);
  };

  const handleCreateNewTour = async () => {
    if (isDirty && !window.confirm('目前有尚未儲存的變更，確定要建立並切換至新行程？')) return;
    const newId = prompt("請輸入新行程專屬代碼（限英文與數字，例如：ces-2027）：");
    if (!newId) return;

    const cleanId = newId.trim().toLowerCase().replace(/[^a-z0-9_-]/g, '');
    if (!cleanId) {
      showToast('請輸入有效的英文／數字代碼', 'error');
      return;
    }

    if (availableTours.includes(cleanId) || cleanId === 'default') {
      showToast('此行程代碼已存在，已切換至該行程', 'info');
      setCurrentTourId(cleanId);
      setSelectedDay(1);
      const urlEx = new URL(window.location);
      if (cleanId === 'default') urlEx.searchParams.delete('tour');
      else urlEx.searchParams.set('tour', cleanId);
      window.history.pushState({}, '', urlEx);
      return;
    }

    const title = prompt("請輸入此行程大標題（例如：2027 美國 CES 科技考察）：", "新考察行程");
    if (title === null) return;

    const newTourData = {
      ...defaultData,
      eventTitle: title || "新考察行程",
      brandName: appData.brandName || "Lowge securities"
    };

    try {
      const base = String(researchApiBase || '').trim().replace(/\/+$/, '');
      const tok = String(researchToken || '').trim();
      if (!tok) {
        showToast('請先從研究助理控制面板點「行程助理」免密碼連線再建立新行程', 'error');
        return;
      }
      const res = await fetch(`${base}/api/tour/store/${encodeURIComponent(cleanId)}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', 'X-Panel-Token': tok },
        body: JSON.stringify({ data: stripUndefinedDeep(newTourData) }),
      });
      const js = await res.json().catch(() => null);
      if (res.status === 401) {
        setShowTokenSettings(true);
        showToast('授權已失效（401），請從控制面板重開「行程助理」', 'error');
        return;
      }
      if (!res.ok || !js || js.status !== 'ok') {
        showToast(`建立失敗：${(js && js.message) || `HTTP ${res.status}`}`, 'error');
        return;
      }
      try { localStorage.setItem(`tourapp_cache_${cleanId}`, JSON.stringify(newTourData)); } catch { /* ignore */ }
      setAvailableTours((prev) => Array.from(new Set([...prev, cleanId])));
      setCurrentTourId(cleanId);
      setSelectedDay(1);
      setAppData(newTourData);
      setEditData(newTourData);
      const url = new URL(window.location);
      url.searchParams.set('tour', cleanId);
      window.history.pushState({}, '', url);
      showToast(`行程「${cleanId}」已建立於 Google Drive 並切換`, 'success');
    } catch (e) {
      console.error(e);
      showToast('建立失敗，請檢查網路連線', 'error');
    }
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      showToast('已複製本行程專屬連結', 'success');
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.prompt('請複製以下連結：', window.location.href);
    }
  };

  const [userChecklist, setUserChecklist] = useState({});

  useEffect(() => {
    try {
      const saved = localStorage.getItem(`tour_checklist_${currentTourId}`);
      setUserChecklist(saved ? JSON.parse(saved) : {});
    } catch {
      setUserChecklist({});
    }
  }, [currentTourId]);

  const toggleCheck = (id) => {
    setUserChecklist(prev => {
      const next = { ...prev, [id]: !prev[id] };
      try { localStorage.setItem(`tour_checklist_${currentTourId}`, JSON.stringify(next)); } catch { /* ignore */ }
      return next;
    });
  };

  const resetUserChecklist = () => {
    if (!window.confirm('確定要清除本裝置的所有裝備勾選紀錄？')) return;
    setUserChecklist({});
    try { localStorage.removeItem(`tour_checklist_${currentTourId}`); } catch { /* ignore */ }
    showToast('已重置裝備勾選狀態', 'info');
  };

  const handleSaveToCloud = async () => {
    if (savingToCloud) return;
    try {
      if (!editData || typeof editData.itinerary !== 'object') {
        showToast('行程資料異常，已中止寫入', 'error');
        return;
      }
      const base = String(researchApiBase || '').trim().replace(/\/+$/, '');
      const tok = String(researchToken || '').trim();
      if (!isSafeApiBase(base) || !tok) {
        setShowTokenSettings(true);
        showToast('請先從研究助理控制面板點「行程助理」免密碼連線再儲存', 'error');
        return;
      }
      const tid = currentTourId || 'default';
      const cleaned = stripUndefinedDeep(editData);
      setSavingToCloud(true);
      const res = await fetch(`${base}/api/tour/store/${encodeURIComponent(tid)}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', 'X-Panel-Token': tok },
        body: JSON.stringify({ data: cleaned }),
      });
      const js = await res.json().catch(() => null);
      if (res.status === 401) {
        setShowTokenSettings(true);
        showToast('授權已失效（401），請從控制面板重開「行程助理」再按儲存', 'error');
        return;
      }
      if (!res.ok || !js || js.status !== 'ok') {
        showToast(`儲存失敗：${(js && js.message) || `HTTP ${res.status}`}`, 'error');
        return;
      }
      let cacheWarn = false;
      try {
        localStorage.setItem(`tourapp_cache_${tid}`, JSON.stringify(cleaned));
      } catch {
        cacheWarn = true;
      }
      setAppData(cleaned);
      setIsAdmin(false);
      showToast(
        cacheWarn
          ? `「${tid}」已存至 Google Drive（本機圖片快取已滿，建議減少內嵌圖片）`
          : `「${tid}」已永久儲存至 Google Drive`,
        'success'
      );
    } catch (err) {
      showToast(`儲存連線失敗：${err?.message || '請檢查網路連線'}`, 'error');
    } finally {
      setSavingToCloud(false);
    }
  };

  const handleDeleteCurrentTour = async () => {
    const tid = String(currentTourId || 'default').trim();
    if (!tid || tid === 'default') {
      showToast('預設行程不可刪除', 'error');
      return;
    }
    if (deletingTour) return;
    if (!window.confirm(`確定要永久刪除行程「${tid}」？此動作會將 Google Drive 檔案移至垃圾桶。`)) return;
    const base = String(researchApiBase || '').trim().replace(/\/+$/, '');
    const tok = String(researchToken || '').trim();
    if (!isSafeApiBase(base) || !tok) {
      showToast('請先從法服控制台開啟「行程助理」取得授權再刪除', 'error');
      return;
    }
    try {
      setDeletingTour(true);
      // 刪除前先協助撤回本團曾選擇性發布至「近期行程」的站點
      const calIds = Object.values(displayData?.itinerary || {})
        .flatMap((dObj) => dObj?.events || [])
        .map((ev) => String(ev?.calendarEventId || '').trim())
        .filter((id) => /^tour_[A-Za-z0-9_-]{6,40}$/.test(id));
      for (const cid of calIds) {
        try {
          const delCalRes = await fetch(`${base}/api/tour/calendar/sync/${encodeURIComponent(cid)}`, {
            method: 'DELETE',
            headers: { 'X-Panel-Token': tok },
          });
          if (delCalRes.status === 401) {
            setShowTokenSettings(true);
            showToast('授權已失效（401），請從控制面板重開「行程助理」再刪除', 'error');
            return;
          }
        } catch { /* ignore orphan cleanup error */ }
      }
      const res = await fetch(`${base}/api/tour/store/${encodeURIComponent(tid)}`, {
        method: 'DELETE',
        headers: { 'X-Panel-Token': tok },
      });
      const js = await res.json().catch(() => null);
      if (!res.ok || !js || js.status !== 'ok') {
        showToast(`刪除失敗：${(js && js.message) || `HTTP ${res.status}`}`, 'error');
        return;
      }
      try { localStorage.removeItem(`tourapp_cache_${tid}`); } catch { /* ignore */ }
      setAvailableTours((prev) => prev.filter((x) => x !== tid));
      setCurrentTourId('default');
      setSelectedDay(1);
      const url = new URL(window.location);
      url.searchParams.delete('tour');
      window.history.pushState({}, '', url);
      showToast(`已刪除行程「${tid}」並切回預設行程`, 'success');
    } catch (err) {
      showToast(`刪除連線失敗：${err?.message || '請檢查網路連線'}`, 'error');
    } finally {
      setDeletingTour(false);
    }
  };

  const handleAdminLogin = () => {
    if (isAdmin) {
      if (isDirty && !window.confirm('目前有尚未儲存的變更，確定要退出管理模式並捨棄變更嗎？')) {
        return;
      }
      setEditData(appData);
      setIsAdmin(false);
      return;
    }
    // 若已由研究助理控制面板自動帶入授權憑證（#rt=tb1...），直接免密碼進入管理模式！
    if (String(researchToken || '').trim()) {
      setEditData(appData);
      setIsAdmin(true);
      showToast('已透過研究助理授權自動解鎖管理模式', 'success');
      return;
    }
    setPasswordInput("");
    setShowPasswordModal(true);
  };

  const handleConfirmAdminPassword = (e) => {
    if (e) e.preventDefault();
    if (passwordInput === getDefaultAdminPassword()) {
      setEditData(appData);
      setIsAdmin(true);
      setShowPasswordModal(false);
      setPasswordInput("");
      showToast('已啟用管理員編輯模式', 'success');
    } else {
      showToast('密碼錯誤，請重新輸入', 'error');
    }
  };

  const handleExportJsonBackup = () => {
    try {
      const payload = isAdmin ? editData : appData;
      const stamp = new Date().toISOString().slice(0, 10).replace(/-/g, '');
      const safeTitle = String(payload?.eventTitle || currentTourId).replace(/[\\/:*?"<>|]/g, '_').slice(0, 24);
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json;charset=utf-8' });
      triggerFileDownload(blob, `${safeTitle}_行程備份_${stamp}.json`);
    } catch (err) {
      showToast(`匯出備份失敗：${err.message || err}`, 'error');
    }
  };

  const handleImportJsonBackup = (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    if (file.size > 10 * 1024 * 1024) {
      showToast('備份檔超過 10MB 上限，無法匯入', 'error');
      return;
    }
    if (isDirty && !window.confirm('目前有尚未儲存的變更，確定要用備份檔覆蓋編輯區？')) {
      return;
    }
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const parsed = JSON.parse(String(ev.target?.result || '{}'));
        if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed) || !parsed.itinerary || typeof parsed.itinerary !== 'object' || Array.isArray(parsed.itinerary)) {
          showToast('檔案格式不正確，請選擇本系統匯出的 JSON 備份檔', 'error');
          return;
        }
        const safeItin = {};
        Object.keys(parsed.itinerary).forEach((k) => {
          if (!/^\d{1,3}$/.test(k) || k === '__proto__' || k === 'constructor' || k === 'prototype') return;
          const dObj = parsed.itinerary[k];
          if (dObj && typeof dObj === 'object' && !Array.isArray(dObj)) {
            const safeEvents = (Array.isArray(dObj.events) ? dObj.events : []).map((rawEv) => {
              if (!rawEv || typeof rawEv !== 'object') return rawEv;
              const nextEv = { ...rawEv };
              if (nextEv.mapUrl && !isSafeHttpUrl(nextEv.mapUrl)) nextEv.mapUrl = '';
              if (Array.isArray(nextEv.attachments)) {
                nextEv.attachments = nextEv.attachments.map((att) => (
                  att && typeof att === 'object'
                    ? { ...att, url: att.url && isSafeHttpUrl(att.url) ? att.url : '' }
                    : att
                ));
              }
              if (Array.isArray(nextEv.files)) {
                nextEv.files = nextEv.files.map((f) => (
                  f && typeof f === 'object'
                    ? { ...f, url: f.url && isSafeImgUrl(f.url) ? f.url : '' }
                    : f
                ));
              }
              if (Array.isArray(nextEv.importedReports)) {
                nextEv.importedReports = nextEv.importedReports.map((rep) => (
                  rep && typeof rep === 'object'
                    ? { ...rep, url: rep.url && isSafeHttpUrl(rep.url) ? rep.url : '' }
                    : rep
                ));
              }
              return nextEv;
            });
            safeItin[k] = { ...dObj, events: safeEvents };
          }
        });
        const merged = {
          ...defaultData,
          ...parsed,
          itinerary: Object.keys(safeItin).length > 0 ? safeItin : defaultData.itinerary,
          infoCards: (Array.isArray(parsed.infoCards) && parsed.infoCards.length > 0)
            ? parsed.infoCards
            : defaultData.infoCards
        };
        const firstDay = Object.keys(merged.itinerary).map(Number).filter((n) => !Number.isNaN(n)).sort((a, b) => a - b)[0] || 1;
        setEditData(merged);
        setSelectedDay(firstDay);
        setIsAdmin(true);
        showToast('已載入備份至編輯區，確認後請儲存並同步雲端', 'success');
      } catch (err) {
        showToast(`解析 JSON 失敗：${err.message || err}`, 'error');
      }
    };
    reader.readAsText(file, 'utf-8');
  };

  const handleEventChange = (day, index, field, value) => {
    setEditData(prev => {
      const updatedEvents = [...(prev?.itinerary?.[day]?.events || [])];
      updatedEvents[index] = { ...(updatedEvents[index] || {}), [field]: value };
      return {
        ...prev,
        itinerary: { ...prev.itinerary, [day]: { ...prev.itinerary[day], events: updatedEvents } }
      };
    });
  };

  const handleAttachmentChange = (day, eventIndex, attIndex, field, value) => {
    setEditData(prev => {
      const updatedEvents = [...(prev?.itinerary?.[day]?.events || [])];
      const currentEv = updatedEvents[eventIndex] || {};
      const atts = [...(currentEv?.attachments || [{ name: "", url: "" }])];
      atts[attIndex] = { ...(atts[attIndex] || {}), [field]: value };
      updatedEvents[eventIndex] = { ...currentEv, attachments: atts };
      return {
        ...prev,
        itinerary: { ...prev.itinerary, [day]: { ...prev.itinerary[day], events: updatedEvents } }
      };
    });
  };

  const addAttachment = (day, eventIndex) => {
    setEditData(prev => {
      const updatedEvents = [...(prev?.itinerary?.[day]?.events || [])];
      const currentEv = updatedEvents[eventIndex] || {};
      const atts = [...(currentEv?.attachments || [{ name: "", url: "" }]), { name: "", url: "" }];
      updatedEvents[eventIndex] = { ...currentEv, attachments: atts };
      return {
        ...prev,
        itinerary: { ...prev.itinerary, [day]: { ...prev.itinerary[day], events: updatedEvents } }
      };
    });
  };

  const removeAttachment = (day, eventIndex, attIndex) => {
    setEditData(prev => {
      const updatedEvents = [...(prev?.itinerary?.[day]?.events || [])];
      const currentEv = updatedEvents[eventIndex] || {};
      const atts = [...(currentEv?.attachments || [{ name: "", url: "" }])];
      atts.splice(attIndex, 1);
      updatedEvents[eventIndex] = { ...currentEv, attachments: atts.length > 0 ? atts : [{ name: "", url: "" }] };
      return {
        ...prev,
        itinerary: { ...prev.itinerary, [day]: { ...prev.itinerary[day], events: updatedEvents } }
      };
    });
  };

  const compressImage = (file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        const img = new Image();
        img.onload = () => {
          const canvas = document.createElement('canvas');
          let width = img.width;
          let height = img.height;
          const maxDimension = 1200;

          if (width > maxDimension || height > maxDimension) {
            if (width > height) {
              height = Math.round((height * maxDimension) / width);
              width = maxDimension;
            } else {
              width = Math.round((width * maxDimension) / height);
              height = maxDimension;
            }
          }

          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, width, height);
          const compressedDataUrl = canvas.toDataURL('image/jpeg', 0.72);
          resolve(compressedDataUrl);
        };
        img.onerror = reject;
        img.src = e.target.result;
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  };

  const handleFileUpload = async (day, eventIndex, e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    if (!String(file.type || '').startsWith('image/')) {
      showToast('請選擇圖片檔案（JPG / PNG / WebP）', 'error');
      return;
    }
    if (file.size > 15 * 1024 * 1024) {
      showToast('圖片過大（上限 15MB），請壓縮後再上傳', 'error');
      return;
    }

    try {
      setUploadingIndex(eventIndex);
      const compressedUrl = await compressImage(file);

      setEditData(prev => {
        const updatedEvents = [...(prev?.itinerary?.[day]?.events || [])];
        const currentEv = updatedEvents[eventIndex] || {};
        const files = [...(currentEv?.files || []), { name: file.name, url: compressedUrl }];
        updatedEvents[eventIndex] = { ...currentEv, files: files };
        return {
          ...prev,
          itinerary: { ...prev.itinerary, [day]: { ...prev.itinerary[day], events: updatedEvents } }
        };
      });
      showToast(`圖片「${file.name}」已載入並最佳化`, 'success');
    } catch (err) {
      console.error(err);
      showToast('圖片處理失敗，請改選 JPG 或 PNG', 'error');
    } finally {
      setUploadingIndex(null);
    }
  };

  const removeFile = (day, eventIndex, fileIndex) => {
    setEditData(prev => {
      const updatedEvents = [...(prev?.itinerary?.[day]?.events || [])];
      const currentEv = updatedEvents[eventIndex] || {};
      const files = [...(currentEv?.files || [])];
      files.splice(fileIndex, 1);
      updatedEvents[eventIndex] = { ...currentEv, files: files };
      return {
        ...prev,
        itinerary: { ...prev.itinerary, [day]: { ...prev.itinerary[day], events: updatedEvents } }
      };
    });
  };

  const handleNoteChange = (day, eventIndex, noteIndex, field, value) => {
    setEditData(prev => {
      const updatedEvents = [...(prev?.itinerary?.[day]?.events || [])];
      const currentEv = updatedEvents[eventIndex] || {};
      const notes = [...(currentEv?.notes || [])];
      notes[noteIndex] = { ...(notes[noteIndex] || {}), [field]: value };
      updatedEvents[eventIndex] = { ...currentEv, notes: notes };
      return {
        ...prev,
        itinerary: { ...prev.itinerary, [day]: { ...prev.itinerary[day], events: updatedEvents } }
      };
    });
  };

  const addNote = (day, eventIndex) => {
    setEditData(prev => {
      const updatedEvents = [...(prev?.itinerary?.[day]?.events || [])];
      const currentEv = updatedEvents[eventIndex] || {};
      const notes = [...(currentEv?.notes || []), { title: "路線指引說明", content: "" }];
      updatedEvents[eventIndex] = { ...currentEv, notes: notes };
      return {
        ...prev,
        itinerary: { ...prev.itinerary, [day]: { ...prev.itinerary[day], events: updatedEvents } }
      };
    });
  };

  const removeNote = (day, eventIndex, noteIndex) => {
    setEditData(prev => {
      const updatedEvents = [...(prev?.itinerary?.[day]?.events || [])];
      const currentEv = updatedEvents[eventIndex] || {};
      const notes = [...(currentEv?.notes || [])];
      notes.splice(noteIndex, 1);
      updatedEvents[eventIndex] = { ...currentEv, notes: notes };
      return {
        ...prev,
        itinerary: { ...prev.itinerary, [day]: { ...prev.itinerary[day], events: updatedEvents } }
      };
    });
  };

  const addEvent = (day) => {
    setEditData(prev => {
      const updatedEvents = [...(prev?.itinerary?.[day]?.events || [])];
      let newStartTime = "12:00";
      let newEndTime = "13:00";

      if (updatedEvents.length > 0) {
        const lastEvent = updatedEvents[updatedEvents.length - 1];
        const baseTimeStr = lastEvent.endTime || lastEvent.time || "12:00";
        const parts = baseTimeStr.split(':');
        if (parts.length === 2) {
          let h = parseInt(parts[0], 10);
          let m = parseInt(parts[1], 10) + 30;
          if (!Number.isNaN(h) && !Number.isNaN(m)) {
            if (m >= 60) {
              h += 1;
              m -= 60;
            }
            if (h >= 24) { h = 23; m = 0; }
            const startHStr = String(h).padStart(2, '0');
            const startMStr = String(m).padStart(2, '0');
            newStartTime = `${startHStr}:${startMStr}`;

            const endTotal = Math.min(h * 60 + m + 60, 23 * 60 + 59);
            newEndTime = `${String(Math.floor(endTotal / 60)).padStart(2, '0')}:${String(endTotal % 60).padStart(2, '0')}`;
          }
        }
      }

      updatedEvents.push({ 
        time: newStartTime, endTime: newEndTime, icon: "activity", title: "新增活動項目", subtitle: "", note: "", mapUrl: "", 
        attachments: [{ name: "", url: "" }], files: [], notes: [], showResearch: false, researchPoint: "", researchQA: "" 
      });
      return {
        ...prev,
        itinerary: { ...prev.itinerary, [day]: { ...prev.itinerary[day], events: updatedEvents } }
      };
    });
  };

  const unsyncOrphanCalendarIds = (calIds) => {
    const validIds = calIds.filter((id) => /^tour_[A-Za-z0-9_-]{6,40}$/.test(id));
    if (!validIds.length) return;
    const base = String(researchApiBase || '').trim().replace(/\/+$/, '');
    const tok = String(researchToken || '').trim();
    if (!isSafeApiBase(base) || !tok) return;
    validIds.forEach((cid) => {
      fetch(`${base}/api/tour/calendar/sync/${encodeURIComponent(cid)}`, {
        method: 'DELETE',
        headers: { 'X-Panel-Token': tok },
      }).catch(() => { /* ignore cleanup error */ });
    });
  };

  const removeEvent = (day, index) => {
    const targetEv = editData?.itinerary?.[day]?.events?.[index];
    const calId = String(targetEv?.calendarEventId || '').trim();
    const promptMsg = calId
      ? '確定要移除此項活動？（同步撤回「近期行程」中的對應場次）'
      : '確定要移除此項活動？';
    if (window.confirm(promptMsg)) {
      if (calId) unsyncOrphanCalendarIds([calId]);
      setEditData(prev => {
        const updatedEvents = [...(prev?.itinerary?.[day]?.events || [])];
        updatedEvents.splice(index, 1);
        return {
          ...prev,
          itinerary: { ...prev.itinerary, [day]: { ...prev.itinerary[day], events: updatedEvents } }
        };
      });
    }
  };

  const moveEvent = (day, index, direction) => {
    setEditData(prev => {
      const updatedEvents = [...(prev?.itinerary?.[day]?.events || [])];
      const targetIndex = direction === 'up' ? index - 1 : index + 1;

      if (targetIndex < 0 || targetIndex >= updatedEvents.length) return prev;

      const temp = updatedEvents[index];
      updatedEvents[index] = updatedEvents[targetIndex];
      updatedEvents[targetIndex] = temp;

      return {
        ...prev,
        itinerary: { ...prev.itinerary, [day]: { ...prev.itinerary[day], events: updatedEvents } }
      };
    });
  };

  const addDay = () => {
    setEditData(prev => {
      const existingKeys = Object.keys(prev?.itinerary || {}).map(Number).filter((n) => !Number.isNaN(n));
      const maxKey = existingKeys.length > 0 ? Math.max(...existingKeys) : 0;
      const nextDay = maxKey + 1;
      let nextDateStr = '1/1';
      let nextWeekdayStr = '週一';
      const lastDayObj = prev?.itinerary?.[maxKey];
      const dm = String(lastDayObj?.date || '').match(/(\d{1,2})\s*[/\-月]\s*(\d{1,2})/);
      const yMatch = String(prev?.eventDate || '').match(/(20\d{2})/);
      const baseYear = yMatch ? Number(yMatch[1]) : new Date().getFullYear();
      if (dm) {
        const dt = new Date(baseYear, Number(dm[1]) - 1, Number(dm[2]));
        dt.setDate(dt.getDate() + 1);
        nextDateStr = `${dt.getMonth() + 1}/${dt.getDate()}`;
        nextWeekdayStr = ['週日', '週一', '週二', '週三', '週四', '週五', '週六'][dt.getDay()];
      } else {
        nextDateStr = `D${nextDay}`;
        nextWeekdayStr = '';
      }
      return {
        ...prev,
        itinerary: {
          ...(prev?.itinerary || {}),
          [nextDay]: { date: nextDateStr, weekday: nextWeekdayStr, title: "延伸考察行程", events: [] }
        }
      };
    });
  };

  const removeDay = (dayNum) => {
    if (dayNum === 1) {
      showToast('基底 DAY 1 無法移除', 'error');
      return;
    }
    const dayCalIds = (editData?.itinerary?.[dayNum]?.events || [])
      .map((ev) => String(ev?.calendarEventId || '').trim())
      .filter((id) => /^tour_[A-Za-z0-9_-]{6,40}$/.test(id));
    const msg = dayCalIds.length > 0
      ? `確定要刪除 DAY ${dayNum} 及其所有活動？（將同步撤回 ${dayCalIds.length} 筆已發布的「近期行程」）`
      : `確定要刪除 DAY ${dayNum} 及其所有活動？`;
    if (window.confirm(msg)) {
      if (dayCalIds.length > 0) unsyncOrphanCalendarIds(dayCalIds);
      setEditData(prev => {
        const newItin = { ...(prev?.itinerary || {}) };
        delete newItin[dayNum];
        return { ...prev, itinerary: newItin };
      });
      setSelectedDay(1);
    }
  };

  const handleChecklistChange = (index, value) => {
    setEditData(prev => {
      const newCl = [...(prev?.checklist || [])];
      newCl[index] = { ...(newCl[index] || {}), label: value };
      return { ...prev, checklist: newCl };
    });
  };

  const addChecklistItem = () => {
    setEditData(prev => ({
      ...prev,
      checklist: [...(prev?.checklist || []), { id: Date.now().toString(), label: '新增裝備項目' }]
    }));
  };

  const removeChecklistItem = (index) => {
    setEditData(prev => {
      const newCl = [...(prev?.checklist || [])];
      newCl.splice(index, 1);
      return { ...prev, checklist: newCl };
    });
  };

  const handleInfoCardChange = (cardIdx, field, value) => {
    setEditData(prev => {
      const cards = [...(prev?.infoCards || [])];
      if (!cards[cardIdx]) cards[cardIdx] = {};
      cards[cardIdx] = { ...cards[cardIdx], [field]: value };
      return { ...prev, infoCards: cards };
    });
  };

  const handleInfoItemChange = (cardIdx, itemIdx, field, value) => {
    setEditData(prev => {
      const cards = [...(prev?.infoCards || [])];
      if (!cards[cardIdx]) cards[cardIdx] = {};
      const items = [...(cards[cardIdx]?.items || [])];
      if (!items[itemIdx]) items[itemIdx] = {};
      items[itemIdx] = { ...items[itemIdx], [field]: value };
      cards[cardIdx] = { ...cards[cardIdx], items: items };
      return { ...prev, infoCards: cards };
    });
  };

  const addInfoItem = (cardIdx) => {
    setEditData(prev => {
      const cards = [...(prev?.infoCards || [])];
      if (!cards[cardIdx]) cards[cardIdx] = {};
      const items = [...(cards[cardIdx]?.items || []), { label: "項目名稱", value: "詳細內容" }];
      cards[cardIdx] = { ...cards[cardIdx], items: items };
      return { ...prev, infoCards: cards };
    });
  };

  const removeInfoItem = (cardIdx, itemIdx) => {
    setEditData(prev => {
      const cards = [...(prev?.infoCards || [])];
      if (!cards[cardIdx]) return prev;
      const items = [...(cards[cardIdx]?.items || [])];
      items.splice(itemIdx, 1);
      cards[cardIdx] = { ...cards[cardIdx], items: items };
      return { ...prev, infoCards: cards };
    });
  };

  const addInfoCard = () => {
    setEditData(prev => ({
      ...prev,
      infoCards: [
        ...(prev?.infoCards || []),
        {
          id: Date.now().toString(),
          title: "新增資訊卡片",
          iconType: "info",
          name: "標題名稱",
          items: [{ label: "項目名稱", value: "內容說明" }]
        }
      ]
    }));
  };

  const removeInfoCard = (cardIdx) => {
    if (window.confirm("確定要刪除這張資訊卡片嗎？")) {
      setEditData(prev => {
        const cards = [...(prev?.infoCards || [])];
        cards.splice(cardIdx, 1);
        return { ...prev, infoCards: cards };
      });
    }
  };

  const getEventIcon = (type) => {
    switch(type) {
      case 'activity': return <CalendarDays size={16} />;
      case 'pin': return <MapPin size={16} />;
      case 'coffee': return <Coffee size={16} />;
      case 'hotel': return <Hotel size={16} />;
      case 'plane': return <Plane size={16} />;
      case 'guide': return <Flag size={16} />;
      default: return <CalendarDays size={16} />;
    }
  };

  const getInfoCardIcon = (type) => {
    switch(type) {
      case 'user': return <User size={20} />;
      case 'car': return <Car size={20} />;
      case 'gift': return <Gift size={20} />;
      case 'phone': return <PhoneCall size={20} />;
      default: return <Info size={20} />;
    }
  };

  const getEventAccentClass = (ev) => {
    const ic = ev?.icon || 'activity';
    if (['plane', 'coffee', 'hotel'].includes(ic)) return 'tour-ev-card-trip';
    if (ic === 'guide') return 'tour-ev-card-guide';
    return 'tour-ev-card-visit';
  };

  const displayData = isAdmin ? editData : appData;
  const sortedDayKeys = Object.keys(displayData?.itinerary || {})
    .map(Number)
    .filter((n) => !Number.isNaN(n))
    .sort((a, b) => a - b);
  const effectiveSelectedDay = displayData?.itinerary?.[selectedDay] ? selectedDay : (sortedDayKeys[0] || 1);
  const currentDay = displayData?.itinerary?.[effectiveSelectedDay] || { title: "", events: [] };

  const categorizeEventSlot = (ev) => {
    if (ev?.icon === 'coffee') return 'lunch';
    const timeStr = String(ev?.time || '').trim();
    const parts = timeStr.split(':').map(Number);
    if (parts.length < 2 || Number.isNaN(parts[0])) return 'morning';
    const totalMin = parts[0] * 60 + (Number.isNaN(parts[1]) ? 0 : parts[1]);
    if (totalMin >= 11 * 60 + 15 && totalMin <= 13 * 60) return 'lunch';
    if (totalMin < 11 * 60 + 15) return 'morning';
    return 'afternoon';
  };

  const getEventBgColor = (ev) => {
    const icon = ev.icon || 'activity';
    if (['plane', 'coffee', 'hotel'].includes(icon)) {
      return 'bg-[#E4EEF8] border-[#CCE0F3]';
    }
    if (icon === 'guide') {
      return 'bg-[#EBF7EE] border-[#CDEBD4]';
    }
    return 'bg-[#FFF6E5] border-[#FDE5BE]';
  };

  const allEvents = Object.values(displayData?.itinerary || {}).flatMap(dObj => dObj.events || []);
  const hasTripEvents = allEvents.some(e => ['plane', 'coffee', 'hotel'].includes(e.icon));
  const hasVisitEvents = allEvents.some(e => ['activity', 'pin', undefined, ''].includes(e.icon));
  const hasGuideEvents = allEvents.some(e => e.icon === 'guide');

  const navItems = [
    { id: 'itinerary', icon: Calendar, label: '行程議程', shortLabel: '行程' },
    { id: 'checklist', icon: CheckSquare, label: '行前裝備', shortLabel: '裝備' },
    { id: 'contact', icon: Info, label: '資訊與聯絡', shortLabel: '資訊' }
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'itinerary':
        return (
          <div className={`p-4 ${d('lg:p-6')} animate-in fade-in duration-300 pb-20 ${d('lg:pb-8')}`}>
            <div className={`flex flex-col ${d('lg:flex-row lg:items-start lg:gap-6')}`}>
              
              {/* ===== 左側欄（電腦版固定側邊欄：活動看板 + 行程基本設定 + 直式天數列） ===== */}
              <div className={`w-full ${d(`lg:w-[320px] xl:w-[360px] shrink-0 lg:sticky ${isAdmin ? 'lg:top-[118px]' : 'lg:top-[70px]'} space-y-4`)}`}>
                
                {/* 活動主題看板 */}
                <div className="bg-[#1A2332] text-[#E2E8F0] p-5 rounded-lg shadow-md border-l-4 border-[#3B82F6] relative overflow-hidden font-mono mb-4 lg:mb-0">
                  <div className="relative z-10">
                    <h2 className="text-xl font-black tracking-tight">{displayData?.eventTitle}</h2>
                    <div className="flex items-center text-xs opacity-80 mt-2.5">
                      <MapPin size={13} className="mr-1 text-[#60A5FA] shrink-0" />
                      <span>{displayData?.eventLocation}</span>
                    </div>
                    <div className="text-xs opacity-70 mt-0.5">{displayData?.eventDate}</div>
                  </div>
                </div>

                {/* 管理員：基本設定 */}
                {isAdmin && (
                  <div className="bg-white border-2 border-[#2563EB] p-4 rounded-lg shadow-sm space-y-3 font-mono mb-4 lg:mb-0">
                    <div className="text-xs font-bold text-[#1E293B] border-b border-gray-200 pb-2 flex items-center justify-between gap-2">
                      <span className="flex items-center gap-1.5"><Edit3 size={15} className="text-[#2563EB] shrink-0" /> 基本設定</span>
                      <span className="text-[10px] bg-blue-100 text-blue-800 px-2 py-0.5 rounded font-bold truncate">{currentTourId}</span>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <div className="min-w-0">
                        <label className="text-[10px] text-gray-500 block mb-0.5">品牌名稱</label>
                        <input className="w-full min-w-0 text-xs border border-gray-300 rounded p-1.5 bg-[#F8FAFC] focus:bg-white font-bold focus:outline-none focus:border-[#2563EB]" value={editData?.brandName || ""} onChange={(e) => setEditData({...editData, brandName: e.target.value})} />
                      </div>
                      <div className="min-w-0">
                        <label className="text-[10px] text-gray-500 block mb-0.5">活動日期</label>
                        <input className="w-full min-w-0 text-xs border border-gray-300 rounded p-1.5 bg-[#F8FAFC] focus:bg-white focus:outline-none focus:border-[#2563EB]" value={editData?.eventDate || ""} onChange={(e) => setEditData({...editData, eventDate: e.target.value})} />
                      </div>
                    </div>
                    <div>
                      <label className="text-[10px] text-gray-500 block mb-0.5">標題</label>
                      <input className="w-full text-xs border border-gray-300 rounded p-1.5 bg-[#F8FAFC] focus:bg-white font-bold focus:outline-none focus:border-[#2563EB]" value={editData?.eventTitle || ""} onChange={(e) => setEditData({...editData, eventTitle: e.target.value})} />
                    </div>
                    <div>
                      <label className="text-[10px] text-gray-500 block mb-0.5">地點</label>
                      <input className="w-full text-xs border border-gray-300 rounded p-1.5 bg-[#F8FAFC] focus:bg-white focus:outline-none focus:border-[#2563EB]" value={editData?.eventLocation || ""} onChange={(e) => setEditData({...editData, eventLocation: e.target.value})} />
                    </div>
                  </div>
                )}

                {/* 電腦版直式天數切換清單 */}
                {!forceMobileView && (
                  <div className="hidden lg:block bg-white border border-[#CBD5E1] rounded-lg p-3 shadow-sm font-mono">
                    <div className="flex items-center justify-between border-b border-gray-200 pb-2 mb-2.5">
                      <span className="text-[11px] font-black text-[#0F172A] tracking-wider">行程天數（{sortedDayKeys.length} 天）</span>
                      {isAdmin && (
                        <button onClick={addDay} className="text-[11px] font-bold text-[#2563EB] hover:bg-blue-50 px-2 py-0.5 rounded border border-dashed border-[#2563EB] flex items-center">
                          <PlusCircle size={12} className="mr-1" /> 新增天數
                        </button>
                      )}
                    </div>
                    <div className="space-y-1.5 max-h-[46vh] overflow-y-auto pr-0.5">
                      {sortedDayKeys.map((dayNum) => {
                        const dayInfo = displayData?.itinerary?.[dayNum] || {};
                        const isSelected = effectiveSelectedDay === dayNum;
                        const evCount = (dayInfo?.events || []).length;
                        return (
                          <div
                            key={dayNum}
                            onClick={() => setSelectedDay(dayNum)}
                            className={`relative group rounded-lg p-2.5 cursor-pointer transition-all border ${
                              isSelected
                                ? 'bg-[#1E293B] text-white border-[#1E293B] shadow'
                                : 'bg-[#F8FAFC] text-[#334155] border-gray-200 hover:border-[#2563EB] hover:bg-white'
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <div className="flex items-center gap-2 min-w-0">
                                <span className={`text-[10px] font-black px-1.5 py-0.5 rounded shrink-0 ${isSelected ? 'bg-[#3B82F6] text-white' : 'bg-slate-200 text-slate-700'}`}>
                                  D{dayNum}
                                </span>
                                {isAdmin ? (
                                  <div className="flex items-center gap-1" onClick={(e) => e.stopPropagation()}>
                                    <input
                                      className="w-12 text-center text-[11px] font-black bg-white border border-gray-300 rounded px-1 py-0.5 text-[#0F172A]"
                                      value={dayInfo.date || ""}
                                      onChange={(e) => {
                                        const newItin = { ...editData.itinerary };
                                        newItin[dayNum] = { ...newItin[dayNum], date: e.target.value };
                                        setEditData({ ...editData, itinerary: newItin });
                                      }}
                                    />
                                    <input
                                      className="w-10 text-center text-[10px] bg-white border border-gray-300 rounded px-1 py-0.5 text-gray-600"
                                      value={dayInfo.weekday || ""}
                                      onChange={(e) => {
                                        const newItin = { ...editData.itinerary };
                                        newItin[dayNum] = { ...newItin[dayNum], weekday: e.target.value };
                                        setEditData({ ...editData, itinerary: newItin });
                                      }}
                                    />
                                  </div>
                                ) : (
                                  <span className="text-xs font-black shrink-0">{dayInfo?.date} <span className="text-[10px] opacity-75">({dayInfo?.weekday})</span></span>
                                )}
                              </div>
                              <div className="flex items-center gap-1.5 shrink-0">
                                <span className={`text-[10px] px-1.5 py-0.5 rounded ${isSelected ? 'bg-white/15 text-blue-200' : 'bg-gray-200/70 text-gray-500'}`}>
                                  {evCount} 項
                                </span>
                                {isAdmin && dayNum !== 1 && (
                                  <button
                                    onClick={(e) => { e.stopPropagation(); removeDay(dayNum); }}
                                    title={`刪除 DAY ${dayNum}`}
                                    className="bg-red-500/90 hover:bg-red-600 text-white rounded p-1 transition-opacity"
                                  >
                                    <Trash2 size={11} />
                                  </button>
                                )}
                              </div>
                            </div>
                            <div className={`text-[11px] mt-1 truncate ${isSelected ? 'text-slate-200' : 'text-gray-500'}`}>
                              {dayInfo?.title || '未命名主題'}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>

              {/* ===== 右側主工作區（議程時間軸與雙欄卡片編輯器） ===== */}
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-center mb-3">
                  <h2 className={`text-lg ${d('lg:text-2xl')} font-black text-[#0F172A] font-mono`}>行程議程</h2>
                  {isAdmin && (
                    <button
                      onClick={() => addEvent(effectiveSelectedDay)}
                      className={`hidden ${d('lg:inline-flex')} items-center text-xs font-bold text-white bg-[#2563EB] hover:bg-[#1D4ED8] px-3.5 py-2 rounded-lg shadow-sm font-mono transition-colors`}
                    >
                      <PlusCircle size={15} className="mr-1.5" /> 新增 DAY {effectiveSelectedDay} 活動
                    </button>
                  )}
                </div>

                {/* 手機版（或手機預覽）水平日期列：固定緊貼精簡頂部列下方，點一下輕鬆切換天數 */}
                <div
                  ref={dayStripRef}
                  className={`${d('lg:hidden')} tour-mobile-day-strip sticky z-40 bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg px-2 py-2 flex items-center mb-3 shadow-lg gap-1.5 overflow-x-auto max-w-full scrollbar-none`}
                >
                  {sortedDayKeys.map((dayNum) => {
                    const dayInfo = displayData?.itinerary?.[dayNum] || {};
                    const isSel = effectiveSelectedDay === dayNum;
                    const evCount = (dayInfo?.events || []).length;
                    return (
                      <button
                        key={dayNum}
                        type="button"
                        data-day-pill={dayNum}
                        onClick={() => setSelectedDay(dayNum)}
                        className={`flex flex-col items-center justify-center min-w-[60px] py-1.5 px-2.5 rounded-md transition-all font-mono focus:outline-none shrink-0 border ${
                          isSel
                            ? 'bg-[#1E293B] text-white border-[#1E293B] shadow-sm'
                            : 'text-[#475569] hover:text-[#0F172A] bg-white border-gray-200'
                        }`}
                      >
                        <div className="flex items-center gap-1 leading-none mb-1">
                          <span className="text-[9px] font-bold opacity-85">D{dayNum}</span>
                          {evCount > 0 && (
                            <span className={`text-[8px] px-1 rounded-sm ${isSel ? 'bg-white/20 text-white' : 'bg-gray-200/80 text-gray-600'}`}>
                              {evCount}
                            </span>
                          )}
                        </div>
                        <span className="text-[11px] font-black leading-tight">{dayInfo?.date || `第${dayNum}天`}</span>
                        <span className="text-[9px] opacity-75 leading-tight mt-0.5">{dayInfo?.weekday || '—'}</span>
                      </button>
                    );
                  })}

                  {isAdmin && (
                    <button
                      type="button"
                      onClick={addDay}
                      className="flex flex-col items-center justify-center min-w-[54px] py-2 px-2 rounded-md text-[#2563EB] bg-white hover:bg-blue-50 border border-dashed border-[#2563EB] shrink-0 font-mono shadow-sm"
                    >
                      <PlusCircle size={14} />
                      <span className="text-[9px] font-bold mt-0.5">新增天</span>
                    </button>
                  )}
                </div>

                {/* 當日主題標題列（全裝置統一卡片樣式，管理模式直接編輯日期 / 星期 / 主題 / 刪除當天） */}
                <div className="tour-day-header bg-white border border-[#CBD5E1] rounded-lg px-3.5 py-3 mb-4 shadow-sm font-mono">
                  {isAdmin ? (
                    <div className="space-y-2.5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-1.5 min-w-0">
                          <span className="bg-[#1E293B] text-white text-[10px] font-bold px-2 py-1 rounded tracking-wider shrink-0">
                            DAY {effectiveSelectedDay}
                          </span>
                          <input
                            aria-label="當日日期"
                            className="w-16 text-center text-xs font-bold bg-[#F8FAFC] border border-gray-300 rounded px-1.5 py-1 text-[#0F172A] focus:outline-none focus:border-[#2563EB]"
                            value={currentDay?.date || ""}
                            onChange={(e) => {
                              const newItin = { ...editData.itinerary };
                              newItin[effectiveSelectedDay] = { ...newItin[effectiveSelectedDay], date: e.target.value };
                              setEditData({ ...editData, itinerary: newItin });
                            }}
                            placeholder="9/14"
                          />
                          <input
                            aria-label="當日星期"
                            className="w-14 text-center text-xs bg-[#F8FAFC] border border-gray-300 rounded px-1.5 py-1 text-gray-600 focus:outline-none focus:border-[#2563EB]"
                            value={currentDay?.weekday || ""}
                            onChange={(e) => {
                              const newItin = { ...editData.itinerary };
                              newItin[effectiveSelectedDay] = { ...newItin[effectiveSelectedDay], weekday: e.target.value };
                              setEditData({ ...editData, itinerary: newItin });
                            }}
                            placeholder="週一"
                          />
                        </div>
                        {effectiveSelectedDay !== 1 && (
                          <button
                            type="button"
                            onClick={() => removeDay(effectiveSelectedDay)}
                            className="inline-flex items-center gap-1 text-[10px] font-bold text-red-600 bg-red-50 hover:bg-red-100 border border-red-200 px-2 py-1 rounded shrink-0"
                          >
                            <Trash2 size={11} /> 刪除當天
                          </button>
                        )}
                      </div>
                      <input
                        aria-label="當日行程主題"
                        className="tour-day-title-input w-full text-base font-bold text-[#0F172A] py-1 focus:outline-none font-mono"
                        value={currentDay?.title || ""}
                        onChange={(e) => {
                          const newItin = { ...editData.itinerary };
                          newItin[effectiveSelectedDay] = { ...newItin[effectiveSelectedDay], title: e.target.value };
                          setEditData({ ...editData, itinerary: newItin });
                        }}
                        placeholder="輸入當日行程主題（如：企業參訪）"
                      />
                    </div>
                  ) : (
                    <div className={`text-center ${d('lg:text-left lg:flex lg:items-center lg:gap-3')}`}>
                      <span className="bg-[#1E293B] text-white text-[10px] font-bold px-2.5 py-1 rounded mb-1.5 lg:mb-0 inline-block tracking-wider shrink-0">
                        DAY {effectiveSelectedDay} · {currentDay?.date} ({currentDay?.weekday})
                      </span>
                      <h3 className="text-base font-bold text-[#0F172A] font-mono">{currentDay?.title}</h3>
                    </div>
                  )}
                </div>

                {/* 當日活動清單 */}
                <div className="relative">
                  {currentDay?.events && currentDay.events.length > 0 ? currentDay.events.map((ev, idx) => {
                    return (
                      <div key={idx} className="flex mb-4 lg:mb-5 relative group font-mono">
                        {idx !== currentDay.events.length - 1 && (
                          <div className={`${isAdmin ? (forceMobileView ? 'hidden' : 'hidden lg:block') : 'block'} absolute left-[66px] ${d('lg:left-[88px]')} top-6 bottom-[-24px] w-[2px] bg-[#CBD5E1] z-0`}></div>
                        )}
                        
                        {/* 時間欄（手機管理模式改為卡片內全寬時間列，避免 10:00 被裁切並釋放卡片寬度） */}
                        <div className={`${isAdmin ? (forceMobileView ? 'hidden' : 'hidden lg:block') : 'block'} w-14 ${d('lg:w-20')} shrink-0 text-right pr-2.5 pt-3`}>
                          {isAdmin ? (
                            <div className="space-y-1">
                              <input className="w-full text-right text-xs font-black text-[#0F172A] border border-gray-300 rounded px-1.5 py-0.5 bg-white" value={ev?.time || ""} onChange={(e) => handleEventChange(effectiveSelectedDay, idx, 'time', e.target.value)} placeholder="09:00" />
                              <input className="w-full text-right text-[10px] text-gray-500 border border-gray-300 rounded px-1.5 py-0.5 bg-white" value={ev?.endTime || ""} onChange={(e) => handleEventChange(effectiveSelectedDay, idx, 'endTime', e.target.value)} placeholder="結束" />
                            </div>
                          ) : (
                            <>
                              <div className={`text-xs ${d('lg:text-sm')} font-black text-[#0F172A]`}>{ev?.time}</div>
                              {ev?.endTime && <div className="text-[10px] text-gray-500">— {ev.endTime}</div>}
                            </>
                          )}
                        </div>
                        
                        {/* 時間節點 */}
                        <div className={`${isAdmin ? (forceMobileView ? 'hidden' : 'hidden lg:flex') : 'flex'} w-4 justify-center pt-3.5 relative z-10 shrink-0`}>
                          <div className="w-2.5 h-2.5 rounded-full border-2 border-[#2563EB] bg-white"></div>
                        </div>
                        
                        {/* 活動卡片主體 */}
                        <div className={`flex-1 min-w-0 ${isAdmin ? (forceMobileView ? 'ml-0' : 'ml-0 lg:ml-2.5') : 'ml-2.5'} bg-white border ${isAdmin ? 'border-[#2563EB] shadow-md' : `border-[#CBD5E1] shadow-sm tour-ev-card ${getEventAccentClass(ev)}`} rounded-lg p-3.5 ${d('lg:p-4')} relative`}>
                          {isAdmin ? (
                            /* ===== 管理員編輯模式：頂部工具列 + 手機內建時間列 + 電腦版左右雙欄 ===== */
                            <div className="space-y-3">
                              <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-gray-200">
                                <div className="flex flex-wrap items-center gap-2">
                                  <span className="text-[10px] font-black bg-[#1E293B] text-white px-2 py-0.5 rounded">#{idx + 1}</span>
                                  <select className="bg-[#F1F5F9] border border-gray-300 rounded px-2 py-1 text-xs font-bold text-[#1E293B] focus:outline-none focus:border-[#2563EB] font-mono" value={ev?.icon || "activity"} onChange={(e) => handleEventChange(effectiveSelectedDay, idx, 'icon', e.target.value)}>
                                    <option value="activity">活動 / 拜訪</option>
                                    <option value="pin">地標 / 集合</option>
                                    <option value="coffee">餐飲</option>
                                    <option value="hotel">飯店</option>
                                    <option value="plane">班機</option>
                                    <option value="guide">導覽 / 展會</option>
                                  </select>
                                  {isVisitOrBoothEvent(ev) && (
                                    ev?.calendarEventId ? (
                                      <button
                                        type="button"
                                        disabled={calSyncBusyKey === `${effectiveSelectedDay}_${idx}`}
                                        onClick={() => unsyncStopFromCalendar(effectiveSelectedDay, idx, ev)}
                                        title={`已同步至近期行程（${ev.calendarEventDate || ''}），點擊撤回為私下行程`}
                                        className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-1 rounded border border-emerald-400 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 disabled:opacity-50"
                                      >
                                        <Globe size={11} /> 已放近期行程 · 撤回
                                      </button>
                                    ) : (
                                      <button
                                        type="button"
                                        disabled={calSyncBusyKey === `${effectiveSelectedDay}_${idx}`}
                                        onClick={() => openCalendarSyncPrompt(effectiveSelectedDay, idx, ev)}
                                        title="預設僅私下可見；點擊可選擇性發布這站至研究助理「近期行程」"
                                        className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-1 rounded border border-gray-300 bg-gray-50 text-gray-600 hover:bg-blue-50 hover:text-[#2563EB] hover:border-blue-300 disabled:opacity-50"
                                      >
                                        <Lock size={11} /> 私下 · 放上近期行程
                                      </button>
                                    )
                                  )}
                                </div>
                                <div className="flex items-center gap-1.5">
                                  <div className="flex bg-gray-100 rounded border border-gray-300 overflow-hidden">
                                    <button onClick={() => moveEvent(effectiveSelectedDay, idx, 'up')} disabled={idx === 0 || !!calSyncBusyKey} title="往上移" className="p-1.5 hover:bg-gray-200 text-gray-700 disabled:opacity-30 border-r border-gray-300">
                                      <ArrowUp size={13} />
                                    </button>
                                    <button onClick={() => moveEvent(effectiveSelectedDay, idx, 'down')} disabled={idx === currentDay.events.length - 1 || !!calSyncBusyKey} title="往下移" className="p-1.5 hover:bg-gray-200 text-gray-700 disabled:opacity-30">
                                      <ArrowDown size={13} />
                                    </button>
                                  </div>
                                  <button onClick={() => removeEvent(effectiveSelectedDay, idx)} disabled={!!calSyncBusyKey} title="刪除此活動" className="text-red-600 hover:text-red-800 hover:bg-red-100 p-1.5 bg-red-50 rounded border border-red-200 disabled:opacity-40">
                                    <Trash2 size={13} />
                                  </button>
                                </div>
                              </div>

                              {/* 手機管理模式專用：全寬時間輸入列（避免時間被裁切） */}
                              <div className={`${d('lg:hidden')} flex items-center gap-2 bg-[#F8FAFC] border border-gray-200 rounded-md px-2.5 py-2`}>
                                <span className="text-[10px] font-bold text-gray-500 shrink-0">時間</span>
                                <input
                                  aria-label="開始時間"
                                  className="w-20 text-center text-xs font-black text-[#0F172A] border border-gray-300 rounded px-2 py-1 bg-white focus:outline-none focus:border-[#2563EB]"
                                  value={ev?.time || ""}
                                  onChange={(e) => handleEventChange(effectiveSelectedDay, idx, 'time', e.target.value)}
                                  placeholder="09:00"
                                />
                                <span className="text-xs text-gray-400 shrink-0">—</span>
                                <input
                                  aria-label="結束時間"
                                  className="w-24 text-center text-xs text-gray-600 border border-gray-300 rounded px-2 py-1 bg-white focus:outline-none focus:border-[#2563EB]"
                                  value={ev?.endTime || ""}
                                  onChange={(e) => handleEventChange(effectiveSelectedDay, idx, 'endTime', e.target.value)}
                                  placeholder="結束(選填)"
                                />
                              </div>

                              <div className={`grid grid-cols-1 ${d('lg:grid-cols-12 lg:gap-5')} gap-3`}>
                                {/* 編輯左欄：基本資訊 */}
                                <div className={`${d('lg:col-span-6')} space-y-2.5`}>
                                  <div>
                                    <label className="text-[10px] font-bold text-gray-500 block mb-0.5">名稱</label>
                                    <input className="w-full font-bold text-[#0F172A] border border-gray-300 rounded bg-[#F8FAFC] focus:bg-white focus:border-[#2563EB] focus:outline-none px-2 py-1.5 text-xs" value={ev?.title || ""} onChange={(e) => handleEventChange(effectiveSelectedDay, idx, 'title', e.target.value)} placeholder="公司或行程名稱" />
                                  </div>
                                  <div>
                                    <label className="text-[10px] font-bold text-gray-500 block mb-0.5">窗口 / 說明</label>
                                    <textarea 
                                      className="w-full text-xs text-gray-700 border border-gray-300 rounded bg-[#F8FAFC] p-2 focus:bg-white focus:border-[#2563EB] focus:outline-none" 
                                      rows="3"
                                      value={ev?.subtitle || ""} 
                                      onChange={(e) => handleEventChange(effectiveSelectedDay, idx, 'subtitle', e.target.value)} 
                                      placeholder="接洽窗口或說明（可換行）" 
                                    />
                                  </div>
                                  <div>
                                    <label className="text-[10px] font-bold text-gray-500 block mb-0.5">地址 / 備註</label>
                                    <input className="w-full text-xs text-gray-700 border border-gray-300 rounded bg-[#F8FAFC] focus:bg-white focus:border-[#2563EB] focus:outline-none px-2 py-1.5" value={ev?.note || ""} onChange={(e) => handleEventChange(effectiveSelectedDay, idx, 'note', e.target.value)} placeholder="地址或補充說明" />
                                  </div>
                                  <div>
                                    <label className="text-[10px] font-bold text-gray-500 block mb-0.5">Google Maps 連結</label>
                                    <input className="w-full text-xs border border-gray-300 rounded px-2 py-1.5 bg-white focus:border-[#2563EB] focus:outline-none" value={ev?.mapUrl || ""} onChange={(e) => handleEventChange(effectiveSelectedDay, idx, 'mapUrl', e.target.value)} placeholder="https://maps.app.goo.gl/..." />
                                  </div>
                                </div>

                                {/* 編輯右欄：附件、圖片、路線筆記、研究重點與 QA */}
                                <div className={`${d('lg:col-span-6 lg:border-l lg:border-gray-200 lg:pl-5')} space-y-3 pt-2 ${d('lg:pt-0')} border-t ${d('lg:border-t-0')} border-dashed border-gray-200`}>
                                  {/* 附件列表 */}
                                  <div className="space-y-1.5">
                                    <div className="text-[10px] font-bold text-[#2563EB]">附件 / 報告連結：</div>
                                    {(ev?.attachments || [{ name: "", url: "" }]).map((att, attIdx) => (
                                      <div key={attIdx} className="flex items-center gap-1.5">
                                        <input 
                                          className="w-1/3 text-[11px] border border-gray-300 rounded px-2 py-1 bg-white font-bold" 
                                          value={att?.name || ""} 
                                          onChange={(e) => handleAttachmentChange(effectiveSelectedDay, idx, attIdx, 'name', e.target.value)} 
                                          placeholder="名稱 (如手冊)" 
                                        />
                                        <input 
                                          className="flex-1 min-w-0 text-[11px] border border-gray-300 rounded px-2 py-1 bg-white" 
                                          value={att?.url || ""} 
                                          onChange={(e) => handleAttachmentChange(effectiveSelectedDay, idx, attIdx, 'url', e.target.value)} 
                                          placeholder="網址" 
                                        />
                                        <button onClick={() => removeAttachment(effectiveSelectedDay, idx, attIdx)} className="text-red-600 p-1 bg-red-50 hover:bg-red-100 rounded">
                                          <Trash2 size={12} />
                                        </button>
                                      </div>
                                    ))}
                                    <div className="flex flex-wrap items-center gap-1.5">
                                      <button onClick={() => addAttachment(effectiveSelectedDay, idx)} className="text-[10px] font-bold text-[#2563EB] bg-blue-50 hover:bg-blue-100 px-2.5 py-1 rounded border border-blue-200 border-dashed">
                                        + 新增附件
                                      </button>
                                      {isVisitOrBoothEvent(ev) && (
                                        <button
                                          type="button"
                                          onClick={() => openImportReportModal(effectiveSelectedDay, idx, ev)}
                                          className="inline-flex items-center gap-1 text-[10px] font-bold text-white bg-indigo-600 hover:bg-indigo-700 px-2.5 py-1 rounded shadow-sm transition-colors"
                                        >
                                          <BookOpen size={11} /> 匯入報告
                                        </button>
                                      )}
                                    </div>
                                    {renderImportedReportCards(ev, effectiveSelectedDay, idx, true)}
                                  </div>

                                  {/* 路線圖 / 照片 */}
                                  <div className="space-y-1.5 pt-2 border-t border-gray-200">
                                    <div className="text-[10px] font-bold text-[#2563EB]">路線圖 / 照片：</div>
                                    {(ev?.files || []).map((file, fIdx) => (
                                      <div key={fIdx} className="flex items-center justify-between bg-gray-50 border rounded px-2 py-1 text-[11px]">
                                        <span className="font-bold truncate max-w-[240px] inline-flex items-center gap-1.5"><ImageIcon size={12} className="shrink-0 text-[#2563EB]" />{file.name}</span>
                                        <button onClick={() => removeFile(effectiveSelectedDay, idx, fIdx)} className="text-red-600 p-0.5 bg-red-50 rounded">
                                          <Trash2 size={12} />
                                        </button>
                                      </div>
                                    ))}
                                    <label className="inline-flex items-center text-[10px] font-bold text-white bg-[#2563EB] hover:bg-[#1D4ED8] px-3 py-1.5 rounded-lg shadow-sm cursor-pointer transition-all">
                                      {uploadingIndex === idx ? (
                                        <>
                                          <Loader2 size={12} className="mr-1.5 animate-spin" /> 優化處理中...
                                        </>
                                      ) : (
                                        <>
                                          <Upload size={12} className="mr-1.5" /> 選擇圖片自動加入
                                        </>
                                      )}
                                      <input 
                                        type="file" 
                                        accept="image/*"
                                        className="hidden" 
                                        disabled={uploadingIndex !== null}
                                        onChange={(e) => handleFileUpload(effectiveSelectedDay, idx, e)} 
                                      />
                                    </label>
                                  </div>

                                  {/* 路線引導 / 文字筆記 */}
                                  <div className="space-y-2 pt-2 border-t border-gray-200">
                                    <div className="text-[10px] font-bold text-[#2563EB]">路線引導 / 文字筆記：</div>
                                    {(ev?.notes || []).map((note, noteIdx) => (
                                      <div key={noteIdx} className="bg-[#F8FAFC] p-2.5 rounded border border-gray-200 space-y-1.5">
                                        <div className="flex items-center gap-1.5">
                                          <input 
                                            className="flex-1 text-[11px] font-bold border border-gray-300 rounded px-2 py-1 bg-white text-[#0F172A]" 
                                            value={note?.title || ""} 
                                            onChange={(e) => handleNoteChange(effectiveSelectedDay, idx, noteIdx, 'title', e.target.value)} 
                                            placeholder="按鈕名稱 (例如: 接待辦理方式)" 
                                          />
                                          <button onClick={() => removeNote(effectiveSelectedDay, idx, noteIdx)} className="text-red-600 p-1 bg-red-50 rounded">
                                            <Trash2 size={12} />
                                          </button>
                                        </div>
                                        <textarea 
                                          className="w-full text-[11px] border border-gray-300 rounded p-1.5 bg-white" 
                                          rows="2"
                                          value={note?.content || ""} 
                                          onChange={(e) => handleNoteChange(effectiveSelectedDay, idx, noteIdx, 'content', e.target.value)} 
                                          placeholder="輸入詳細文字路線指引說明..." 
                                        />
                                      </div>
                                    ))}
                                    <button onClick={() => addNote(effectiveSelectedDay, idx)} className="text-[10px] font-bold text-[#2563EB] bg-blue-50 hover:bg-blue-100 px-2.5 py-1 rounded border border-blue-200 border-dashed">
                                      + 新增路線筆記
                                    </button>
                                  </div>

                                  {/* 研究重點與預計 QA */}
                                  <div className="pt-2 border-t border-gray-200 space-y-2">
                                    <label className="flex items-center gap-1.5 text-xs font-bold text-[#2563EB] cursor-pointer">
                                      <input 
                                        type="checkbox" 
                                        className="w-4 h-4 rounded text-blue-600 focus:ring-blue-500"
                                        checked={ev?.showResearch || false}
                                        onChange={(e) => handleEventChange(effectiveSelectedDay, idx, 'showResearch', e.target.checked)}
                                      />
                                      <BookOpen size={13} className="shrink-0" /> 啟用研究重點與預計 QA 欄位
                                    </label>

                                    {ev?.showResearch && (
                                      <div className="space-y-2 bg-[#F8FAFC] p-2.5 rounded border border-blue-100">
                                        <div>
                                          <label className="text-[10px] font-bold text-gray-500 block mb-0.5">研究重點內容：</label>
                                          <textarea 
                                            className="w-full text-xs border border-gray-300 rounded p-1.5 bg-white" 
                                            rows="2"
                                            value={ev?.researchPoint || ""} 
                                            onChange={(e) => handleEventChange(effectiveSelectedDay, idx, 'researchPoint', e.target.value)}
                                            placeholder="請輸入重點摘要..."
                                          />
                                        </div>
                                        <div>
                                          <label className="text-[10px] font-bold text-gray-500 block mb-0.5">預計 QA 內容：</label>
                                          <textarea 
                                            className="w-full text-xs border border-gray-300 rounded p-1.5 bg-white" 
                                            rows="2"
                                            value={ev?.researchQA || ""} 
                                            onChange={(e) => handleEventChange(effectiveSelectedDay, idx, 'researchQA', e.target.value)}
                                            placeholder="請輸入預計 QA..."
                                          />
                                        </div>
                                      </div>
                                    )}
                                  </div>
                                </div>
                              </div>
                            </div>
                          ) : (
                            /* ===== 一般閱讀模式 ===== */
                            (() => {
                              const cleanNote = String(ev?.note || '').trim();
                              const cleanSub = String(ev?.subtitle || '').trim();
                              const showNote = Boolean(cleanNote && !cleanSub.includes(cleanNote));
                              const hasActionBtns = Boolean(
                                isSafeHttpUrl(ev?.mapUrl)
                                || (ev?.attachments || []).some((a) => isSafeHttpUrl(a?.url))
                                || (ev?.files || []).some((f) => isSafeImgUrl(f?.url))
                                || (ev?.notes || []).some((n) => Boolean(n?.title))
                                || (ev?.showResearch && (ev?.researchPoint || ev?.researchQA))
                              );
                              return (
                            <>
                              <div className="flex items-start">
                                <div className="bg-[#F1F5F9] text-[#1E293B] p-2 rounded mr-3 shrink-0">
                                  {getEventIcon(ev?.icon)}
                                </div>
                                <div className="flex-1 min-w-0">
                                  <div className={`font-bold text-[#0F172A] text-xs ${d('lg:text-sm')}`}>{ev?.title}</div>
                                  {cleanSub && <div className={`text-[11px] ${d('lg:text-xs')} text-gray-600 mt-1 whitespace-pre-line leading-relaxed`}>{cleanSub}</div>}
                                  {showNote && <div className={`text-[10px] ${d('lg:text-xs')} text-[#2563EB] mt-1.5 font-sans font-medium`}>{cleanNote}</div>}
                                </div>
                              </div>
                              
                              {hasActionBtns && (
                              <div className="flex flex-wrap gap-2 mt-3 pt-2.5 border-t border-[#F1F5F9] font-sans items-center">
                                {isSafeHttpUrl(ev?.mapUrl) && (
                                  <a href={ev.mapUrl} target="_blank" rel="noopener noreferrer" className="flex items-center text-[10px] lg:text-xs font-bold text-[#1E293B] bg-[#F1F5F9] hover:bg-[#E2E8F0] px-2.5 py-1 rounded transition-colors">
                                    <MapPin size={12} className="mr-1 text-[#2563EB]" /> Google Maps
                                  </a>
                                )}
                                
                                {ev?.attachments && ev.attachments.map((att, i) => isSafeHttpUrl(att?.url) ? (
                                  <button 
                                    key={i} 
                                    onClick={() => setModalContent({ eventTitle: ev?.title || "行程", title: att.name || '報告連結', webUrl: att.url })}
                                    className="flex items-center text-[10px] lg:text-xs font-bold text-[#1E293B] bg-[#F1F5F9] hover:bg-[#E2E8F0] px-2.5 py-1 rounded transition-colors"
                                  >
                                    <LinkIcon size={12} className="mr-1 text-[#2563EB]" /> {att.name || `附件 ${i + 1}`}
                                  </button>
                                ) : null)}

                                {ev?.files && ev.files.map((file, i) => isSafeImgUrl(file?.url) ? (
                                  <button 
                                    key={i} 
                                    onClick={() => setModalContent({ eventTitle: ev?.title || "行程", title: file.name || '路線引導圖', imageUrl: file.url })}
                                    className="flex items-center text-[10px] lg:text-xs font-bold text-[#1E293B] bg-blue-50 hover:bg-blue-100 px-2.5 py-1 rounded transition-colors border border-blue-200"
                                  >
                                    <ImageIcon size={12} className="mr-1 text-[#2563EB]" /> {file.name || `路線圖 ${i + 1}`}
                                  </button>
                                ) : null)}

                                {ev?.notes && ev.notes.map((note, i) => note?.title ? (
                                  <button 
                                    key={i} 
                                    onClick={() => setModalContent({ eventTitle: ev?.title || "行程", title: note.title, text: note.content })}
                                    className="flex items-center gap-1 text-[10px] lg:text-xs font-bold text-white bg-slate-700 hover:bg-slate-800 px-3 py-1 rounded-lg shadow-sm transition-all"
                                  >
                                    <Navigation size={11} /> {note.title}
                                  </button>
                                ) : null)}

                                {ev?.showResearch && ev?.researchPoint && (
                                  <button 
                                    onClick={() => setModalContent({ eventTitle: ev?.title || "行程", title: "研究重點摘要", text: ev.researchPoint })}
                                    className="flex items-center gap-1 text-[10px] lg:text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 px-3 py-1 rounded-lg shadow-sm transition-all"
                                  >
                                    <BookOpen size={11} /> 研究重點
                                  </button>
                                )}

                                {ev?.showResearch && ev?.researchQA && (
                                  <button 
                                    onClick={() => setModalContent({ eventTitle: ev?.title || "行程", title: "預計 QA 討論", text: ev.researchQA })}
                                    className="flex items-center gap-1 text-[10px] lg:text-xs font-bold text-white bg-purple-600 hover:bg-purple-700 px-3 py-1 rounded-lg shadow-sm transition-all"
                                  >
                                    <HelpCircle size={11} /> 預計 QA
                                  </button>
                                )}
                              </div>
                              )}
                              {renderImportedReportCards(ev, effectiveSelectedDay, idx, false)}
                            </>
                              );
                            })()
                          )}
                        </div>
                      </div>
                    );
                  }) : (
                    <div className="text-center py-12 bg-white rounded-lg border border-dashed border-gray-300 text-gray-400 font-mono text-xs">
                      尚無建立排程
                    </div>
                  )}
                  
                  {isAdmin && (
                    <div className={`ml-0 ${d('lg:ml-[104px]')} mt-2 font-mono`}>
                      <button onClick={() => addEvent(effectiveSelectedDay)} className="w-full lg:w-auto flex items-center justify-center text-xs font-bold text-[#1E293B] bg-white px-4 py-2.5 rounded-lg border-2 border-[#2563EB] border-dashed hover:bg-blue-50 transition-colors">
                        <PlusCircle size={15} className="mr-1.5 text-[#2563EB]" /> 新增 DAY {effectiveSelectedDay} 活動
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        );

      case 'checklist': {
        const clItems = displayData?.checklist || [];
        const clDone = clItems.filter((it) => !!userChecklist[it?.id]).length;
        const clPct = clItems.length > 0 ? Math.round((clDone / clItems.length) * 100) : 0;
        return (
          <div className={`p-4 ${d('lg:p-6')} animate-in fade-in duration-300 font-mono pb-20 ${d('lg:pb-8')}`}>
            <div className="flex flex-wrap justify-between items-end gap-2 mb-3">
              <h2 className={`text-lg ${d('lg:text-2xl')} font-black text-[#0F172A]`}>行前清單</h2>
              {clItems.length > 0 && (
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-bold text-[#2563EB]">
                    已完成 {clDone} / {clItems.length}（{clPct}%）
                  </span>
                  {clDone > 0 && (
                    <button
                      type="button"
                      onClick={resetUserChecklist}
                      className="inline-flex items-center gap-1 text-[10px] font-bold text-gray-500 hover:text-[#0F172A] px-2 py-1 rounded border border-gray-300 bg-white hover:bg-gray-50 transition-colors"
                    >
                      <RotateCcw size={11} /> 重置勾選
                    </button>
                  )}
                </div>
              )}
            </div>

            {clItems.length > 0 && (
              <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden mb-3">
                <div
                  className="h-full bg-[#2563EB] transition-all duration-300 rounded-full"
                  style={{ width: `${clPct}%` }}
                />
              </div>
            )}
            
            <p className="text-[11px] text-gray-500 mb-4">勾選紀錄僅存於本機。</p>

            <div className={`grid grid-cols-1 ${isAdmin ? d('lg:grid-cols-2 lg:gap-6') : ''} gap-4 items-start`}>
              {isAdmin && (
                <div className="bg-white border-2 border-[#2563EB] p-4 rounded-lg shadow-sm space-y-2.5">
                  <div className="text-xs font-bold text-[#1E293B] border-b border-gray-200 pb-2 mb-2 flex items-center gap-1.5">
                    <Wrench size={13} className="text-[#2563EB]" /> 編輯清單項目
                  </div>
                  {clItems.map((item, idx) => (
                    <div key={item?.id || idx} className="flex items-center gap-2">
                      <span className="text-[10px] text-gray-400 w-5 text-right">{idx + 1}.</span>
                      <input className="flex-1 text-xs border border-gray-300 rounded p-2 bg-[#F8FAFC] focus:bg-white focus:border-[#2563EB] focus:outline-none" value={item?.label || ""} onChange={(e) => handleChecklistChange(idx, e.target.value)} />
                      <button onClick={() => removeChecklistItem(idx)} className="text-red-600 p-1.5 bg-red-50 rounded hover:bg-red-100"><Trash2 size={14} /></button>
                    </div>
                  ))}
                  <button onClick={addChecklistItem} className="flex items-center text-xs font-bold text-[#2563EB] bg-blue-50 hover:bg-blue-100 px-3 py-2 rounded border border-blue-200 border-dashed mt-2">
                    <PlusCircle size={14} className="mr-1.5" /> 新增裝備項目
                  </button>
                </div>
              )}

              <div className="bg-white rounded-lg shadow-sm border border-[#CBD5E1] overflow-hidden">
                <div className={`grid grid-cols-1 ${!isAdmin ? d('lg:grid-cols-2') : ''}`}>
                  {clItems.map((item) => (
                    <div key={item?.id} onClick={() => toggleCheck(item?.id)} className="flex items-center p-3.5 border-b border-[#F1F5F9] cursor-pointer hover:bg-[#F8FAFC]">
                      <div className={`w-5 h-5 rounded border-2 flex items-center justify-center mr-3 transition-colors shrink-0 ${userChecklist[item?.id] ? 'border-[#1E293B] bg-[#1E293B]' : 'border-[#CBD5E1]'}`}>
                        {userChecklist[item?.id] && <CheckSquare size={13} className="text-white" />}
                      </div>
                      <span className={`text-xs ${d('lg:text-sm')} font-medium ${userChecklist[item?.id] ? 'text-gray-400 line-through' : 'text-[#0F172A]'}`}>{item?.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );
      }

      case 'contact':
        return (
          <div className={`p-4 ${d('lg:p-6')} space-y-6 animate-in fade-in duration-300 font-mono pb-20 ${d('lg:pb-8')}`}>
            <div className="flex justify-between items-center mb-1">
              <h2 className={`text-lg ${d('lg:text-2xl')} font-black text-[#0F172A]`}>聯絡資訊</h2>
              {isAdmin && (
                <button onClick={addInfoCard} className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-3 py-1.5 rounded-lg text-xs flex items-center shadow">
                  <PlusCircle size={14} className="mr-1.5" /> 新增卡片
                </button>
              )}
            </div>

            {isAdmin && (
              <div className="bg-[#F8FAFC] border-2 border-[#2563EB] p-4 rounded-xl shadow-sm space-y-4 text-xs">
                  <div className="font-bold text-[#1E293B] flex items-center gap-1.5 border-b pb-2">
                  <Wrench size={13} className="text-[#2563EB]" /> 編輯資訊卡片
                </div>

                <div className={`grid grid-cols-1 ${d('lg:grid-cols-2')} gap-4`}>
                  {(displayData?.infoCards || []).map((card, cIdx) => (
                    <div key={card?.id || cIdx} className="bg-white border border-gray-300 p-3.5 rounded-lg space-y-2.5 shadow-sm">
                      <div className="flex items-center justify-between gap-2 border-b pb-2">
                        <div className="flex-1 grid grid-cols-2 gap-2">
                          <input className="border border-gray-300 rounded p-1.5 text-xs font-bold" value={card?.title || ""} onChange={(e) => handleInfoCardChange(cIdx, 'title', e.target.value)} placeholder="卡片大標題 (如 主要聯絡窗口)" />
                          <select className="border border-gray-300 rounded p-1.5 text-xs bg-white" value={card?.iconType || "info"} onChange={(e) => handleInfoCardChange(cIdx, 'iconType', e.target.value)}>
                            <option value="user">聯絡人</option>
                            <option value="car">司機 / 交通</option>
                            <option value="gift">伴手禮 / 禮品</option>
                            <option value="phone">緊急電話</option>
                            <option value="info">其他資訊</option>
                          </select>
                        </div>
                        <button onClick={() => removeInfoCard(cIdx)} className="text-red-600 p-1.5 bg-red-50 hover:bg-red-100 rounded">
                          <Trash2 size={14} />
                        </button>
                      </div>

                      <div className="grid grid-cols-1">
                        <input className="border border-gray-300 rounded p-1.5 text-xs font-bold" value={card?.name || ""} onChange={(e) => handleInfoCardChange(cIdx, 'name', e.target.value)} placeholder="主要名稱 (如 Peter Liu)" />
                      </div>

                      <div className="space-y-1.5 pt-1">
                        <div className="text-[10px] font-bold text-[#2563EB]">聯絡明細</div>
                        {(card?.items || []).map((item, itemIdx) => (
                          <div key={itemIdx} className="flex items-center gap-1.5">
                            <input 
                              className="w-1/3 text-[11px] border border-gray-300 rounded px-2 py-1 bg-white font-bold text-gray-700" 
                              value={item?.label || ""} 
                              onChange={(e) => handleInfoItemChange(cIdx, itemIdx, 'label', e.target.value)} 
                              placeholder="標題 (如 LINE ID)" 
                            />
                            <input 
                              className="flex-1 text-[11px] border border-gray-300 rounded px-2 py-1 bg-white" 
                              value={item?.value || ""} 
                              onChange={(e) => handleInfoItemChange(cIdx, itemIdx, 'value', e.target.value)} 
                              placeholder="內容 (如 lowgeliu)" 
                            />
                            <button onClick={() => removeInfoItem(cIdx, itemIdx)} className="text-red-600 p-1 bg-red-50 rounded">
                              <Trash2 size={12} />
                            </button>
                          </div>
                        ))}
                        <button onClick={() => addInfoItem(cIdx)} className="text-[10px] font-bold text-[#2563EB] bg-blue-50 hover:bg-blue-100 px-2.5 py-1 rounded border border-blue-200 border-dashed mt-1">
                          + 新增資訊項目
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className={`grid grid-cols-1 ${d('md:grid-cols-2 lg:grid-cols-3')} gap-4`}>
              {(displayData?.infoCards || []).map((card, cIdx) => (
                <div key={card?.id || cIdx} className="bg-[#1A2332] text-white rounded-lg shadow-md overflow-hidden border-t-2 border-[#3B82F6] flex flex-col">
                  <div className="p-4 flex items-center border-b border-[#2D3748]">
                    <div className="bg-[#2563EB] text-white rounded p-2.5 mr-3 shrink-0">
                      {getInfoCardIcon(card?.iconType)}
                    </div>
                    <div className="min-w-0">
                      <div className="text-base font-bold truncate">{card?.title}</div>
                      {card?.name && <div className="text-xs opacity-80 mt-0.5 truncate">{card?.name}</div>}
                    </div>
                  </div>
                  <div className="p-4 space-y-3 bg-[#111827] text-xs flex-1">
                    {(card?.items || []).map((item, itemIdx) => (
                      <div key={itemIdx}>
                        <div className="text-[9px] opacity-60 uppercase">{item?.label}</div>
                        <div className="font-bold tracking-wider mt-0.5 break-words">{item?.value}</div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      default:
        return <div className="p-10 text-center text-gray-400 font-mono">系統建置中...</div>;
    }
  };

  return (
    <div className="tour-app-root min-h-screen bg-[#E2E8F0]">
      <style>{`
        @media print {
          @page {
            size: A4 landscape;
            margin: 5mm;
          }
          html, body {
            margin: 0 !important;
            padding: 0 !important;
            background: #ffffff !important;
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
            overflow: visible !important;
          }
          .app-main-view, .no-print {
            display: none !important;
          }
          .print-target-modal {
            position: fixed !important;
            inset: 0 !important;
            width: 100vw !important;
            height: 100vh !important;
            background: #ffffff !important;
            display: flex !important;
            flex-direction: column !important;
            justify-content: flex-start !important;
            align-items: stretch !important;
            padding: 0 !important;
            margin: 0 !important;
            border: none !important;
            box-shadow: none !important;
            z-index: 999999 !important;
          }
          .print-table-wrapper {
            width: 100% !important;
            height: 100% !important;
            display: flex !important;
            flex-direction: column !important;
            zoom: 82% !important;
          }
          table {
            page-break-inside: avoid !important;
            break-inside: avoid !important;
          }
        }
      `}</style>

      {/* 網頁主容器（手機版維持 max-w-md；電腦版自動擴展至 max-w-7xl 寬版工作台） */}
      <div className={`app-main-view max-w-md ${d('lg:max-w-7xl')} mx-auto bg-[#F8FAFC] min-h-screen ${isAdmin ? 'pb-28' : 'pb-24'} ${d('lg:pb-10')} font-sans shadow-2xl relative border-x border-[#CBD5E1] transition-all duration-200`}>
        
        {/* 頂部導覽列（手機僅固定精簡品牌列，釋放可視編輯空間；管理員工具列於手機隨頁面捲動） */}
        <div ref={topBarRef} className="bg-white border-b border-[#CBD5E1] shadow-sm sticky top-0 z-50 px-3 lg:px-6 py-2.5">
          <div className="flex flex-wrap sm:flex-nowrap justify-between items-center gap-2 lg:gap-3">
            {/* 左側：品牌名稱 */}
            <div className="flex items-center gap-1.5 min-w-0 flex-1">
              <div className="text-[#0F172A] font-black text-[11px] sm:text-xs md:text-sm tracking-wide sm:tracking-widest font-mono flex items-center truncate">
                <TrendingUp size={15} className="mr-1 sm:mr-1.5 text-[#2563EB] shrink-0" /> {appData?.brandName}
              </div>
              {isDirty && (
                <span className="inline-flex items-center gap-1 text-[9px] bg-amber-100 text-amber-800 border border-amber-300 px-2 py-0.5 rounded-full font-mono font-bold shrink-0">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" /> 未儲存
                </span>
              )}
              {!isAdmin && currentTourId !== 'default' && (
                <span className="text-[9px] bg-slate-100 text-slate-700 px-2 py-0.5 rounded font-mono font-bold border shrink-0">
                  {currentTourId}
                </span>
              )}
            </div>

            {/* 中央：電腦版主分頁切換（取代手機底部導覽列） */}
            {!forceMobileView && (
              <div className="hidden lg:flex items-center bg-[#F1F5F9] p-1 rounded-lg border border-gray-200 font-mono">
                {navItems.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center px-4 py-1.5 rounded-md text-xs font-bold transition-all ${
                      activeTab === tab.id
                        ? 'bg-[#1E293B] text-white shadow-sm'
                        : 'text-gray-600 hover:text-[#0F172A]'
                    }`}
                  >
                    <tab.icon size={14} className="mr-1.5" />
                    {tab.label}
                  </button>
                ))}
              </div>
            )}

            {/* 右側：字體大小 + 深淺色切換 + 桌機/手機視圖切換 + 管理解鎖 + 電腦版儲存按鈕 */}
            <div className="flex items-center gap-1.5 shrink-0 font-mono flex-wrap justify-end">
              <div className="tour-font-control" role="group" aria-label="字體大小調整">
                <button
                  type="button"
                  data-size="std"
                  onClick={() => setFontSize('std')}
                  title="標準字體"
                  className={`tour-font-seg ${fontSize === 'std' ? 'is-active' : ''}`}
                >
                  A
                </button>
                <button
                  type="button"
                  data-size="lg"
                  onClick={() => setFontSize('lg')}
                  title="大字體"
                  className={`tour-font-seg ${fontSize === 'lg' ? 'is-active' : ''}`}
                >
                  A+
                </button>
                <button
                  type="button"
                  data-size="xl"
                  onClick={() => setFontSize('xl')}
                  title="特大字體"
                  className={`tour-font-seg ${fontSize === 'xl' ? 'is-active' : ''}`}
                >
                  A++
                </button>
              </div>

              <button
                type="button"
                onClick={() => setThemeMode((prev) => (prev === 'dark' ? 'light' : 'dark'))}
                title={themeMode === 'dark' ? '切換為淺色模式' : '切換為深色模式'}
                className="tour-theme-btn"
              >
                {themeMode === 'dark' ? (
                  <><Sun size={13} /> <span className="hidden sm:inline">淺色</span></>
                ) : (
                  <><Moon size={13} /> <span className="hidden sm:inline">深色</span></>
                )}
              </button>

              <button
                type="button"
                onClick={() => setForceMobileView((prev) => !prev)}
                title={forceMobileView ? '切換回電腦寬版編輯畫面' : '預覽客戶手機版畫面'}
                className="hidden lg:inline-flex items-center text-[11px] font-bold px-2.5 py-1.5 rounded-md border border-gray-300 bg-gray-50 hover:bg-gray-100 text-gray-700 transition-colors"
              >
                {forceMobileView ? (
                  <><Monitor size={13} className="mr-1 text-[#2563EB]" /> 電腦寬版</>
                ) : (
                  <><Smartphone size={13} className="mr-1 text-[#2563EB]" /> 手機預覽</>
                )}
              </button>

              {isAdmin && !forceMobileView && (
                <button
                  type="button"
                  disabled={savingToCloud}
                  onClick={handleSaveToCloud}
                  className="hidden lg:inline-flex items-center bg-[#2563EB] hover:bg-[#1D4ED8] disabled:opacity-60 text-white font-bold px-3 py-1.5 rounded-md text-xs shadow transition-colors"
                >
                  {savingToCloud ? <><Loader2 size={13} className="mr-1.5 animate-spin" /> 儲存中...</> : <><Save size={13} className="mr-1.5" /> 儲存並同步雲端</>}
                </button>
              )}

              <button
                type="button"
                onClick={handleAdminLogin}
                className={`inline-flex items-center text-[10px] lg:text-[11px] font-bold px-2 py-1 lg:px-2.5 lg:py-1.5 rounded-md transition-colors whitespace-nowrap ${
                  isAdmin
                    ? 'bg-[#2563EB] text-white hover:bg-[#1D4ED8]'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200 border border-slate-200'
                }`}
              >
                <Shield size={12} className="mr-1 shrink-0" />
                {isAdmin ? (
                  <><span className="sm:hidden">登出</span><span className="hidden sm:inline">ADMIN (登出)</span></>
                ) : '管理員'}
              </button>
            </div>
          </div>
        </div>

        {/* 管理員工具列（手機隨頁面捲動不遮擋日期列；電腦版固定緊貼頂部列下方） */}
        {isAdmin && (
          <div className={`tour-admin-toolbar ${d('lg:sticky lg:z-40')} bg-white border-b border-[#CBD5E1] shadow-sm px-3 lg:px-6 py-2 font-mono text-[11px] flex flex-col ${d('lg:flex-row lg:items-center lg:justify-between')} gap-2`}>
              <div className={`flex flex-wrap items-center gap-1.5 min-w-0 ${d('lg:flex-nowrap')}`}>
                <div className={`flex items-center gap-1.5 w-full ${d('lg:w-auto')} min-w-0`}>
                  <span className="text-gray-500 font-bold shrink-0">行程切換:</span>
                  <select 
                    className={`flex-1 min-w-0 ${d('lg:w-64 lg:flex-none')} bg-gray-50 border border-gray-300 rounded px-2 py-1 text-[11px] font-bold text-[#0F172A]`}
                    value={currentTourId}
                    onChange={(e) => handleSwitchTour(e.target.value)}
                  >
                    {availableTours.map((t) => (
                      <option key={t} value={t}>
                        {t === 'default' ? '預設行程' : t}
                      </option>
                    ))}
                  </select>
                </div>
                <div className={`flex flex-wrap items-center gap-1.5 w-full ${d('lg:w-auto')}`}>
                  <button 
                    onClick={handleCreateNewTour} 
                    title="建立全新行程空間"
                    className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-2.5 py-1 rounded text-[11px] shrink-0 shadow-sm whitespace-nowrap"
                  >
                    + 新增行程
                  </button>
                  <button 
                    onClick={handleCopyLink} 
                    title="複製此行程專屬分享網址"
                    className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-2 py-1 rounded border border-gray-300 shrink-0 flex items-center text-[11px] whitespace-nowrap"
                  >
                    {copied ? <><Check size={12} className="text-green-600 mr-1" />已複製</> : <><Copy size={12} className="mr-1" />分享連結</>}
                  </button>
                  <button
                    type="button"
                    onClick={handleExportJsonBackup}
                    title="下載目前行程 JSON 備份檔"
                    className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-2 py-1 rounded border border-gray-300 shrink-0 flex items-center text-[11px] whitespace-nowrap"
                  >
                    <Download size={12} className="mr-1" />備份
                  </button>
                  <label
                    title="從 JSON 備份檔還原行程"
                    className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-2 py-1 rounded border border-gray-300 shrink-0 flex items-center text-[11px] cursor-pointer whitespace-nowrap"
                  >
                    <Upload size={12} className="mr-1" />還原
                    <input type="file" accept="application/json,.json" className="hidden" onChange={handleImportJsonBackup} />
                  </label>
                  {currentTourId !== 'default' && (
                    <button
                      type="button"
                      disabled={deletingTour}
                      onClick={handleDeleteCurrentTour}
                      title="刪除此行程空間（移至 Google Drive 垃圾桶）"
                      className="bg-red-50 hover:bg-red-100 text-red-600 px-2 py-1 rounded border border-red-200 shrink-0 flex items-center text-[11px] whitespace-nowrap disabled:opacity-50"
                    >
                      <Trash2 size={12} className="mr-1" />{deletingTour ? '刪除中' : '刪除行程'}
                    </button>
                  )}
                </div>
              </div>

              <div className={`flex flex-col ${d('lg:flex-row lg:items-center')} gap-1.5`}>
                <div className={`grid grid-cols-2 ${d('lg:flex lg:items-center')} gap-1.5`}>
                  <button
                    type="button"
                    onClick={() => setShowMatrixModal(true)}
                    className="w-full lg:w-auto bg-[#1E293B] hover:bg-[#0F172A] text-white font-bold py-1.5 px-3 rounded text-[11px] flex items-center justify-center shadow transition-colors whitespace-nowrap"
                  >
                    <Table size={13} className="mr-1.5 text-blue-400 shrink-0" /> 行程總表
                  </button>
                  <button
                    type="button"
                    onClick={handleExportVerticalDm}
                    disabled={exportingDm}
                    className="w-full lg:w-auto bg-amber-600 hover:bg-amber-700 disabled:opacity-60 text-white font-bold py-1.5 px-3 rounded text-[11px] flex items-center justify-center shadow transition-colors"
                  >
                    {exportingDm ? (
                      <><Loader2 size={13} className="mr-1.5 animate-spin shrink-0" /> 產出中...</>
                    ) : (
                      <><FileText size={13} className="mr-1.5 shrink-0" /> {includePngWithDm ? '匯出 DM (PNG)' : '匯出 DM (PPT)'}</>
                    )}
                  </button>
                </div>
                <label className="flex items-center justify-end lg:ml-1 text-[11px] text-gray-500 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={includePngWithDm}
                    onChange={(e) => setIncludePngWithDm(e.target.checked)}
                    className="mr-1 rounded border-gray-300"
                  />
                  僅匯出圖片 (PNG)
                </label>
              </div>
          </div>
        )}
        
        {renderContent()}

        {/* 手機版（或手機預覽）浮動儲存按鈕 */}
        {isAdmin && (
          <div className={`${d('lg:hidden')} fixed bottom-[calc(62px+max(1.25rem,env(safe-area-inset-bottom)))] left-0 right-0 max-w-md mx-auto px-3 z-40 pointer-events-none animate-in fade-in duration-200`}>
            <button 
              disabled={savingToCloud}
              onClick={handleSaveToCloud}
              className="w-full bg-[#2563EB] hover:bg-[#1D4ED8] disabled:opacity-70 text-white font-bold py-2.5 px-4 rounded-xl shadow-xl flex items-center justify-center font-mono text-xs pointer-events-auto border border-white/25 active:scale-95 transition-all"
            >
              {savingToCloud ? (
                <><Loader2 size={15} className="mr-1.5 animate-spin" /> 儲存中...</>
              ) : (
                <><Save size={15} className="mr-1.5" /> {isDirty ? '儲存未同步變更至雲端' : '儲存並同步至雲端'}</>
              )}
            </button>
          </div>
        )}

        {/* 手機版（或手機預覽）底部導覽列 */}
        <div className={`${d('lg:hidden')} tour-mobile-nav fixed bottom-0 left-0 right-0 bg-white border-t border-[#CBD5E1] flex justify-around p-1.5 max-w-md mx-auto z-50 shadow-[0_-5px_15px_rgba(0,0,0,0.05)]`}>
          {navItems.map((tab) => (
            <button key={tab.id} onClick={() => setActiveTab(tab.id)} className={`flex flex-col items-center p-1.5 w-20 transition-colors font-mono ${activeTab === tab.id ? 'text-[#2563EB]' : 'text-gray-400 hover:text-gray-600'}`}>
              <tab.icon size={20} className="mb-0.5" />
              <span className="text-[10px] font-bold">{tab.shortLabel}</span>
            </button>
          ))}
        </div>
      </div>

      {/* 機構風格 Toast 通知 */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className={`tour-toast ${toast.kind === 'error' ? 'is-error' : toast.kind === 'success' ? 'is-success' : ''} no-print`}
        >
          {toast.kind === 'error' ? (
            <AlertTriangle size={14} className="shrink-0" />
          ) : toast.kind === 'success' ? (
            <CheckCircle2 size={14} className="shrink-0" />
          ) : (
            <Info size={14} className="shrink-0" />
          )}
          <span>{toast.message}</span>
        </div>
      )}

      {/* 單一項目彈跳視窗 Modal（電腦版放寬為 max-w-3xl 方便閱讀檔案與圖片） */}
      {modalContent && (
        <div 
          className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-3 lg:p-6 animate-in fade-in duration-200 overscroll-contain no-print"
          onClick={(e) => {
            if (e.target === e.currentTarget) setModalContent(null);
          }}
          onTouchMove={(e) => {
            if (e.target === e.currentTarget) e.preventDefault();
          }}
        >
          <div 
            className={`tour-modal-surface bg-white rounded-2xl max-w-md ${d('lg:max-w-3xl')} w-full p-4 lg:p-5 shadow-2xl border border-gray-100 space-y-3 font-mono relative flex flex-col max-h-[88vh] overscroll-contain`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-start border-b pb-2 shrink-0">
              <div className="pr-6 min-w-0">
                <div className="text-xs font-bold text-[#2563EB] mb-0.5 flex items-center gap-1"><MapPin size={12} className="shrink-0" />{modalContent.eventTitle}</div>
                <div className="text-sm lg:text-base font-black text-[#0F172A] truncate">{modalContent.title}</div>
              </div>
              <button 
                onClick={() => setModalContent(null)}
                aria-label="關閉預覽視窗"
                className="text-gray-400 hover:text-gray-600 p-1.5 bg-gray-100 rounded-full shrink-0"
              >
                <X size={16} />
              </button>
            </div>
            
            <div className="flex-1 overflow-y-auto overscroll-contain touch-pan-y">
              {modalContent.webUrl ? (
                isSafeHttpUrl(modalContent.webUrl) ? (
                  <div className="h-[62vh] lg:h-[70vh] flex flex-col space-y-2">
                    <iframe 
                      src={modalContent.webUrl} 
                      title="報告預覽"
                      sandbox="allow-scripts allow-same-origin allow-popups allow-forms"
                      referrerPolicy="no-referrer"
                      className="w-full flex-1 border border-gray-200 rounded-lg shadow-inner bg-white"
                    />
                    <div className="flex justify-between items-center text-[10px] lg:text-xs text-gray-500 pt-1 shrink-0">
                      <span>若內容無法內嵌載入，可點右側開啟：</span>
                      <a 
                        href={modalContent.webUrl} 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="text-blue-600 underline font-bold flex items-center"
                      >
                        於新視窗開啟 <ExternalLink size={11} className="ml-0.5" />
                      </a>
                    </div>
                  </div>
                ) : (
                  <div className="text-xs text-red-600 bg-red-50 border border-red-200 rounded-xl p-4">
                    無效或不安全的連結協定（僅支援 http:// 或 https://）。
                  </div>
                )
              ) : modalContent.imageUrl ? (
                isSafeImgUrl(modalContent.imageUrl) ? (
                  <div className="text-center space-y-2 py-2">
                    <img src={modalContent.imageUrl} alt="路線引導圖" className="w-full rounded-lg shadow-md mx-auto object-contain bg-white" />
                    <div className="text-[10px] text-gray-400">可於視窗中自由縮放查看清晰路線細節</div>
                  </div>
                ) : (
                  <div className="text-xs text-red-600 bg-red-50 border border-red-200 rounded-xl p-4">
                    無效或不安全的圖片格式（僅支援 http://、https:// 或 PNG/JPG/WebP/GIF base64）。
                  </div>
                )
              ) : (
                <div className="text-xs lg:text-sm text-gray-700 whitespace-pre-line leading-relaxed bg-gray-50 p-4 rounded-xl border border-gray-200">
                  {modalContent.text}
                </div>
              )}
            </div>

            <button 
              onClick={() => setModalContent(null)}
              className="w-full bg-[#1E293B] hover:bg-[#0F172A] text-white font-bold py-2.5 rounded-xl text-xs transition-colors shrink-0"
            >
              關閉預覽視窗
            </button>
          </div>
        </div>
      )}

      {/* 匯入研究資料庫相關報告 Modal（僅管理員可用） */}
      {reportModal && (
        <div
          className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-3 lg:p-6 overscroll-contain no-print"
          onClick={(e) => { if (e.target === e.currentTarget) setReportModal(null); }}
        >
          <div
            className={`tour-modal-surface bg-white rounded-2xl max-w-lg ${d('lg:max-w-2xl')} w-full p-4 lg:p-5 shadow-2xl border border-gray-200 space-y-3 font-mono relative flex flex-col max-h-[88vh]`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-start border-b border-gray-200 pb-2.5 shrink-0">
              <div className="min-w-0 pr-4">
                <div className="text-[11px] font-bold text-indigo-600 flex items-center gap-1">
                  <BookOpen size={13} /> 從研究資料庫匯入相關報告
                </div>
                <div className="text-sm font-black text-[#0F172A] truncate mt-0.5">{reportModal.title}</div>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => setShowTokenSettings((v) => !v)}
                  title="設定研究助理連線密碼"
                  className="text-gray-500 hover:text-gray-800 p-1.5 bg-gray-100 rounded-full"
                >
                  <Settings size={14} />
                </button>
                <button
                  type="button"
                  onClick={() => setReportModal(null)}
                  className="text-gray-400 hover:text-gray-600 p-1.5 bg-gray-100 rounded-full"
                >
                  <X size={16} />
                </button>
              </div>
            </div>

            {showTokenSettings && (
              <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 space-y-2 text-[11px] shrink-0">
                <div className="font-bold text-amber-800 flex items-center gap-1.5"><KeyRound size={12} className="shrink-0" /> 研究助理連線設定（建議從控制面板點「行程助理」免密碼進入）</div>
                <div className="text-[10px] text-amber-800/85 leading-relaxed">
                  自動授權憑證僅保存在本機瀏覽器，絕不寫入公開行程檔；若手動開啟本頁，亦可在此貼上備用存取密碼。
                </div>
                <input
                  type="password"
                  value={researchToken}
                  onChange={(e) => setResearchToken(e.target.value)}
                  placeholder="輸入研究助理控制面板密碼（PANEL_ACCESS_TOKEN / SALES_PANEL_TOKEN）"
                  className="w-full px-2.5 py-1.5 border border-amber-300 rounded-lg bg-white text-[#0F172A] focus:outline-none focus:border-indigo-500"
                />
                <input
                  type="text"
                  value={researchApiBase}
                  onChange={(e) => setResearchApiBase(e.target.value)}
                  placeholder="https://webex-ai-backend-us.onrender.com"
                  className="w-full px-2.5 py-1.5 border border-gray-300 rounded-lg bg-white text-gray-600 text-[10px] focus:outline-none focus:border-indigo-500"
                />
              </div>
            )}

            <form
              onSubmit={(e) => { e.preventDefault(); runReportSearch(reportQuery); }}
              className="flex gap-2 shrink-0"
            >
              <input
                type="text"
                value={reportQuery}
                onChange={(e) => setReportQuery(e.target.value)}
                placeholder="輸入公司名稱、代碼或關鍵字（如 CAPCOM、2330、NVDA）"
                className="flex-1 min-w-0 text-xs border border-gray-300 rounded-lg px-3 py-2 bg-[#F8FAFC] text-[#0F172A] focus:bg-white focus:border-indigo-500 focus:outline-none"
              />
              <button
                type="submit"
                disabled={reportLoading}
                className="inline-flex items-center gap-1 text-xs font-bold bg-indigo-600 hover:bg-indigo-700 text-white px-3.5 py-2 rounded-lg shrink-0 disabled:opacity-60"
              >
                {reportLoading ? <Loader2 size={13} className="animate-spin" /> : <Search size={13} />} 搜尋
              </button>
            </form>

            {reportError && (
              <div className="text-[11px] font-bold text-red-600 bg-red-50 border border-red-200 rounded-lg px-3 py-2 shrink-0">
                {reportError}
              </div>
            )}

            <div className="flex-1 overflow-y-auto space-y-2 pr-1">
              {reportLoading ? (
                <div className="text-center py-10 text-xs text-gray-400">
                  <Loader2 size={18} className="animate-spin inline mr-1.5" /> 搜尋研究資料庫中...
                </div>
              ) : reportResults.length === 0 ? (
                <div className="text-center py-10 text-xs text-gray-400 border border-dashed border-gray-200 rounded-xl">
                  {reportError ? '請修正上述提示後重新搜尋。' : '尚無符合報告，可縮短關鍵字或改用股票代號再試（留空搜尋可瀏覽最新報告）。'}
                </div>
              ) : reportResults.map((rep) => {
                const checked = reportSelectedIds.includes(rep.id);
                const typeLbl = rep.type === 'report' ? '研究報告' : (rep.type === 'ir' ? 'IR Call' : 'Call Memo');
                return (
                  <label
                    key={rep.id}
                    className={`block p-3 rounded-xl border cursor-pointer transition-colors ${checked ? 'border-indigo-500 bg-indigo-50/70' : 'border-gray-200 bg-white hover:bg-gray-50'}`}
                  >
                    <div className="flex items-start gap-2.5">
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleSelectReport(rep.id)}
                        className="mt-1 w-4 h-4 rounded text-indigo-600 focus:ring-indigo-500 shrink-0"
                      />
                      <div className="min-w-0 flex-1 space-y-1">
                        <div className="flex flex-wrap items-center gap-1.5 text-[10px]">
                          <span className="px-1.5 py-0.5 rounded bg-slate-800 text-white font-bold">{typeLbl}</span>
                          {rep.date && <span className="text-gray-500 font-bold">{rep.date}</span>}
                          {rep.org && <span className="px-1.5 py-0.5 rounded bg-amber-100 text-amber-800 font-bold">{rep.org}</span>}
                          {rep.sub_industry && <span className="text-gray-500">{rep.sub_industry}</span>}
                        </div>
                        <div className="text-xs font-bold text-[#0F172A] leading-snug">{rep.title}</div>
                        {rep.summary && <div className="text-[11px] text-gray-600 line-clamp-2 leading-relaxed">{rep.summary}</div>}
                        {rep.url && isSafeHttpUrl(rep.url) && (
                          <a
                            href={rep.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="inline-flex items-center gap-0.5 text-[10px] text-indigo-600 hover:underline font-bold"
                          >
                            預覽原檔 <ExternalLink size={10} />
                          </a>
                        )}
                      </div>
                    </div>
                  </label>
                );
              })}
            </div>

            <div className="border-t border-gray-200 pt-2.5 space-y-2 shrink-0">
              <label className="flex items-center gap-1.5 text-[11px] font-bold text-gray-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={reportAppendSummary}
                  onChange={(e) => setReportAppendSummary(e.target.checked)}
                  className="w-3.5 h-3.5 rounded text-indigo-600"
                />
                額外將簡短摘要也寫入「研究重點」文字欄（選填，預設以可展開報告話題卡呈現）
              </label>
              <div className="text-[10px] text-gray-400 flex items-center gap-1">
                <Lock size={10} className="shrink-0" /> 匯入的報告僅附於本行程表，絕不會自動發布至研究助理「近期行程」。
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setReportModal(null)}
                  className="flex-1 py-2 rounded-xl border border-gray-300 text-xs font-bold text-gray-600 hover:bg-gray-100"
                >
                  取消
                </button>
                <button
                  type="button"
                  disabled={!reportSelectedIds.length}
                  onClick={applyImportedReports}
                  className="flex-1 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold disabled:opacity-40"
                >
                  匯入已勾選（{reportSelectedIds.length} 篇）
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 選擇性發布單一參訪站至「近期行程」確認視窗 */}
      {calSyncPrompt && (
        <div
          className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4 overscroll-contain no-print"
          onClick={(e) => { if (e.target === e.currentTarget) setCalSyncPrompt(null); }}
        >
          <div
            className="tour-modal-surface bg-white rounded-2xl max-w-sm w-full p-5 shadow-2xl border border-gray-200 space-y-3 font-mono"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center border-b border-gray-200 pb-2">
              <div className="text-sm font-black text-[#0F172A] flex items-center gap-1.5">
                <Globe size={15} className="text-emerald-600" /> 放上研究助理「近期行程」？
              </div>
              <button type="button" onClick={() => setCalSyncPrompt(null)} className="text-gray-400 hover:text-gray-600 p-1 bg-gray-100 rounded-full">
                <X size={15} />
              </button>
            </div>
            <div className="text-xs text-gray-600 leading-relaxed">
              只有您確認的這一站會同步至「近期行程」；同團其他站點維持<strong>私下行程</strong>。日後可隨時一鍵撤回。
            </div>
            <div className="bg-gray-50 border border-gray-200 rounded-lg p-2.5 text-xs space-y-1">
              <div className="font-bold text-[#0F172A]">{calSyncPrompt.ev?.title}</div>
              <div className="text-[11px] text-gray-500">
                {calSyncPrompt.ev?.time || '09:00'}{calSyncPrompt.ev?.endTime ? ` – ${calSyncPrompt.ev.endTime}` : ''}
              </div>
            </div>
            <div>
              <label className="text-[10px] font-bold text-gray-500 block mb-1">確認西元日期（YYYY-MM-DD）</label>
              <input
                type="date"
                value={calSyncPrompt.dateIso}
                onChange={(e) => setCalSyncPrompt((p) => ({ ...p, dateIso: e.target.value }))}
                className="w-full text-xs border border-gray-300 rounded-lg px-3 py-2 bg-white text-[#0F172A] focus:outline-none focus:border-emerald-500"
              />
            </div>
            <div className="flex gap-2 pt-1">
              <button
                type="button"
                onClick={() => setCalSyncPrompt(null)}
                className="flex-1 py-2 rounded-xl border border-gray-300 text-xs font-bold text-gray-600 hover:bg-gray-100"
              >
                維持私下
              </button>
              <button
                type="button"
                disabled={!!calSyncBusyKey}
                onClick={confirmSyncStopToCalendar}
                className="flex-1 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold disabled:opacity-50"
              >
                {calSyncBusyKey ? '同步中...' : '確認發布此站'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 自訂密碼輸入 Modal */}
      {showPasswordModal && (
        <div
          className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4 no-print"
          onClick={(e) => {
            if (e.target === e.currentTarget) setShowPasswordModal(false);
          }}
        >
          <form
            onSubmit={handleConfirmAdminPassword}
            className="tour-modal-surface bg-white rounded-2xl max-w-xs w-full p-5 shadow-2xl border border-gray-200 space-y-3 font-mono"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center border-b pb-2">
              <span className="text-sm font-black text-[#0F172A] flex items-center gap-1.5"><KeyRound size={15} className="text-[#2563EB]" /> 行程管理解鎖</span>
              <button
                type="button"
                aria-label="關閉視窗"
                onClick={() => setShowPasswordModal(false)}
                className="text-gray-400 hover:text-gray-600 p-1 rounded-full"
              >
                <X size={16} />
              </button>
            </div>
            <p className="text-[11px] text-gray-500 leading-relaxed">已登入法服控制台？點選「行程助理」即可免密碼自動解鎖管理模式：</p>
            <a
              href={`${(isSafeApiBase(researchApiBase) ? String(researchApiBase).replace(/\/+$/, '') : 'https://webex-ai-backend-us.onrender.com')}/panel`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-bold py-2.5 rounded-lg text-xs flex items-center justify-center gap-1.5 shadow-sm transition-colors"
            >
              <ExternalLink size={13} /> 前往法服控制台免密碼登入
            </a>
            <div className="flex items-center gap-2 pt-1">
              <div className="flex-1 h-px bg-gray-200" />
              <span className="text-[10px] text-gray-400">或輸入備用管理密碼</span>
              <div className="flex-1 h-px bg-gray-200" />
            </div>
            <input
              type="password"
              value={passwordInput}
              onChange={(e) => setPasswordInput(e.target.value)}
              placeholder="輸入備用密碼"
              className="w-full text-xs border border-gray-300 rounded-lg px-3 py-2 text-[#0F172A] focus:outline-none focus:border-[#2563EB]"
            />
            <div className="flex gap-2 pt-1">
              <button
                type="button"
                onClick={() => setShowPasswordModal(false)}
                className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold py-2 rounded-lg text-xs"
              >
                取消
              </button>
              <button
                type="submit"
                className="flex-1 bg-[#1E293B] hover:bg-[#0F172A] text-white font-bold py-2 rounded-lg text-xs"
              >
                密碼解鎖
              </button>
            </div>
          </form>
        </div>
      )}

      {/* 行程總表預覽與列印 Modal */}
      {showMatrixModal && (() => {
        const formatEventNote = (ev) => {
          const note = String(ev?.note || '').trim();
          const sub = String(ev?.subtitle || '').trim();
          return note && !sub.includes(note) ? note : '';
        };
        const meetPoints = sortedDayKeys.map((dNum) => {
          const firstNote = String(displayData?.itinerary?.[dNum]?.events?.[0]?.note || '').trim();
          return /集合|報到|大廳|機場/.test(firstNote) ? firstNote : '';
        });
        const hasMeetRow = meetPoints.some(Boolean);
        return (
        <div 
          className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-2 md:p-6 animate-in fade-in duration-200 overscroll-contain print:p-0 print:bg-white"
          onClick={(e) => {
            if (e.target === e.currentTarget) setShowMatrixModal(false);
          }}
        >
          <div 
            className="bg-white rounded-2xl max-w-6xl w-full max-h-[92vh] h-[92vh] shadow-2xl flex flex-col font-sans overflow-hidden border border-gray-200 print-target-modal"
            onClick={(e) => e.stopPropagation()}
          >
            {/* 精簡單排頂部列（不換行、不擠壓） */}
            <div className="px-3 py-2.5 bg-gray-50 border-b border-gray-200 flex items-center justify-between gap-2 shrink-0 no-print">
              <div className="flex items-center gap-2 min-w-0">
                <Table size={15} className="text-[#003B73] shrink-0" />
                <span className="font-bold text-sm text-[#0F172A] whitespace-nowrap">行程總表</span>
                <span className="hidden sm:inline text-[11px] text-gray-500 truncate">
                  {displayData?.eventTitle}
                </span>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                <div className="inline-flex rounded-lg border border-gray-300 bg-white overflow-hidden text-[11px] font-bold">
                  <button
                    type="button"
                    onClick={() => setMatrixViewMode('list')}
                    className={`px-2.5 py-1 whitespace-nowrap ${matrixViewMode === 'list' ? 'bg-[#003B73] text-white' : 'text-gray-600 hover:bg-gray-100'}`}
                  >
                    列表
                  </button>
                  <button
                    type="button"
                    onClick={() => setMatrixViewMode('table')}
                    className={`px-2.5 py-1 whitespace-nowrap border-l border-gray-300 ${matrixViewMode === 'table' ? 'bg-[#003B73] text-white' : 'text-gray-600 hover:bg-gray-100'}`}
                  >
                    表格
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-2.5 py-1.5 rounded-lg text-[11px] flex items-center shadow-sm transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Printer size={13} className="mr-1 shrink-0" /> 列印 / PDF
                </button>
                <button
                  type="button"
                  aria-label="關閉行程總表"
                  onClick={() => setShowMatrixModal(false)}
                  className="text-gray-500 hover:text-gray-800 p-1.5 rounded-full hover:bg-gray-200 cursor-pointer shrink-0"
                >
                  <X size={17} />
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-auto p-3 md:p-5 bg-white print:p-0 print:overflow-visible">
              {/* 手機友善逐日列表視圖（列印時隱藏，改印橫向完整表格） */}
              <div className={`${matrixViewMode === 'list' ? 'space-y-3' : 'hidden'} print:hidden`}>
                <div className="pb-2 border-b border-gray-200 flex items-baseline justify-between gap-2">
                  <div className="text-base font-black text-[#003B73]">{displayData?.eventTitle}</div>
                  <div className="text-[11px] font-bold text-gray-500 whitespace-nowrap">{displayData?.eventDate}</div>
                </div>
                {sortedDayKeys.map((dayNum) => {
                  const day = displayData?.itinerary?.[dayNum];
                  const events = day?.events || [];
                  return (
                    <div key={dayNum} className="border border-gray-200 rounded-xl overflow-hidden">
                      <div className="bg-[#003B73] text-white px-3 py-2 flex items-center justify-between gap-2">
                        <span className="text-xs font-black">DAY {dayNum} · {day?.date} ({day?.weekday})</span>
                        {day?.title && <span className="text-[11px] opacity-90 truncate">{day.title}</span>}
                      </div>
                      <div className="p-2.5 space-y-2 bg-white">
                        {events.length === 0 ? (
                          <div className="text-xs text-gray-400 text-center py-2">尚無行程</div>
                        ) : events.map((ev, eIdx) => {
                          const extraNote = formatEventNote(ev);
                          return (
                            <div key={eIdx} className={`p-2 rounded-lg border ${getEventBgColor(ev)}`}>
                              <div className="flex items-baseline gap-2">
                                <span className="text-[11px] font-mono font-bold text-[#003B73] whitespace-nowrap shrink-0">
                                  {ev.time}{ev.endTime ? `–${ev.endTime}` : ''}
                                </span>
                                <span className="text-xs font-bold text-[#0F172A] leading-snug">{ev.title}</span>
                              </div>
                              {ev.subtitle && <div className="text-[11px] text-gray-700 mt-0.5 leading-relaxed whitespace-pre-line">{ev.subtitle}</div>}
                              {extraNote && <div className="text-[10px] text-gray-500 mt-0.5">{extraNote}</div>}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* 完整橫向表格（手機可左右滑動不被壓扁；列印預設輸出 A4 橫式全頁） */}
              <div className={`${matrixViewMode === 'table' ? 'block' : 'hidden'} print:block overflow-x-auto print:overflow-visible`}>
                <div className="min-w-[780px] print:min-w-0 w-full border border-gray-300 rounded overflow-hidden bg-white print-table-wrapper print:border-gray-400">
                  <div className="px-3 py-2 bg-white border-b border-gray-300 flex justify-between items-center gap-3 shrink-0">
                    <div className="flex items-baseline gap-3 min-w-0">
                      <h1 className="text-xl font-black tracking-tight text-[#003B73] whitespace-nowrap">{displayData?.eventTitle || '行程總表'}</h1>
                      <span className="text-[10px] font-bold text-gray-500 font-mono whitespace-nowrap">
                        {displayData?.brandName} · {displayData?.eventDate}
                      </span>
                    </div>

                    <div className="flex items-center gap-3 text-[10px] font-bold text-gray-700 shrink-0 whitespace-nowrap">
                      {hasTripEvents && (
                        <div className="flex items-center">
                          <span className="w-2.5 h-2.5 bg-[#E4EEF8] border border-[#CCE0F3] mr-1 rounded-sm"></span> 交通 / 餐飲
                        </div>
                      )}
                      {hasVisitEvents && (
                        <div className="flex items-center">
                          <span className="w-2.5 h-2.5 bg-[#FFF6E5] border border-[#FDE5BE] mr-1 rounded-sm"></span> 拜訪
                        </div>
                      )}
                      {hasGuideEvents && (
                        <div className="flex items-center">
                          <span className="w-2.5 h-2.5 bg-[#EBF7EE] border border-[#CDEBD4] mr-1 rounded-sm"></span> 導覽
                        </div>
                      )}
                    </div>
                  </div>

                  <table className="w-full border-collapse text-left text-[10px] table-fixed">
                    <thead>
                      <tr className="bg-[#003B73] text-white">
                        <th className="p-1.5 w-11 text-center border-r border-blue-900 font-bold">時段</th>
                        {sortedDayKeys.map((dayNum) => {
                          const day = displayData?.itinerary?.[dayNum];
                          return (
                            <th key={dayNum} className="p-1.5 border-r border-blue-900 last:border-r-0 text-center font-bold">
                              <div>DAY {dayNum}</div>
                              <div className="text-[9px] font-normal opacity-90">{day?.date} ({day?.weekday})</div>
                            </th>
                          );
                        })}
                      </tr>
                      {hasMeetRow && (
                        <tr className="bg-[#F8FAFC] border-b border-gray-300 text-gray-700">
                          <th className="p-1 text-center border-r border-gray-300 bg-gray-100 font-bold text-[9px]">集合</th>
                          {meetPoints.map((mp, idx) => (
                            <td key={idx} className="p-1 text-center border-r border-gray-300 last:border-r-0 text-[8.5px] text-gray-600 break-words">
                              {mp || '—'}
                            </td>
                          ))}
                        </tr>
                      )}
                    </thead>
                    <tbody>
                      {[
                        { key: 'morning', label: '上午', rowCls: 'border-b border-gray-300', cellCls: 'bg-[#F8FAFC]' },
                        { key: 'lunch', label: '午餐', rowCls: 'border-b border-gray-300 bg-[#FAFAFA]', cellCls: 'bg-[#F1F5F9]' },
                        { key: 'afternoon', label: '下午', rowCls: '', cellCls: 'bg-[#F8FAFC]' },
                      ].map((slot) => (
                        <tr key={slot.key} className={slot.rowCls}>
                          <td className={`p-1 text-center font-bold ${slot.cellCls} border-r border-gray-300 text-gray-700 align-middle`}>
                            {slot.label}
                          </td>
                          {sortedDayKeys.map((dayNum) => {
                            const day = displayData?.itinerary?.[dayNum];
                            const slotEvents = (day?.events || []).filter((e) => categorizeEventSlot(e) === slot.key);
                            return (
                              <td key={dayNum} className="p-1.5 border-r border-gray-300 last:border-r-0 align-top space-y-1.5">
                                {slotEvents.length > 0 ? slotEvents.map((ev, eIdx) => {
                                  const extraNote = formatEventNote(ev);
                                  return (
                                    <div key={eIdx} className={`p-1.5 rounded border ${getEventBgColor(ev)} break-words`}>
                                      <div className="text-[8.5px] font-mono font-bold text-[#003B73]">
                                        {ev.time}{ev.endTime ? `–${ev.endTime}` : ''}
                                      </div>
                                      <div className="font-bold text-[#0F172A] leading-snug">{ev.title}</div>
                                      {ev.subtitle && <div className="text-[8.5px] text-gray-600 mt-0.5 leading-tight whitespace-pre-line">{ev.subtitle}</div>}
                                      {extraNote && <div className="text-[8px] text-gray-500 mt-0.5 leading-tight">{extraNote}</div>}
                                    </div>
                                  );
                                }) : (
                                  <div className="text-gray-300 text-[9px] text-center py-1">—</div>
                                )}
                              </td>
                            );
                          })}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>
        );
      })()}
    </div>
  );
}
