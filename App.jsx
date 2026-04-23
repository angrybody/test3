import React, { useState, useEffect } from "react";
import { initializeApp } from "firebase/app";
import { getAuth, signInAnonymously, onAuthStateChanged } from "firebase/auth";
import {
  getFirestore,
  collection,
  addDoc,
  onSnapshot,
} from "firebase/firestore";
import {
  Target,
  ChevronRight,
  ChevronLeft,
  Activity,
  Monitor,        // ✅ MonitorDot → Monitor 로 교체 (구버전 lucide-react 호환)
  ShieldCheck,
  Loader2,
  Package,
  Download,
  Share2,
  Globe,
  Menu,
  X,
  Users,
  LayoutDashboard,
  Search,
  Database,
  ArrowLeft,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
// ✅ 사용하지 않는 import 제거: Calendar, ClipboardList, FileText, MessageSquare, Bell

/* ─── 1. FIREBASE CONFIG ──────────────────────────────────────── */
const firebaseConfig = {
  apiKey: "AIzaSyBRBLVcRX5ACvm7YnjnLIER979vNNTQKpY",
  authDomain: "osstemhk-management.firebaseapp.com",
  projectId: "osstemhk-management",
  storageBucket: "osstemhk-management.firebasestorage.app",
  messagingSenderId: "1073305438965",
  appId: "1:1073305438965:web:f0b81f593e3b97c0cc13bc",
  measurementId: "G-M7XVLPZ841",
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

/* ─── 2. 번역 데이터 ─────────────────────────────────────────── */
const T = {
  ko: {
    title: "Management Intelligence v2",
    steps: [
      "인프라 및 운영 자산",
      "재무 성과 및 수익 구조",
      "진료 포트폴리오 분석",
      "공급망 및 재고 효율성",
      "환자 유입 및 영향력",
    ],
    security: "Premium Security",
    securityDesc:
      "데이터의 고도화된 보안을 위해 암호화 프로토콜이 적용되었습니다.",
    next: "다음 단계",
    prev: "이전",
    startDeep: "정밀 진단 시작",
    analyzing: "데이터 정밀 분석 및 전송 중...",
    backToEdit: "새로운 데이터 입력",
    chairOcc: "개별 체어 가동률 (%)",
    chairOccDesc:
      "하루 종일 쉼 없이 가동될 경우를 100% 기준으로 합니다. (최대 5체어)",
    chairCount: "보유 체어 수",
    staffHeader: ["직군", "총 인원", "연간 퇴사자"],
    roles: ["상주 원장", "봉직 의사", "진료 간호/위생사", "데스크/일반 스태프"],
    digitalInfra: "디지털 및 특수 설비 인프라",
    digitalTools: [
      "가이드 수술",
      "구강 스캐너",
      "CT 보유",
      "밀링머신",
      "3D 프린터",
      "디지털 기공사",
    ],
    years: ["올해 예상 연매출", "1년 전 연매출", "2년 전 연매출"],
    expensesTitle: "판관비 및 고정 비용 (월평균)",
    expenses: [
      "임대료",
      "총 인건비",
      "재료/기공비",
      "홍보 마케팅비",
      "기타 운영비",
    ],
    clinicalDesc:
      "진료 과목별 실제 체어 점유 시간 비중과 진료 횟수를 입력하세요.",
    clinicalItems: ["임플란트", "교정", "심미/보철", "치주 진료", "일반 진료"],
    clinicalTime: "시간 비중",
    clinicalFreq: "월평균 횟수 (건)",
    supplyExpense: "월평균 주요 재료비 지출 (단위: 만원)",
    inventoryMode: "재고 관리 방식",
    inventoryOptions: ["수기 관리", "엑셀", "전문 ERP/OMS"],
    wasteLevel: "재료/소모품 폐기율 체감",
    brands: "주요 사용 브랜드 및 거래처",
    mktEffort: "환자 유치를 위한 현재의 노력",
    convRate: "평균 상담 동의율 (%)",
    mktObstacle: "상담 및 유치 시 주요 장애 요인",
    insightTitle: "Management Insight Report",
    insightSub: "오스템 5단계 입체 경영 정밀 리포트",
    infra: "인프라 분석",
    infraDesc: "체어 회전율 및 디지털 장비 활용 최적화 시나리오를 생성합니다.",
    supply: "공급망 최적화",
    supplyDesc:
      "재료비 누수 분석 및 재고 관리 시스템 고도화 방안을 제안합니다.",
    brand2: "브랜드 영향력",
    brand2Desc: "환자 획득 비용 절감 및 상담 전환율 극대화 전략을 구축합니다.",
    transmitted:
      '"귀 클리닉의 전략 데이터가 오스템 컨설팅 팀으로 안전하게 전송되었습니다."',
    chair: "체어",
  },
  en: {
    title: "Management Intelligence v2",
    steps: [
      "Infrastructure & Assets",
      "Financial Performance",
      "Clinical Productivity",
      "Supply Chain & Inventory",
      "Patient Acquisition",
    ],
    security: "Premium Security",
    securityDesc:
      "Encryption protocols have been applied for advanced data security.",
    next: "Next Phase",
    prev: "Prev",
    startDeep: "Start Deep Dive",
    analyzing: "Crunching Data...",
    backToEdit: "Edit & Recalculate",
    chairOcc: "Chair Occupancy Rate (%)",
    chairOccDesc:
      "100% means operating at full capacity throughout the day. (Max 5 chairs)",
    chairCount: "Chairs",
    staffHeader: ["Role", "Total", "Leavers"],
    roles: [
      "Resident Dentist",
      "Employed Dentist",
      "Nurse / Hygienist",
      "General / Admin Staff",
    ],
    digitalInfra: "Digital & Technical Infrastructure",
    digitalTools: [
      "Surgical Guide",
      "Intraoral Scanner",
      "CT Scan",
      "Milling Machine",
      "3D Printer",
      "In-house Technician",
    ],
    years: ["Est. Revenue (Current)", "Last Year", "2 Years Ago"],
    expensesTitle: "Monthly Operating Expenses",
    expenses: ["Rent", "Labor Cost", "Materials", "Marketing", "Utilities"],
    clinicalDesc:
      "Enter the time occupancy and frequency for each clinical department.",
    clinicalItems: ["Implant", "Ortho", "Aesthetic", "Periodontal", "General"],
    clinicalTime: "Time Ratio",
    clinicalFreq: "Freq (Monthly)",
    supplyExpense: "Avg. Monthly Material Cost",
    inventoryMode: "Inventory Management",
    inventoryOptions: ["Manual", "Excel", "ERP / OMS"],
    wasteLevel: "Estimated Waste Level",
    brands: "Major Brands & Vendors",
    mktEffort: "Current Marketing Efforts",
    convRate: "Case Acceptance Rate (%)",
    mktObstacle: "Main Obstacles in Conversion",
    insightTitle: "Management Insight Report",
    insightSub: "Osstem 5-Phase Integrated Analytics",
    infra: "Infrastructure",
    infraDesc: "Optimizing chair turnover and digital equipment workflow.",
    supply: "Supply Chain",
    supplyDesc:
      "Analyzing material waste and proposing advanced inventory systems.",
    brand2: "Brand Power",
    brand2Desc: "Lowering CAC and maximizing case acceptance rates.",
    transmitted:
      '"Your strategic data has been securely transmitted to Osstem Consulting Team."',
    chair: "Chair",
  },
  hk: {
    title: "管理智能 v2",
    steps: [
      "基礎設施與資產",
      "財務業績與結構",
      "臨床生產力分析",
      "供應鏈與庫存效率",
      "患者獲取與影響力",
    ],
    security: "頂級安全保障",
    securityDesc: "已採用加密協議以確保高度的數據安全性。",
    next: "下一階段",
    prev: "返回",
    startDeep: "開始深度分析",
    analyzing: "正在進行精確數據分析...",
    backToEdit: "修改數據並重新診斷",
    chairOcc: "個別牙科椅利用率 (%)",
    chairOccDesc: "全天不間斷運作定為 100% 基準。（最多 5 張椅）",
    chairCount: "牙科椅數量",
    staffHeader: ["職位", "總人數", "年度離職數"],
    roles: ["駐院院長", "聘用牙醫", "護士 / 衛生員", "行政 / 一般職員"],
    digitalInfra: "數位化及特殊設備基礎設施",
    digitalTools: [
      "導航手術",
      "口內掃描儀",
      "CT 掃描",
      "研磨機",
      "3D 打印機",
      "駐院數位技師",
    ],
    years: ["今年預計營業額", "去年度", "前年度"],
    expensesTitle: "運營開支及固定成本（月均）",
    expenses: ["租金", "總人力成本", "材料 / 技工費", "市場推廣費", "雜項開支"],
    clinicalDesc: "請輸入各診療科目的實際牙科椅佔用時間比例及門診次數。",
    clinicalItems: ["植牙", "矯齒", "美容 / 修復", "牙周治療", "一般診治"],
    clinicalTime: "時間佔比",
    clinicalFreq: "月均次數（宗）",
    supplyExpense: "月均主要材料支出",
    inventoryMode: "庫存管理方式",
    inventoryOptions: ["手動記錄", "Excel", "專業 ERP / OMS"],
    wasteLevel: "材料及耗材損耗感官比例",
    brands: "主要使用品牌及供應商",
    mktEffort: "目前的患者獲取努力",
    convRate: "平均諮詢同意率 (%)",
    mktObstacle: "諮詢及獲取患者的主要障礙",
    insightTitle: "管理洞察報告",
    insightSub: "Osstem 五維度立體管理精確報告",
    infra: "基礎設施分析",
    infraDesc: "優化牙科椅週轉率及數位設備工作流程。",
    supply: "供應鏈優化",
    supplyDesc: "分析材料損耗並提出先進庫存管理系統方案。",
    brand2: "品牌影響力",
    brand2Desc: "降低患者獲取成本並最大化案例接受率。",
    transmitted: '"貴診所的戰略數據已安全傳輸至 Osstem 諮詢團隊。"',
    chair: "椅",
  },
  cn: {
    title: "管理智能 v2",
    steps: [
      "基础设施与资产",
      "财务业绩与结构",
      "临床生产力分析",
      "供应链与库存效率",
      "患者获取与影响力",
    ],
    security: "顶级安全保障",
    securityDesc: "已采用加密协议以确保高度的数据安全性。",
    next: "下一阶段",
    prev: "返回",
    startDeep: "开始深度分析",
    analyzing: "正在进行精确数据分析...",
    backToEdit: "修改数据并重新诊断",
    chairOcc: "个别牙椅利用率 (%)",
    chairOccDesc: "全天不间断运作定为 100% 基准。（最多 5 张椅）",
    chairCount: "牙椅数量",
    staffHeader: ["职位", "总人数", "年度离职数"],
    roles: ["驻院院长", "聘用牙医", "护士 / 卫生员", "行政 / 一般职员"],
    digitalInfra: "数字化及特殊设备基础设施",
    digitalTools: [
      "导航手术",
      "口内扫描仪",
      "CT 扫描",
      "研磨机",
      "3D 打印机",
      "驻院数字技师",
    ],
    years: ["今年预计营业额", "去年度", "前年度"],
    expensesTitle: "运营开支及固定成本（月均）",
    expenses: ["租金", "总人力成本", "材料 / 技工费", "市场推广费", "杂项开支"],
    clinicalDesc: "请输入各诊疗科目的实际牙椅占用时间比例及门诊次数。",
    clinicalItems: ["植牙", "矫齿", "美容 / 修复", "牙周治疗", "一般诊治"],
    clinicalTime: "时间占比",
    clinicalFreq: "月均次数（宗）",
    supplyExpense: "月均主要材料支出",
    inventoryMode: "库存管理方式",
    inventoryOptions: ["手动记录", "Excel", "专业 ERP / OMS"],
    wasteLevel: "材料及耗材损耗感官比例",
    brands: "主要使用品牌及供应商",
    mktEffort: "目前的患者获取努力",
    convRate: "平均咨询同意率 (%)",
    mktObstacle: "咨询及获取患者的主要障碍",
    insightTitle: "管理洞察报告",
    insightSub: "Osstem 五维度立体管理精确报告",
    infra: "基础设施分析",
    infraDesc: "优化牙椅周转率及数字设备工作流程。",
    supply: "供应链优化",
    supplyDesc: "分析材料损耗并提出先进库存管理系统方案。",
    brand2: "品牌影响力",
    brand2Desc: "降低患者获取成本并最大化案例接受率。",
    transmitted: '"贵诊所的战略数据已安全传输至 Osstem 咨询团队。"',
    chair: "椅",
  },
};

const INIT = {
  chairs: 1,
  chairOcc: [50, 50, 50, 50, 50],
  staff: {
    resident: { total: "", leavers: "" },
    employed: { total: "", leavers: "" },
    nurse: { total: "", leavers: "" },
    general: { total: "", leavers: "" },
  },
  digitalTools: [],
  revY1: "",
  revY2: "",
  revY3: "",
  expenses: { rent: "", labor: "", material: "", marketing: "", utility: "" },
  timeWeight: {
    implant: 30,
    ortho: 20,
    aesthetic: 20,
    periodontal: 10,
    general: 20,
  },
  freqCount: {
    implant: "",
    ortho: "",
    aesthetic: "",
    periodontal: "",
    general: "",
  },
  monthlyMat: "",
  inventorySystem: "",
  wasteLevel: 30,
  majorBrands: "",
  mktEffort: "",
  salesObstacle: "",
  convRate: "",
};

const cx = (...a) => a.filter(Boolean).join(" ");

/* ── 3. 재사용 가능한 UI 컴포넌트들 ───────────────────────── */
function SectionLabel({ phase, children }) {
  return (
    <div className="mb-3">
      {phase && (
        <p className="text-xs font-extrabold uppercase tracking-widest text-red-500 mb-1">
          {phase}
        </p>
      )}
      <p className="text-sm font-bold text-gray-200 leading-snug">{children}</p>
    </div>
  );
}

function Card({ children, className }) {
  return (
    <div
      className={cx(
        "bg-gray-800 border border-gray-700/60 rounded-2xl p-4 sm:p-5",
        className
      )}
    >
      {children}
    </div>
  );
}

function CustomSlider({ value, onChange }) {
  const pct = value + "%";
  return (
    <div className="relative flex items-center h-7 w-full select-none">
      <div className="absolute w-full h-2 bg-gray-700 rounded-full" />
      <div
        className="absolute h-2 bg-red-600 rounded-full"
        style={{ width: pct }}
      />
      <div
        className="absolute w-5 h-5 bg-red-600 rounded-full border-2 border-gray-900 shadow-md pointer-events-none"
        style={{ left: `calc(${pct} - 10px)` }}
      />
      <input
        type="range"
        min={0}
        max={100}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="absolute w-full opacity-0 cursor-pointer h-7"
      />
    </div>
  );
}

function NumBox({ value, onChange, placeholder = "0", big }) {
  return (
    <input
      type="number"
      value={value}
      placeholder={placeholder}
      onChange={(e) => onChange(e.target.value)}
      className={cx(
        "w-full bg-gray-900 border border-gray-600 rounded-xl text-white placeholder-gray-700 outline-none focus:border-red-500 transition-colors text-center font-bold",
        big ? "text-2xl sm:text-3xl p-3 sm:p-4" : "text-base p-2.5 sm:p-3"
      )}
    />
  );
}

function Textarea({ value, onChange, placeholder }) {
  return (
    <textarea
      value={value}
      placeholder={placeholder}
      rows={4}
      onChange={(e) => onChange(e.target.value)}
      className="w-full bg-gray-900 border border-gray-600 rounded-xl text-white placeholder-gray-700 outline-none focus:border-red-500 transition-colors text-sm px-4 py-3 resize-none leading-relaxed"
    />
  );
}

/* ── 4. 폼 단계별 화면들 ──────────────────────────────────── */
function Step1({ c, form, setForm }) {
  const count = Math.min(Math.max(Number(form.chairs) || 1, 1), 5);
  const ROLES = ["resident", "employed", "nurse", "general"];
  return (
    <div className="space-y-5">
      <Card>
        <div className="flex flex-wrap gap-4 justify-between items-start mb-4">
          <div className="flex-1 min-w-[160px]">
            <SectionLabel phase="Phase 01">{c.chairOcc}</SectionLabel>
            <p className="text-xs text-gray-500 leading-relaxed mt-1">
              {c.chairOccDesc}
            </p>
          </div>
          <div className="flex items-center gap-2 bg-gray-900 border border-gray-600 rounded-xl px-4 py-2.5">
            <span className="text-xs font-bold text-gray-400 whitespace-nowrap">
              {c.chairCount}
            </span>
            <input
              type="number"
              min="1"
              max="5"
              value={form.chairs}
              onChange={(e) =>
                setForm((p) => ({ ...p, chairs: Number(e.target.value) }))
              }
              className="w-12 bg-transparent text-red-500 text-xl font-black text-center outline-none"
            />
          </div>
        </div>
        <div className="space-y-4 pt-4 border-t border-gray-700">
          {Array.from({ length: count }).map((_, i) => (
            <div key={i}>
              <div className="flex justify-between text-sm font-bold mb-2">
                <span className="text-gray-400">
                  #{i + 1} {c.chair}
                </span>
                <span className="text-red-500 font-extrabold">
                  {form.chairOcc[i]}%
                </span>
              </div>
              <CustomSlider
                value={form.chairOcc[i]}
                onChange={(v) => {
                  const next = [...form.chairOcc];
                  next[i] = v;
                  setForm((p) => ({ ...p, chairOcc: next }));
                }}
              />
            </div>
          ))}
        </div>
      </Card>
      <div>
        <SectionLabel phase="Staff">인력 현황 / Headcount</SectionLabel>
        <Card className="p-0 overflow-x-auto">
          <table className="w-full text-sm min-w-[320px]">
            <thead>
              <tr className="border-b border-gray-700">
                {c.staffHeader.map((h, i) => (
                  <th
                    key={i}
                    className={cx(
                      "py-3 px-3 text-xs font-extrabold uppercase tracking-widest text-gray-500",
                      i > 0 && "text-center"
                    )}
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {ROLES.map((role, i) => (
                <tr
                  key={role}
                  className="border-b border-gray-700/50 last:border-0"
                >
                  <td className="py-3 px-3 text-gray-300 font-semibold text-xs sm:text-sm leading-snug">
                    {c.roles[i]}
                  </td>
                  {["total", "leavers"].map((field) => (
                    <td
                      key={field}
                      className="py-2 px-2 text-center w-24 sm:w-28"
                    >
                      <NumBox
                        value={form.staff[role][field]}
                        onChange={(v) =>
                          setForm((p) => ({
                            ...p,
                            staff: {
                              ...p.staff,
                              [role]: { ...p.staff[role], [field]: v },
                            },
                          }))
                        }
                      />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      </div>
      <div>
        <SectionLabel phase="Digital">{c.digitalInfra}</SectionLabel>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
          {c.digitalTools.map((opt) => {
            const on = form.digitalTools.includes(opt);
            return (
              <button
                key={opt}
                onClick={() =>
                  setForm((p) => ({
                    ...p,
                    digitalTools: on
                      ? p.digitalTools.filter((x) => x !== opt)
                      : [...p.digitalTools, opt],
                  }))
                }
                className={cx(
                  "flex items-center justify-between gap-1.5 px-3 py-3 rounded-xl border-2 text-xs sm:text-sm font-bold transition-all text-left",
                  on
                    ? "bg-red-600 border-red-600 text-white"
                    : "bg-gray-900 border-gray-700 text-gray-400 hover:border-gray-500 hover:text-gray-200"
                )}
              >
                <span className="leading-snug">{opt}</span>
                {on && <CheckCircle2 className="w-4 h-4 shrink-0" />}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function Step2({ c, form, setForm }) {
  const KEYS = ["revY3", "revY2", "revY1"];
  const EX = ["rent", "labor", "material", "marketing", "utility"];
  return (
    <div className="space-y-5">
      <div>
        <SectionLabel phase="Revenue">
          {c.expensesTitle.replace("판관비 및 고정 비용", "3개년 매출") ||
            "3-Year Revenue"}
        </SectionLabel>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {KEYS.map((k, i) => (
            <div key={k}>
              <p className="text-xs text-gray-500 font-semibold mb-2 leading-snug">
                {c.years[i]}
              </p>
              <NumBox
                big
                value={form[k]}
                onChange={(v) => setForm((p) => ({ ...p, [k]: v }))}
                placeholder="단위: 만원"
              />
            </div>
          ))}
        </div>
      </div>
      <div>
        <SectionLabel phase="Expenses">{c.expensesTitle}</SectionLabel>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {EX.map((ex, i) => (
            <div key={ex}>
              <p className="text-xs text-gray-500 font-semibold mb-2">
                {c.expenses[i]}
              </p>
              <NumBox
                value={form.expenses[ex]}
                onChange={(v) =>
                  setForm((p) => ({
                    ...p,
                    expenses: { ...p.expenses, [ex]: v },
                  }))
                }
                placeholder="단위: 만원"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Step3({ c, form, setForm }) {
  const ITEMS = ["implant", "ortho", "aesthetic", "periodontal", "general"];
  return (
    <div className="space-y-4">
      <div className="flex gap-3 bg-red-950/40 border border-red-900/40 rounded-xl p-3.5">
        <AlertCircle className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
        <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
          {c.clinicalDesc}
        </p>
      </div>
      {ITEMS.map((item, i) => (
        <Card key={item}>
          <div className="flex items-center justify-between mb-3">
            <p className="text-base font-extrabold text-white uppercase tracking-wide">
              {c.clinicalItems[i]}
            </p>
            <div className="text-right">
              <p className="text-xs text-gray-500 font-semibold">
                {c.clinicalTime}
              </p>
              <p className="text-2xl font-extrabold text-red-500 leading-none">
                {form.timeWeight[item]}%
              </p>
            </div>
          </div>
          <CustomSlider
            value={form.timeWeight[item]}
            onChange={(v) =>
              setForm((p) => ({
                ...p,
                timeWeight: { ...p.timeWeight, [item]: v },
              }))
            }
          />
          <div className="mt-3 flex items-center gap-3 bg-gray-900 rounded-xl px-4 py-2.5">
            <span className="text-xs font-bold text-gray-500 uppercase tracking-widest whitespace-nowrap shrink-0">
              {c.clinicalFreq}
            </span>
            <NumBox
              value={form.freqCount[item]}
              onChange={(v) =>
                setForm((p) => ({
                  ...p,
                  freqCount: { ...p.freqCount, [item]: v },
                }))
              }
            />
          </div>
        </Card>
      ))}
    </div>
  );
}

function Step4({ c, form, setForm }) {
  return (
    <div className="space-y-5">
      <div>
        <SectionLabel phase="Supply">{c.supplyExpense}</SectionLabel>
        <NumBox
          big
          value={form.monthlyMat}
          onChange={(v) => setForm((p) => ({ ...p, monthlyMat: v }))}
          placeholder="단위: 만원"
        />
      </div>
      <div>
        <SectionLabel phase="Inventory">{c.inventoryMode}</SectionLabel>
        <div className="grid grid-cols-3 gap-2.5">
          {c.inventoryOptions.map((opt) => (
            <button
              key={opt}
              onClick={() => setForm((p) => ({ ...p, inventorySystem: opt }))}
              className={cx(
                "py-3 px-2 rounded-xl border-2 font-bold text-xs sm:text-sm transition-all leading-snug",
                form.inventorySystem === opt
                  ? "bg-red-600 border-red-600 text-white"
                  : "bg-gray-900 border-gray-700 text-gray-400 hover:border-gray-500"
              )}
            >
              {opt}
            </button>
          ))}
        </div>
      </div>
      <Card>
        <div className="flex items-center justify-between mb-3">
          <SectionLabel phase="Waste">{c.wasteLevel}</SectionLabel>
          <span className="text-3xl font-extrabold text-red-500">
            {form.wasteLevel}%
          </span>
        </div>
        <CustomSlider
          value={form.wasteLevel}
          onChange={(v) => setForm((p) => ({ ...p, wasteLevel: v }))}
        />
      </Card>
      <div>
        <SectionLabel phase="Vendors">{c.brands}</SectionLabel>
        <Textarea
          value={form.majorBrands}
          onChange={(v) => setForm((p) => ({ ...p, majorBrands: v }))}
          placeholder="e.g. 오스템, 덴티움, 디오..."
        />
      </div>
    </div>
  );
}

function Step5({ c, form, setForm }) {
  return (
    <div className="space-y-5">
      <div>
        <SectionLabel phase="Marketing">{c.mktEffort}</SectionLabel>
        <Textarea
          value={form.mktEffort}
          onChange={(v) => setForm((p) => ({ ...p, mktEffort: v }))}
        />
      </div>
      <Card>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <SectionLabel phase="Conversion">{c.convRate}</SectionLabel>
          <div className="flex items-center gap-2 bg-gray-900 border border-gray-600 rounded-xl px-4 py-2.5">
            <input
              type="number"
              min="0"
              max="100"
              value={form.convRate}
              onChange={(e) =>
                setForm((p) => ({ ...p, convRate: e.target.value }))
              }
              className="w-20 bg-transparent text-white text-3xl font-black text-center outline-none"
              placeholder="0"
            />
            <span className="text-gray-500 font-black text-xl">%</span>
          </div>
        </div>
      </Card>
      <div>
        <SectionLabel phase="Obstacles">{c.mktObstacle}</SectionLabel>
        <Textarea
          value={form.salesObstacle}
          onChange={(v) => setForm((p) => ({ ...p, salesObstacle: v }))}
        />
      </div>
    </div>
  );
}

/* ── 5. 결과 완료 화면 ────────────────────────────────────────── */
function ResultPage({ c, onBack }) {
  const cards = [
    {
      icon: <Monitor className="w-9 h-9 text-red-500" />,  // ✅ MonitorDot → Monitor
      title: c.infra,
      desc: c.infraDesc,
      accent: "hover:border-red-500/50",
    },
    {
      icon: <Package className="w-9 h-9 text-blue-400" />,
      title: c.supply,
      desc: c.supplyDesc,
      accent: "hover:border-blue-400/50",
    },
    {
      icon: <Target className="w-9 h-9 text-purple-400" />,
      title: c.brand2,
      desc: c.brand2Desc,
      accent: "hover:border-purple-400/50",
    },
  ];
  return (
    <div className="space-y-6 max-w-4xl mx-auto py-10">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h2 className="text-2xl sm:text-4xl font-black text-white leading-tight">
            {c.insightTitle}
          </h2>
          <p className="text-gray-500 text-sm sm:text-base mt-1">
            {c.insightSub}
          </p>
        </div>
        <div className="flex gap-2.5">
          {[Download, Share2].map((Icon, i) => (
            <button
              key={i}
              className="p-3 bg-gray-800 border border-gray-700 rounded-xl text-gray-400 hover:text-white hover:border-gray-500 transition-all"
            >
              <Icon className="w-5 h-5" />
            </button>
          ))}
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {cards.map((card, i) => (
          <div
            key={i}
            className={cx(
              "bg-gray-800 border border-gray-700 rounded-2xl p-5 transition-all",
              card.accent
            )}
          >
            <div className="mb-3">{card.icon}</div>
            <h4 className="text-white font-bold text-base mb-1.5">
              {card.title}
            </h4>
            <p className="text-gray-500 text-sm leading-relaxed">{card.desc}</p>
          </div>
        ))}
      </div>
      <Card className="text-center space-y-4 py-8">
        <div className="w-16 h-16 bg-green-500/20 text-green-500 rounded-full flex items-center justify-center mx-auto mb-2">
          <CheckCircle2 className="w-8 h-8" />
        </div>
        <p className="text-gray-300 text-base font-medium leading-relaxed">
          {c.transmitted}
        </p>
        <button
          onClick={onBack}
          className="bg-white text-gray-900 font-extrabold uppercase tracking-widest px-6 py-3 rounded-xl hover:bg-gray-200 transition-all text-xs sm:text-sm shadow-lg mt-4"
        >
          {c.backToEdit}
        </button>
      </Card>
    </div>
  );
}

/* ─── 6. ADMIN DASHBOARD ────────────────────────────────────────── */
function AdminDashboard({ setView }) {
  const [submissions, setSubmissions] = useState([]);
  const [selectedSub, setSelectedSub] = useState(null);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    // ✅ Firestore 경로 단순화: 5단계 중첩 제거
    const colRef = collection(db, "osstem_evaluations");
    const unsubscribe = onSnapshot(
      colRef,
      (snapshot) => {
        const docs = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        docs.sort((a, b) => (b.timestamp || 0) - (a.timestamp || 0));
        setSubmissions(docs);
        setLoading(false);
      },
      (error) => {
        console.error("Error fetching submissions:", error);
        setLoading(false);
      }
    );
    return () => unsubscribe();
  }, []);

  if (loading) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center bg-gray-50 min-h-screen text-gray-800">
        <Loader2 className="w-10 h-10 animate-spin text-blue-600 mb-4" />
        <p className="font-medium">데이터를 불러오는 중입니다...</p>
      </div>
    );
  }

  const filteredSubmissions = submissions.filter((sub) => {
    const clinicName = sub.clinicName || "미입력";
    const directorName = sub.directorName || "미입력";
    const searchLower = searchQuery.toLowerCase();
    return (
      clinicName.toLowerCase().includes(searchLower) ||
      directorName.toLowerCase().includes(searchLower)
    );
  });

  if (selectedSub) {
    return (
      <div className="flex-1 overflow-y-auto bg-gray-50 min-h-screen text-gray-800 p-8">
        <div className="max-w-4xl mx-auto">
          <button
            onClick={() => setSelectedSub(null)}
            className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-6 bg-white border border-gray-200 px-4 py-2 rounded-lg shadow-sm"
          >
            <ArrowLeft className="w-4 h-4" /> 목록으로 돌아가기
          </button>
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="p-6 border-b border-gray-100 bg-blue-50/50">
              <h2 className="text-2xl font-bold text-gray-900 mb-1">
                {selectedSub.clinicName || "미입력 치과"}
                <span className="text-lg font-medium text-gray-600 ml-2">
                  ({selectedSub.directorName || "미입력"} 원장)
                </span>
              </h2>
              <p className="text-gray-500 text-sm">
                제출일:{" "}
                {new Date(selectedSub.timestamp).toLocaleString("ko-KR")} | ID:{" "}
                {selectedSub.id.slice(-6)}
              </p>
            </div>
            <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-lg font-bold text-blue-800 border-b pb-2 mb-4">
                  인프라 및 인력
                </h3>
                <ul className="space-y-3 text-sm">
                  <li className="flex justify-between">
                    <span className="text-gray-500">체어 수</span>
                    <span className="font-semibold">{selectedSub.chairs}개</span>
                  </li>
                  <li className="flex justify-between">
                    <span className="text-gray-500">체어 가동률</span>
                    <span className="font-semibold">
                      {selectedSub.chairOcc?.join("%, ") || "0"}%
                    </span>
                  </li>
                  <li className="flex justify-between">
                    <span className="text-gray-500">상주 원장 (총/퇴사)</span>
                    <span className="font-semibold">
                      {selectedSub.staff?.resident?.total || 0} /{" "}
                      {selectedSub.staff?.resident?.leavers || 0}
                    </span>
                  </li>
                  <li className="flex justify-between">
                    <span className="text-gray-500">진료 스태프 (총/퇴사)</span>
                    <span className="font-semibold">
                      {selectedSub.staff?.nurse?.total || 0} /{" "}
                      {selectedSub.staff?.nurse?.leavers || 0}
                    </span>
                  </li>
                  <li className="flex flex-col mt-2">
                    <span className="text-gray-500 mb-1">디지털 설비</span>
                    <div className="flex flex-wrap gap-1">
                      {selectedSub.digitalTools?.map((t) => (
                        <span
                          key={t}
                          className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs"
                        >
                          {t}
                        </span>
                      )) || "없음"}
                    </div>
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="text-lg font-bold text-blue-800 border-b pb-2 mb-4">
                  재무 및 운영
                </h3>
                <ul className="space-y-3 text-sm">
                  <li className="flex justify-between">
                    <span className="text-gray-500">올해 예상 매출</span>
                    <span className="font-semibold">
                      {selectedSub.revY1 ? `${selectedSub.revY1} 만원` : "-"}
                    </span>
                  </li>
                  <li className="flex justify-between">
                    <span className="text-gray-500">전년도 매출</span>
                    <span className="font-semibold">
                      {selectedSub.revY2 ? `${selectedSub.revY2} 만원` : "-"}
                    </span>
                  </li>
                  <li className="flex justify-between">
                    <span className="text-gray-500">월 재료비</span>
                    <span className="font-semibold">
                      {selectedSub.monthlyMat ? `${selectedSub.monthlyMat} 만원` : "-"}
                    </span>
                  </li>
                  <li className="flex justify-between">
                    <span className="text-gray-500">재고 관리 방식</span>
                    <span className="font-semibold">
                      {selectedSub.inventorySystem || "-"}
                    </span>
                  </li>
                  <li className="flex justify-between">
                    <span className="text-gray-500">폐기율 체감</span>
                    <span className="font-semibold text-red-600">
                      {selectedSub.wasteLevel}%
                    </span>
                  </li>
                  <li className="flex justify-between">
                    <span className="text-gray-500">상담 동의율</span>
                    <span className="font-semibold text-blue-600">
                      {selectedSub.convRate || 0}%
                    </span>
                  </li>
                </ul>
              </div>
              <div className="col-span-1 md:col-span-2 mt-4 pt-4 border-t">
                <h3 className="text-lg font-bold text-blue-800 mb-4">
                  마케팅 및 기타 사항
                </h3>
                <div className="space-y-4">
                  <div className="bg-gray-50 p-4 rounded-xl border border-gray-100">
                    <p className="text-xs font-bold text-gray-500 mb-1">사용 브랜드</p>
                    <p className="text-sm">{selectedSub.majorBrands || "미입력"}</p>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-xl border border-gray-100">
                    <p className="text-xs font-bold text-gray-500 mb-1">마케팅 노력</p>
                    <p className="text-sm">{selectedSub.mktEffort || "미입력"}</p>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-xl border border-gray-100">
                    <p className="text-xs font-bold text-gray-500 mb-1">상담 장애 요인</p>
                    <p className="text-sm">{selectedSub.salesObstacle || "미입력"}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-gray-50 font-sans text-gray-900 w-full">
      <aside className="w-64 bg-white border-r border-gray-200 flex flex-col p-4 shrink-0">
        <div className="flex items-center gap-2 px-2 mb-8 mt-2">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-xl">
            O
          </div>
          <h1 className="text-lg font-bold tracking-tight text-blue-900">
            Admin Dashboard
          </h1>
        </div>
        <nav className="flex-1 space-y-1">
          <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg bg-blue-50 text-blue-700 font-medium">
            <LayoutDashboard size={20} />
            대시보드 홈
          </button>
          <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-gray-600 hover:bg-gray-100 font-medium">
            <Database size={20} />
            전체 리포트
          </button>
          <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-gray-600 hover:bg-gray-100 font-medium">
            <Users size={20} />
            고객 관리
          </button>
        </nav>
        <div className="mt-auto pt-4 border-t border-gray-100">
          <button
            onClick={() => setView("entry")}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-gray-500 hover:bg-gray-100 transition-colors"
          >
            <ArrowLeft size={20} />
            <span className="font-medium">첫 화면으로</span>
          </button>
        </div>
      </aside>
      <main className="flex-1 flex flex-col overflow-hidden">
        <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-8 shrink-0">
          <div className="flex items-center gap-4">
            <h2 className="text-xl font-bold text-gray-800">
              제출된 경영 진단 리포트
            </h2>
            <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-bold">
              검색 {filteredSubmissions.length}건 (총 {submissions.length}건)
            </span>
          </div>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input
              type="text"
              placeholder="치과명 또는 원장명 검색"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 pr-4 py-2 bg-gray-50 border border-gray-200 focus:bg-white focus:border-blue-500 rounded-lg text-sm outline-none transition-all w-64"
            />
          </div>
        </header>
        <div className="flex-1 overflow-y-auto p-8">
          <div className="max-w-6xl mx-auto">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-gray-50/80 border-b border-gray-200 text-xs font-bold text-gray-500 uppercase tracking-wider">
                    <th className="px-6 py-4">제출일시</th>
                    <th className="px-6 py-4">치과명</th>
                    <th className="px-6 py-4">원장명</th>
                    <th className="px-6 py-4">체어 수</th>
                    <th className="px-6 py-4">예상 매출</th>
                    <th className="px-6 py-4 text-center">상세보기</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {filteredSubmissions.map((sub) => (
                    <tr key={sub.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4 text-sm font-medium text-gray-900">
                        {new Date(sub.timestamp).toLocaleString("ko-KR", {
                          month: "short",
                          day: "numeric",
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </td>
                      <td className="px-6 py-4 text-sm font-bold text-gray-900">
                        {sub.clinicName || "미입력"}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600">
                        {sub.directorName || "미입력"}
                      </td>
                      <td className="px-6 py-4">
                        <span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-semibold bg-gray-100 text-gray-700">
                          {sub.chairs}개
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-900 font-bold">
                        {sub.revY1 ? `${sub.revY1}만원` : "-"}
                      </td>
                      <td className="px-6 py-4 text-center">
                        <button
                          onClick={() => setSelectedSub(sub)}
                          className="px-4 py-1.5 bg-blue-50 text-blue-600 hover:bg-blue-100 rounded-lg text-sm font-bold transition-colors"
                        >
                          조회
                        </button>
                      </td>
                    </tr>
                  ))}
                  {filteredSubmissions.length === 0 && (
                    <tr>
                      <td colSpan="6" className="px-6 py-12 text-center text-gray-400">
                        {searchQuery ? "검색 결과가 없습니다." : "제출된 데이터가 없습니다."}
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

/* ─── 7. MAIN APP ───────────────────────────────────────────────── */
export default function App() {
  const [user, setUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [view, setView] = useState("entry");
  const [clinicInfo, setClinicInfo] = useState({ clinicName: "", directorName: "" });
  const [entryError, setEntryError] = useState("");
  const [lang, setLang] = useState("ko");
  const [step, setStep] = useState(1);
  const [form, setForm] = useState(INIT);
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const [drawer, setDrawer] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [adminPwd, setAdminPwd] = useState("");
  const [pwdError, setPwdError] = useState("");

  const c = T[lang] || T["ko"];

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [step, done]);

  useEffect(() => {
    const initAuth = async () => {
      try {
        await signInAnonymously(auth);
      } catch (err) {
        console.error("Auth error:", err);
      }
    };
    initAuth();
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setAuthLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const submit = async () => {
    if (!user) return;
    setBusy(true);
    try {
      // ✅ Firestore 경로 단순화 (submit도 동일하게)
      const colRef = collection(db, "osstem_evaluations");
      await addDoc(colRef, {
        ...form,
        clinicName: clinicInfo.clinicName,
        directorName: clinicInfo.directorName,
        userId: user.uid,
        timestamp: Date.now(),
      });
      setDone(true);
    } catch (err) {
      console.error("데이터 저장 실패:", err);
    } finally {
      setBusy(false);
    }
  };

  const handleAdminAuth = () => {
    if (adminPwd === "0322") {
      setView("admin");
      setShowAuthModal(false);
      setAdminPwd("");
      setPwdError("");
    } else {
      setPwdError("비밀번호가 일치하지 않습니다.");
    }
  };

  const LANGS = [
    { id: "en", label: "EN" },
    { id: "hk", label: "繁" },
    { id: "cn", label: "简" },
    { id: "ko", label: "한" },
  ];

  const Sidebar = ({ onStepClick }) => (
    <div className="flex flex-col h-full">
      <div className="flex items-center gap-2.5 mb-8">
        <div className="bg-red-600 text-white font-black px-3 py-1.5 rounded-lg text-sm tracking-tight">
          OSSTEM
        </div>
        <span className="text-gray-400 text-xs font-bold leading-tight">
          {c.title}
        </span>
      </div>
      <nav className="flex-1 space-y-1.5">
        {c.steps.map((s, i) => {
          const active = step === i + 1;
          return (
            <button
              key={i}
              onClick={() => {
                setStep(i + 1);
                onStepClick?.();
              }}
              className={cx(
                "w-full flex items-center gap-3 px-3 py-3 rounded-xl transition-all text-left group",
                active
                  ? "bg-red-600 text-white"
                  : "text-gray-500 hover:bg-gray-700/50 hover:text-gray-300"
              )}
            >
              <div
                className={cx(
                  "w-8 h-8 rounded-lg flex items-center justify-center font-black text-sm shrink-0",
                  active
                    ? "bg-white/20 text-white"
                    : "bg-gray-700 group-hover:bg-gray-600"
                )}
              >
                {i + 1}
              </div>
              <div className="min-w-0 flex-1">
                <p className={cx("text-xs font-bold mb-0.5", active ? "text-red-200" : "text-gray-600")}>
                  Phase 0{i + 1}
                </p>
                <p className="text-sm font-bold leading-snug truncate">{s}</p>
              </div>
            </button>
          );
        })}
      </nav>
      <div className="mt-6 p-4 bg-gray-900 border border-gray-700/60 rounded-xl">
        <div className="flex items-center gap-2 mb-1.5">
          <ShieldCheck className="w-4 h-4 text-red-500" />
          <span className="text-xs font-extrabold text-gray-300 uppercase tracking-widest">
            {c.security}
          </span>
        </div>
        <p className="text-xs text-gray-600 leading-relaxed">{c.securityDesc}</p>
      </div>
    </div>
  );

  if (authLoading) {
    return (
      <div className="flex h-screen items-center justify-center bg-gray-950">
        <Loader2 className="w-10 h-10 animate-spin text-red-600" />
      </div>
    );
  }

  if (view === "admin") {
    return <AdminDashboard setView={setView} />;
  }

  if (view === "entry") {
    return (
      <div
        className="min-h-screen bg-gray-950 flex flex-col items-center justify-center p-4 relative"
        style={{ fontFamily: "'Segoe UI', 'Apple SD Gothic Neo', system-ui, sans-serif" }}
      >
        <div className="w-full max-w-md bg-gray-900 border border-gray-800 rounded-3xl p-8 shadow-2xl relative z-10">
          <div className="flex justify-center mb-6">
            <div className="w-14 h-14 bg-red-600 rounded-2xl flex items-center justify-center font-black text-white text-3xl tracking-tighter shadow-lg shadow-red-600/30">
              O
            </div>
          </div>
          <h2 className="text-2xl font-black text-white text-center mb-2">{c.title}</h2>
          <p className="text-gray-400 text-center text-sm mb-8 leading-relaxed">
            성공적인 치과 경영을 위한
            <br />
            오스템 정밀 진단 시스템입니다.
          </p>
          <div className="space-y-5">
            <div>
              <label className="block text-xs font-bold text-gray-500 mb-2 ml-1 uppercase tracking-wider">
                Clinic Name
              </label>
              <input
                type="text"
                value={clinicInfo.clinicName}
                onChange={(e) => {
                  setClinicInfo({ ...clinicInfo, clinicName: e.target.value });
                  setEntryError("");
                }}
                placeholder="치과명을 입력해주세요"
                className="w-full bg-gray-950 border border-gray-700 rounded-xl px-4 py-3.5 text-white outline-none focus:border-red-500 transition-all font-medium placeholder-gray-700"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-500 mb-2 ml-1 uppercase tracking-wider">
                Director Name
              </label>
              <input
                type="text"
                value={clinicInfo.directorName}
                onChange={(e) => {
                  setClinicInfo({ ...clinicInfo, directorName: e.target.value });
                  setEntryError("");
                }}
                placeholder="대표 원장 성함을 입력해주세요"
                className="w-full bg-gray-950 border border-gray-700 rounded-xl px-4 py-3.5 text-white outline-none focus:border-red-500 transition-all font-medium placeholder-gray-700"
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    if (clinicInfo.clinicName.trim() && clinicInfo.directorName.trim())
                      setView("form");
                    else setEntryError("치과명과 원장 성함을 모두 입력해주세요.");
                  }
                }}
              />
            </div>
            {entryError && (
              <div className="bg-red-950/50 border border-red-900/50 rounded-lg p-3 text-center">
                <p className="text-red-500 text-xs font-bold">{entryError}</p>
              </div>
            )}
            <button
              onClick={() => {
                if (clinicInfo.clinicName.trim() && clinicInfo.directorName.trim()) {
                  setView("form");
                } else {
                  setEntryError("치과명과 원장 성함을 모두 입력해주세요.");
                }
              }}
              className="w-full bg-red-600 text-white font-extrabold py-4 rounded-xl hover:bg-red-700 transition-all mt-6 shadow-lg shadow-red-900/30 flex items-center justify-center gap-2"
            >
              진단 시작하기 <ChevronRight className="w-5 h-5" />
            </button>
          </div>
          <div className="mt-8 pt-6 border-t border-gray-800/60 text-center">
            <button
              onClick={() => setShowAuthModal(true)}
              className="text-xs text-gray-500 hover:text-white font-bold transition-colors flex items-center justify-center gap-1.5 mx-auto"
            >
              <Database className="w-3.5 h-3.5" /> 관리자 로그인
            </button>
          </div>
        </div>

        {showAuthModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4">
            <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 w-full max-w-sm shadow-2xl relative z-50">
              <h3 className="text-lg font-bold text-white mb-2">관리자 인증</h3>
              <p className="text-gray-400 text-sm mb-5">
                관리자 페이지에 접근하려면 비밀번호를 입력하세요.
              </p>
              <input
                type="password"
                value={adminPwd}
                onChange={(e) => { setAdminPwd(e.target.value); setPwdError(""); }}
                className="w-full bg-gray-950 border border-gray-700 rounded-xl px-4 py-3 text-white outline-none focus:border-red-500 mb-2 font-mono"
                placeholder="비밀번호"
                onKeyDown={(e) => { if (e.key === "Enter") handleAdminAuth(); }}
              />
              {pwdError && <p className="text-red-500 text-xs mb-2 font-medium">{pwdError}</p>}
              <div className="flex gap-2 mt-5">
                <button
                  onClick={() => { setShowAuthModal(false); setAdminPwd(""); setPwdError(""); }}
                  className="flex-1 py-2.5 rounded-xl bg-gray-800 text-gray-300 font-bold hover:bg-gray-700 transition-colors"
                >
                  취소
                </button>
                <button
                  onClick={handleAdminAuth}
                  className="flex-1 py-2.5 rounded-xl bg-red-600 text-white font-bold hover:bg-red-700 transition-colors"
                >
                  확인
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  // 기본 폼 뷰
  return (
    <div
      className="min-h-screen bg-gray-950 text-gray-100"
      style={{ fontFamily: "'Segoe UI', 'Apple SD Gothic Neo', system-ui, sans-serif" }}
    >
      <style>{`
        * { box-sizing: border-box; }
        ::-webkit-scrollbar { width: 5px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: #374151; border-radius: 99px; }
        ::-webkit-scrollbar-thumb:hover { background: #dc2626; }
        input[type=number]::-webkit-inner-spin-button { opacity: 0.3; }
      `}</style>

      <header className="sticky top-0 z-40 bg-gray-900/95 backdrop-blur border-b border-gray-800 px-4 py-3 flex items-center gap-3">
        <button
          onClick={() => setDrawer(true)}
          className="lg:hidden p-2 rounded-lg hover:bg-gray-700 text-gray-400 hover:text-white transition-all shrink-0"
        >
          <Menu className="w-5 h-5" />
        </button>
        <div className="hidden sm:flex items-center gap-2 flex-1">
          <div className="bg-red-600 text-white font-black px-2.5 py-1 rounded-lg text-xs tracking-tight">
            OSSTEM
          </div>
          <span className="text-gray-200 text-xs font-bold hidden md:flex items-center gap-2 ml-1">
            {clinicInfo.clinicName}
            <span className="text-gray-500 font-medium">({clinicInfo.directorName} 원장)</span>
          </span>
        </div>
        <div className="flex gap-1.5 flex-1 justify-center lg:hidden">
          {[1, 2, 3, 4, 5].map((n) => (
            <button
              key={n}
              onClick={() => setStep(n)}
              className={cx(
                "rounded-full transition-all",
                n === step ? "w-5 h-2 bg-red-600" : "w-2 h-2 bg-gray-700"
              )}
            />
          ))}
        </div>
        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={() => setShowAuthModal(true)}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-gray-800 hover:bg-gray-700 text-gray-300 rounded-lg text-xs font-bold transition-colors border border-gray-700"
          >
            <Database className="w-3.5 h-3.5" />
            관리자
          </button>
          <div className="flex items-center gap-0.5 bg-gray-800 border border-gray-700 rounded-xl p-1 shrink-0">
            <Globe className="w-3.5 h-3.5 text-gray-600 mx-1.5 hidden sm:block" />
            {LANGS.map((l) => (
              <button
                key={l.id}
                onClick={() => setLang(l.id)}
                className={cx(
                  "px-2.5 py-1.5 rounded-lg text-xs font-extrabold transition-all",
                  lang === l.id ? "bg-red-600 text-white" : "text-gray-500 hover:text-white"
                )}
              >
                {l.label}
              </button>
            ))}
          </div>
        </div>
      </header>

      {drawer && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/75" onClick={() => setDrawer(false)} />
          <div className="absolute left-0 top-0 h-full w-72 bg-gray-900 border-r border-gray-800 p-5 overflow-y-auto">
            <button
              onClick={() => setDrawer(false)}
              className="absolute top-4 right-4 p-2 rounded-lg hover:bg-gray-700 text-gray-400"
            >
              <X className="w-5 h-5" />
            </button>
            <Sidebar onStepClick={() => setDrawer(false)} />
          </div>
        </div>
      )}

      {showAuthModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4">
          <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 w-full max-w-sm shadow-2xl">
            <h3 className="text-lg font-bold text-white mb-2">관리자 인증</h3>
            <p className="text-gray-400 text-sm mb-5">
              관리자 페이지에 접근하려면 비밀번호를 입력하세요.
            </p>
            <input
              type="password"
              value={adminPwd}
              onChange={(e) => { setAdminPwd(e.target.value); setPwdError(""); }}
              className="w-full bg-gray-950 border border-gray-700 rounded-xl px-4 py-3 text-white outline-none focus:border-red-500 mb-2 font-mono"
              placeholder="비밀번호"
              onKeyDown={(e) => { if (e.key === "Enter") handleAdminAuth(); }}
            />
            {pwdError && <p className="text-red-500 text-xs mb-2 font-medium">{pwdError}</p>}
            <div className="flex gap-2 mt-5">
              <button
                onClick={() => { setShowAuthModal(false); setAdminPwd(""); setPwdError(""); }}
                className="flex-1 py-2.5 rounded-xl bg-gray-800 text-gray-300 font-bold hover:bg-gray-700 transition-colors"
              >
                취소
              </button>
              <button
                onClick={handleAdminAuth}
                className="flex-1 py-2.5 rounded-xl bg-red-600 text-white font-bold hover:bg-red-700 transition-colors"
              >
                확인
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="flex" style={{ height: "calc(100vh - 57px)" }}>
        <aside className="hidden lg:block w-72 xl:w-80 bg-gray-900 border-r border-gray-800 p-5 overflow-y-auto shrink-0">
          <Sidebar />
        </aside>
        <main className="flex-1 flex flex-col overflow-hidden min-w-0">
          {done ? (
            <div className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
              <ResultPage
                c={c}
                onBack={() => { setForm(INIT); setDone(false); setStep(1); }}
              />
            </div>
          ) : busy ? (
            <div className="flex-1 flex flex-col items-center justify-center gap-6 p-8 text-center">
              <div className="relative">
                <Loader2 className="w-20 h-20 sm:w-28 sm:h-28 text-red-600 animate-spin" />
                <Activity className="w-7 h-7 sm:w-10 sm:h-10 text-white absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
              </div>
              <p className="text-xl sm:text-3xl font-black text-white tracking-wide">{c.analyzing}</p>
              <div className="flex gap-2">
                {[0, 1, 2].map((i) => (
                  <div
                    key={i}
                    className="w-2 h-2 bg-red-600 rounded-full animate-bounce"
                    style={{ animationDelay: `${i * 0.2}s` }}
                  />
                ))}
              </div>
            </div>
          ) : (
            <>
              <div className="shrink-0 px-4 sm:px-6 lg:px-8 pt-5 pb-4 border-b border-gray-800 bg-gray-950/80">
                <div className="flex items-center gap-2.5 mb-1">
                  <div className="w-7 h-7 bg-red-600 rounded-lg flex items-center justify-center font-extrabold text-white text-xs">
                    {step}
                  </div>
                  <span className="text-xs font-extrabold text-red-500 uppercase tracking-widest">
                    Phase 0{step}
                  </span>
                </div>
                <h1 className="text-xl sm:text-2xl lg:text-3xl font-black text-white leading-tight">
                  {c.steps[step - 1]}
                </h1>
              </div>
              <div className="flex-1 overflow-y-auto px-4 sm:px-6 lg:px-8 py-5">
                <div className="max-w-2xl mx-auto lg:max-w-3xl">
                  {step === 1 && <Step1 c={c} form={form} setForm={setForm} />}
                  {step === 2 && <Step2 c={c} form={form} setForm={setForm} />}
                  {step === 3 && <Step3 c={c} form={form} setForm={setForm} />}
                  {step === 4 && <Step4 c={c} form={form} setForm={setForm} />}
                  {step === 5 && <Step5 c={c} form={form} setForm={setForm} />}
                </div>
              </div>
              <div className="shrink-0 px-4 sm:px-6 lg:px-8 py-4 border-t border-gray-800 bg-gray-900/90 backdrop-blur-sm">
                <div className="max-w-2xl mx-auto lg:max-w-3xl flex items-center justify-between gap-4">
                  <button
                    onClick={() => setStep((p) => Math.max(p - 1, 1))}
                    disabled={step === 1}
                    className="flex items-center gap-1.5 text-gray-500 font-bold text-sm hover:text-white transition-all disabled:opacity-0"
                  >
                    <ChevronLeft className="w-5 h-5" />
                    {c.prev}
                  </button>
                  <div className="hidden sm:flex gap-1.5">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <button
                        key={n}
                        onClick={() => setStep(n)}
                        className={cx(
                          "rounded-full transition-all",
                          n === step ? "w-5 h-2 bg-red-600" : "w-2 h-2 bg-gray-700 hover:bg-gray-500"
                        )}
                      />
                    ))}
                  </div>
                  {step < 5 ? (
                    <button
                      onClick={() => setStep((p) => Math.min(p + 1, 5))}
                      className="flex items-center gap-2 bg-white text-gray-900 font-extrabold text-sm px-5 py-2.5 rounded-xl hover:bg-red-600 hover:text-white transition-all shadow-md"
                    >
                      {c.next}
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  ) : (
                    <button
                      onClick={submit}
                      disabled={!user}
                      className="flex items-center gap-2 bg-red-600 text-white font-extrabold text-sm px-5 py-2.5 rounded-xl hover:bg-red-700 transition-all shadow-lg shadow-red-900/40 disabled:opacity-50"
                    >
                      {c.startDeep}
                      <Activity className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            </>
          )}
        </main>
      </div>
    </div>
  );
}
