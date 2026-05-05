import React, { useEffect, useId, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertTriangle,
  ArrowRight,
  BadgeDollarSign,
  BarChart3,
  Bell,
  Box,
  BriefcaseBusiness,
  CalendarDays,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  CircleDollarSign,
  ClipboardList,
  Clock,
  FileText,
  Filter,
  Home,
  Inbox,
  LayoutDashboard,
  LineChart,
  Package,
  Search,
  Settings,
  ShieldAlert,
  Sparkles,
  Users,
  WandSparkles,
} from "lucide-react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  Line,
  LineChart as TrendLineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";

type PageId =
  | "command"
  | "leads"
  | "quotes"
  | "proposals"
  | "jobs"
  | "staff"
  | "inventory"
  | "schedule"
  | "dashboards"
  | "ai"
  | "reports"
  | "analytics"
  | "settings";

type FilterId = "all" | "urgent" | "blocked" | "overdue" | "high-value" | "new-leads";
type Tone = "red" | "amber" | "cyan" | "emerald" | "violet" | "blue";
type JobStatus = "ready" | "at-risk" | "not-ready";
type QuoteStatus = "draft" | "sent" | "viewed" | "approved" | "blocked";
type InventoryStatus = "healthy" | "low" | "risk";

type CombatLevel = 3 | 11 | 16;
type CombatScenario = "short_trade" | "all_in" | "anti_tank";
type CombatIntentId = "burst" | "dps" | "anti_tank" | "sustain" | "hybrid";
type CombatLensId = "formula" | "proc_share" | "sensitivity" | "next_action";
type CombatBuildSortId = "score" | "damage" | "dps" | "crit" | "autos";
type CombatPresetId = "default" | "custom" | "skirmish" | "all_in" | "pressure" | "siege" | "anti_tank";
type CombatBuildSlot = 1 | 2 | 3 | 4 | 5;
type CombatItemFilterId = "crit" | "on-hit" | "anti-tank" | "hybrid" | "sustain" | "execute" | "armor pen";
type CombatCalculationOptions = {
  hpAdjustment?: number;
  armorAdjustment?: number;
  mrAdjustment?: number;
  extraAutos?: number;
  poolSize?: CombatBuildSlot;
  itemPool?: CombatItem[];
  itemTagFilters?: CombatItemFilterId[];
};

type CombatChampion = {
  id: string;
  name: string;
  style: string;
  iconUrl: string;
  iconInitials: string;
  iconClassName: string;
  baseAd: number;
  adGrowth: number;
  baseAs: number;
  asGrowth: number;
  critPreference: number;
  combo: Record<CombatLevel, { autos: number; physicalSpell: number; magicSpell: number; trueSpell: number; cooldown: number; label: string }>;
};

type CombatItem = {
  id: string;
  name: string;
  ad: number;
  attackSpeed: number;
  crit: number;
  armorPen: number;
  lethality: number;
  lifesteal: number;
  onHitPhysical: number;
  onHitMagic: number;
  thirdHitPhysical: number;
  thirdHitMagic: number;
  currentHpPhysicalPercent: number;
  energizedMagic: number;
  survivability: number;
  tags: string[];
};

type CombatTarget = {
  id: string;
  label: string;
  hp: Record<CombatLevel, number>;
  armor: Record<CombatLevel, number>;
  mr: Record<CombatLevel, number>;
};

type CombatResult = {
  champion: CombatChampion;
  items: CombatItem[];
  level: CombatLevel;
  scenario: CombatScenario;
  autos: number;
  attackDamage: number;
  attackSpeed: number;
  critChance: number;
  targetHp: number;
  targetArmor: number;
  targetMr: number;
  physicalDamage: number;
  magicDamage: number;
  trueDamage: number;
  mitigatedDamage: number;
  dps: number;
  score: number;
  procBreakdown: Array<{ label: string; value: number }>;
};

type CombatInsight = {
  label: string;
  title: string;
  copy: string;
};

type CombatTimelineStep = {
  label: string;
  value: number;
  share: number;
};

type CombatAdvice = {
  title: string;
  copy: string;
  tags: string[];
};

type CombatCounterSignal = {
  title: string;
  copy: string;
  pivot: string;
  share: number;
};

type CombatLensInsight = {
  title: string;
  copy: string;
  metricLabel: string;
  metricValue: string;
};

type CombatPreset = {
  id: CombatPresetId;
  label: string;
  level: CombatLevel;
  targetId: string;
  scenario: CombatScenario;
  intentId: CombatIntentId;
  buildSlots: CombatBuildSlot;
  itemTagFilters: CombatItemFilterId[];
  targetLab?: {
    hp?: number;
    armor?: number;
    mr?: number;
    tempo?: number;
  };
};

type IconComponent = React.ComponentType<{ className?: string }>;

type NavItem = {
  id: PageId;
  label: string;
  icon: IconComponent;
  badge?: string;
};

type NavGroup = {
  label: string;
  items: NavItem[];
};

type ActionItem = {
  id: string;
  filterIds: FilterId[];
  severity: string;
  tone: Tone;
  title: string;
  copy: string;
  time: string;
  action: string;
  readiness: number;
  impact: string;
  gaps: string[];
};

type Kpi = {
  label: string;
  value: string;
  note: string;
  icon: IconComponent;
  tone: Tone;
};

type Inquiry = {
  name: string;
  copy: string;
  time: string;
  tags: string[];
  score: number;
};

type Job = {
  id: string;
  time: string;
  title: string;
  detail: string;
  ready: number;
  risk: string;
  tone: Tone;
  status: JobStatus;
  client: string;
  staff: string;
  inventory: string;
  payment: string;
  checklist: string[];
};

type Quote = {
  id: string;
  client: string;
  event: string;
  value: number;
  status: QuoteStatus;
  viewed: number;
  confidence: number;
  due: string;
  package: string;
};

type InventoryItem = {
  id: string;
  name: string;
  category: string;
  stock: number;
  par: number;
  price: number;
  vendor: string;
  eta: string;
  status: InventoryStatus;
};

const nav: NavGroup[] = [
  {
    label: "Work",
    items: [
      { id: "command", label: "Command Center", icon: Home },
      { id: "leads", label: "Leads", icon: Inbox, badge: "3" },
      { id: "quotes", label: "Quotes", icon: FileText },
      { id: "proposals", label: "Proposals", icon: ClipboardList },
    ],
  },
  {
    label: "Operations",
    items: [
      { id: "jobs", label: "Jobs Board", icon: BriefcaseBusiness },
      { id: "staff", label: "Staff", icon: Users },
      { id: "inventory", label: "Inventory", icon: Package },
      { id: "schedule", label: "Schedule", icon: CalendarDays },
    ],
  },
  {
    label: "Intelligence",
    items: [
      { id: "dashboards", label: "Dashboards", icon: LayoutDashboard },
      { id: "ai", label: "AI Insights", icon: Sparkles },
      { id: "reports", label: "Reports", icon: BarChart3 },
    ],
  },
  {
    label: "System",
    items: [
      { id: "analytics", label: "Analytics", icon: LineChart },
      { id: "settings", label: "Settings", icon: Settings },
    ],
  },
];

const filters: Array<{ id: FilterId; label: string; count: string; tone: Tone }> = [
  { id: "all", label: "All", count: "12", tone: "blue" },
  { id: "urgent", label: "Urgent", count: "3", tone: "red" },
  { id: "blocked", label: "Blocked Jobs", count: "2", tone: "violet" },
  { id: "overdue", label: "Overdue Payments", count: "2", tone: "amber" },
  { id: "high-value", label: "High-Value Quotes", count: "4", tone: "blue" },
  { id: "new-leads", label: "New Leads", count: "3", tone: "emerald" },
];

const actionQueue: ActionItem[] = [
  {
    id: "smith-blocked",
    filterIds: ["all", "urgent", "blocked"],
    severity: "Critical",
    tone: "red",
    title: "Job Blocked: Smith Wedding Setup",
    copy: "Missing 2x Senior Technicians. Job cannot proceed.",
    time: "1h ago",
    action: "Assign Staff",
    readiness: 38,
    impact: "$12,450 revenue at risk",
    gaps: ["2x senior technicians", "Inventory staging not checked", "Owner readiness review"],
  },
  {
    id: "tech-gala-viewed",
    filterIds: ["all", "high-value"],
    severity: "Due Soon",
    tone: "amber",
    title: "Proposal Viewed: Tech Gala 2024",
    copy: "Customer viewed $12,450 proposal for the 3rd time.",
    time: "10m ago",
    action: "Review Proposal",
    readiness: 74,
    impact: "$12,450 quote value",
    gaps: ["Clarify AV scope", "Add deposit deadline", "Confirm package fit"],
  },
  {
    id: "retreat-approval",
    filterIds: ["all", "urgent"],
    severity: "Info",
    tone: "cyan",
    title: "Approval Needed: Corporate Retreat",
    copy: "Quote exceeds standard discount limit by 5%. Requires owner override.",
    time: "1h ago",
    action: "Review Quote",
    readiness: 68,
    impact: "$8,900 pending approval",
    gaps: ["Owner override", "Margin check", "Client acceptance note"],
  },
  {
    id: "apex-overdue",
    filterIds: ["all", "overdue"],
    severity: "Due Soon",
    tone: "amber",
    title: "Payment Overdue: Apex Brand Launch",
    copy: "Invoice #INV-0034 is overdue. Follow up with client.",
    time: "1 day overdue",
    action: "Send Reminder",
    readiness: 52,
    impact: "$18,500 outstanding",
    gaps: ["Payment link", "Finance watch", "Client reminder"],
  },
];

const kpis: Kpi[] = [
  { label: "New Leads", value: "12", note: "↑ 20% vs last week", icon: Users, tone: "cyan" },
  { label: "Active Quotes", value: "8", note: "$42k total", icon: FileText, tone: "violet" },
  { label: "Proposals Out", value: "4", note: "2 awaiting response", icon: ArrowRight, tone: "emerald" },
  { label: "Pending Payment", value: "$18.5k", note: "2 overdue", icon: CircleDollarSign, tone: "amber" },
  { label: "Revenue at Risk", value: "$24.9k", note: "3 events", icon: ShieldAlert, tone: "red" },
];

const inquiries: Inquiry[] = [
  { name: "Sarah Jenkins", copy: "Inquiry: Premium package for outdoor event.", time: "2h ago", tags: ["New", "High Intent", "Missing Date"], score: 91 },
  { name: "Oasis Corp", copy: "Follow-up on previous corporate booking.", time: "Yesterday", tags: ["Return Client"], score: 78 },
  { name: "Luxe Events Co.", copy: "Request for custom lighting and AV.", time: "2 days ago", tags: ["Custom", "AV"], score: 72 },
  { name: "Northside University", copy: "Annual conference support inquiry.", time: "3 days ago", tags: ["Education"], score: 64 },
];

const jobs: Job[] = [
  {
    id: "smith-wedding",
    time: "May 16 • 5:30 PM",
    title: "Smith Wedding",
    detail: "120 guests · Standard Service",
    ready: 38,
    risk: "High Risk",
    tone: "red",
    status: "not-ready",
    client: "Olivia Smith",
    staff: "2 senior technicians short",
    inventory: "12 tables staged · 2 lighting kits unchecked",
    payment: "Deposit paid · final due May 14",
    checklist: ["Assign senior techs", "Confirm lighting kits", "Lock setup window", "Send readiness note"],
  },
  {
    id: "corporate-retreat",
    time: "May 16 • 10:00 AM",
    title: "Corporate Retreat",
    detail: "80 guests · Deluxe Package",
    ready: 72,
    risk: "Medium Risk",
    tone: "amber",
    status: "at-risk",
    client: "Northwind Partners",
    staff: "Crew assigned · manager pending",
    inventory: "All core materials available",
    payment: "Approved quote · invoice pending",
    checklist: ["Approve discount", "Confirm manager", "Send prep email", "Review floor plan"],
  },
  {
    id: "apex-launch",
    time: "May 17 • 2:00 PM",
    title: "Apex Brand Launch",
    detail: "50 guests · Premium Package",
    ready: 96,
    risk: "Low Risk",
    tone: "emerald",
    status: "ready",
    client: "Apex Labs",
    staff: "Fully staffed",
    inventory: "Ready for dispatch",
    payment: "Invoice overdue",
    checklist: ["Send payment reminder", "Confirm arrival dock", "Print pack list"],
  },
  {
    id: "tech-gala",
    time: "May 18 • 6:00 PM",
    title: "Tech Gala 2024",
    detail: "260 guests · AV-heavy package",
    ready: 61,
    risk: "Medium Risk",
    tone: "amber",
    status: "at-risk",
    client: "Venture Guild",
    staff: "AV lead pending",
    inventory: "Projectors reserved · cables low",
    payment: "Proposal viewed · not accepted",
    checklist: ["Follow up proposal", "Reserve cable pack", "Assign AV lead", "Confirm sponsor stage"],
  },
];

const quotes: Quote[] = [
  { id: "q-tech", client: "Venture Guild", event: "Tech Gala 2024", value: 12450, status: "viewed", viewed: 3, confidence: 82, due: "Today", package: "Premium AV" },
  { id: "q-retreat", client: "Northwind Partners", event: "Corporate Retreat", value: 8900, status: "blocked", viewed: 1, confidence: 68, due: "4h", package: "Deluxe" },
  { id: "q-sarah", client: "Sarah Jenkins", event: "Outdoor Celebration", value: 6400, status: "draft", viewed: 0, confidence: 74, due: "Tomorrow", package: "Premium" },
  { id: "q-oasis", client: "Oasis Corp", event: "Annual Mixer", value: 15800, status: "sent", viewed: 1, confidence: 77, due: "May 15", package: "Enterprise" },
  { id: "q-miller", client: "Miller Family", event: "Anniversary", value: 4200, status: "approved", viewed: 2, confidence: 95, due: "Won", package: "Standard" },
];

const inventory: InventoryItem[] = [
  { id: "inv-cable", name: "XLR Cable Pack", category: "AV", stock: 6, par: 18, price: 24, vendor: "StageMart", eta: "2 days", status: "risk" },
  { id: "inv-linen", name: "Ivory Table Linen", category: "Dining", stock: 44, par: 60, price: 18, vendor: "EventSupply", eta: "Tomorrow", status: "low" },
  { id: "inv-uplight", name: "Wireless Uplights", category: "Lighting", stock: 26, par: 24, price: 89, vendor: "GlowWorks", eta: "In stock", status: "healthy" },
  { id: "inv-chafing", name: "Chafing Dish Set", category: "Catering", stock: 12, par: 20, price: 55, vendor: "KitchenPro", eta: "3 days", status: "low" },
  { id: "inv-stage", name: "Modular Stage Deck", category: "Build", stock: 8, par: 8, price: 140, vendor: "StageMart", eta: "In stock", status: "healthy" },
];

const revenueTrend = [
  { day: "Mon", revenue: 18, risk: 9, readiness: 62 },
  { day: "Tue", revenue: 24, risk: 14, readiness: 66 },
  { day: "Wed", revenue: 20, risk: 12, readiness: 70 },
  { day: "Thu", revenue: 31, risk: 25, readiness: 58 },
  { day: "Fri", revenue: 28, risk: 19, readiness: 74 },
  { day: "Sat", revenue: 42, risk: 16, readiness: 79 },
  { day: "Sun", revenue: 36, risk: 11, readiness: 83 },
];

const workflowStages = [
  { label: "Leads", count: 12, icon: Users, page: "leads" as PageId },
  { label: "Quotes", count: 8, icon: FileText, page: "quotes" as PageId },
  { label: "Proposals", count: 4, icon: ClipboardList, page: "proposals" as PageId },
  { label: "Acceptance", count: 2, icon: CheckCircle2, page: "command" as PageId },
  { label: "Payment", count: 2, icon: BadgeDollarSign, page: "command" as PageId },
  { label: "Job Activation", count: 3, icon: BriefcaseBusiness, page: "jobs" as PageId },
  { label: "Staffing", count: 9, icon: Users, page: "staff" as PageId },
  { label: "Inventory", count: 5, icon: Box, page: "inventory" as PageId },
  { label: "Readiness", count: 6, icon: ShieldAlert, page: "jobs" as PageId },
];

const spring = { type: "spring", stiffness: 260, damping: 28, mass: 0.9 } as const;
const fadeSlide = {
  initial: { opacity: 0, y: 16, filter: "blur(6px)" },
  animate: { opacity: 1, y: 0, filter: "blur(0px)" },
  exit: { opacity: 0, y: -10, filter: "blur(6px)" },
} as const;

const toneText: Record<Tone, string> = {
  red: "text-red-300",
  amber: "text-amber-300",
  cyan: "text-cyan-300",
  emerald: "text-emerald-300",
  violet: "text-violet-300",
  blue: "text-blue-300",
};

const toneBorder: Record<Tone, string> = {
  red: "border-red-500/40",
  amber: "border-amber-500/40",
  cyan: "border-cyan-500/40",
  emerald: "border-emerald-500/40",
  violet: "border-violet-500/40",
  blue: "border-blue-500/40",
};

const toneBg: Record<Tone, string> = {
  red: "bg-red-500/10",
  amber: "bg-amber-500/10",
  cyan: "bg-cyan-500/10",
  emerald: "bg-emerald-500/10",
  violet: "bg-violet-500/10",
  blue: "bg-blue-500/10",
};


const combatChampions: CombatChampion[] = [
  {
    id: "jinx",
    name: "Jinx",
    style: "Crit hypercarry",
    iconUrl: "https://ddragon.leagueoflegends.com/cdn/14.24.1/img/champion/Jinx.png",
    iconInitials: "JX",
    iconClassName: "from-fuchsia-500/85 via-violet-500/75 to-cyan-400/75 ring-fuchsia-300/45",
    baseAd: 59,
    adGrowth: 3.15,
    baseAs: 0.625,
    asGrowth: 1.0,
    critPreference: 1.18,
    combo: {
      3: { autos: 4, physicalSpell: 115, magicSpell: 0, trueSpell: 0, cooldown: 9, label: "Q rockets + W + 4 autos" },
      11: { autos: 7, physicalSpell: 270, magicSpell: 0, trueSpell: 0, cooldown: 7, label: "Q rockets + W + R execute window" },
      16: { autos: 9, physicalSpell: 430, magicSpell: 0, trueSpell: 0, cooldown: 6, label: "Q rockets + W + late R execute" },
    },
  },
  {
    id: "vayne",
    name: "Vayne",
    style: "On-hit duelist",
    iconUrl: "https://ddragon.leagueoflegends.com/cdn/14.24.1/img/champion/Vayne.png",
    iconInitials: "VN",
    iconClassName: "from-rose-500/85 via-violet-600/75 to-slate-900 ring-rose-300/45",
    baseAd: 60,
    adGrowth: 2.35,
    baseAs: 0.658,
    asGrowth: 3.3,
    critPreference: 0.62,
    combo: {
      3: { autos: 3, physicalSpell: 55, magicSpell: 0, trueSpell: 78, cooldown: 6, label: "Q auto + 3-hit Silver Bolts" },
      11: { autos: 6, physicalSpell: 165, magicSpell: 0, trueSpell: 310, cooldown: 4, label: "R/Q chase + two Silver Bolts procs" },
      16: { autos: 8, physicalSpell: 275, magicSpell: 0, trueSpell: 500, cooldown: 3, label: "Final Hour DPS + repeated W procs" },
    },
  },
  {
    id: "ezreal",
    name: "Ezreal",
    style: "Spell poke",
    iconUrl: "https://ddragon.leagueoflegends.com/cdn/14.24.1/img/champion/Ezreal.png",
    iconInitials: "EZ",
    iconClassName: "from-sky-400/85 via-blue-500/75 to-amber-300/80 ring-sky-200/45",
    baseAd: 60,
    adGrowth: 2.75,
    baseAs: 0.625,
    asGrowth: 2.5,
    critPreference: 0.35,
    combo: {
      3: { autos: 2, physicalSpell: 160, magicSpell: 70, trueSpell: 0, cooldown: 6, label: "W/E/Q poke + 2 autos" },
      11: { autos: 3, physicalSpell: 390, magicSpell: 190, trueSpell: 0, cooldown: 4, label: "W/E/Q/R mid-game burst" },
      16: { autos: 4, physicalSpell: 560, magicSpell: 280, trueSpell: 0, cooldown: 3, label: "Late Q chain + W/E/R" },
    },
  },
  {
    id: "caitlyn",
    name: "Caitlyn",
    style: "Crit burst",
    iconUrl: "https://ddragon.leagueoflegends.com/cdn/14.24.1/img/champion/Caitlyn.png",
    iconInitials: "CT",
    iconClassName: "from-cyan-400/80 via-blue-500/75 to-indigo-700/80 ring-cyan-200/45",
    baseAd: 60,
    adGrowth: 3.8,
    baseAs: 0.681,
    asGrowth: 3.5,
    critPreference: 1.22,
    combo: {
      3: { autos: 3, physicalSpell: 190, magicSpell: 0, trueSpell: 0, cooldown: 8, label: "Headshot setup + Q + autos" },
      11: { autos: 5, physicalSpell: 520, magicSpell: 0, trueSpell: 0, cooldown: 6, label: "Trap headshot + Q + R" },
      16: { autos: 7, physicalSpell: 780, magicSpell: 0, trueSpell: 0, cooldown: 5, label: "Trap/net headshots + R finisher" },
    },
  },
  {
    id: "kaisa",
    name: "Kai'Sa",
    style: "Hybrid on-hit",
    iconUrl: "https://ddragon.leagueoflegends.com/cdn/14.24.1/img/champion/Kaisa.png",
    iconInitials: "KS",
    iconClassName: "from-violet-400/85 via-fuchsia-600/75 to-slate-950 ring-violet-200/45",
    baseAd: 59,
    adGrowth: 2.6,
    baseAs: 0.644,
    asGrowth: 1.8,
    critPreference: 0.75,
    combo: {
      3: { autos: 3, physicalSpell: 120, magicSpell: 85, trueSpell: 0, cooldown: 7, label: "Q + W plasma + 3 autos" },
      11: { autos: 6, physicalSpell: 380, magicSpell: 330, trueSpell: 0, cooldown: 5, label: "Isolated Q + W + plasma pop" },
      16: { autos: 8, physicalSpell: 560, magicSpell: 520, trueSpell: 0, cooldown: 4, label: "Evolved Q/W + plasma DPS" },
    },
  },
  {
    id: "ashe",
    name: "Ashe",
    style: "Utility DPS",
    iconUrl: "https://ddragon.leagueoflegends.com/cdn/14.24.1/img/champion/Ashe.png",
    iconInitials: "AS",
    iconClassName: "from-sky-300/85 via-cyan-500/75 to-blue-900/85 ring-sky-200/45",
    baseAd: 59,
    adGrowth: 2.95,
    baseAs: 0.658,
    asGrowth: 3.33,
    critPreference: 0.92,
    combo: {
      3: { autos: 4, physicalSpell: 95, magicSpell: 0, trueSpell: 0, cooldown: 8, label: "Volley slow + Ranger focus autos" },
      11: { autos: 7, physicalSpell: 255, magicSpell: 160, trueSpell: 0, cooldown: 6, label: "Arrow pick + Volley + Q chase" },
      16: { autos: 10, physicalSpell: 390, magicSpell: 250, trueSpell: 0, cooldown: 5, label: "Late Q uptime + arrow engage" },
    },
  },
  {
    id: "draven",
    name: "Draven",
    style: "Axe burst",
    iconUrl: "https://ddragon.leagueoflegends.com/cdn/14.24.1/img/champion/Draven.png",
    iconInitials: "DV",
    iconClassName: "from-red-500/85 via-amber-500/75 to-slate-950 ring-red-200/45",
    baseAd: 62,
    adGrowth: 3.6,
    baseAs: 0.679,
    asGrowth: 2.7,
    critPreference: 1.28,
    combo: {
      3: { autos: 3, physicalSpell: 210, magicSpell: 0, trueSpell: 0, cooldown: 7, label: "Two spinning axes + Stand Aside" },
      11: { autos: 5, physicalSpell: 610, magicSpell: 0, trueSpell: 0, cooldown: 5, label: "Axe juggle + Whirling Death" },
      16: { autos: 7, physicalSpell: 910, magicSpell: 0, trueSpell: 0, cooldown: 4, label: "Crit axes + reset chase" },
    },
  },
  {
    id: "lucian",
    name: "Lucian",
    style: "Dash burst",
    iconUrl: "https://ddragon.leagueoflegends.com/cdn/14.24.1/img/champion/Lucian.png",
    iconInitials: "LC",
    iconClassName: "from-amber-200/85 via-orange-500/75 to-stone-900 ring-amber-100/45",
    baseAd: 60,
    adGrowth: 2.9,
    baseAs: 0.638,
    asGrowth: 3.3,
    critPreference: 1.05,
    combo: {
      3: { autos: 4, physicalSpell: 170, magicSpell: 60, trueSpell: 0, cooldown: 6, label: "Q + passive double shots" },
      11: { autos: 7, physicalSpell: 500, magicSpell: 160, trueSpell: 0, cooldown: 4, label: "Dash reset + Q/W passive chain" },
      16: { autos: 9, physicalSpell: 760, magicSpell: 240, trueSpell: 0, cooldown: 3, label: "Lightslinger weave + Culling finish" },
    },
  },
  {
    id: "missfortune",
    name: "Miss Fortune",
    style: "AoE crit burst",
    iconUrl: "https://ddragon.leagueoflegends.com/cdn/14.24.1/img/champion/MissFortune.png",
    iconInitials: "MF",
    iconClassName: "from-rose-400/85 via-red-500/75 to-amber-300/80 ring-rose-200/45",
    baseAd: 52,
    adGrowth: 2.7,
    baseAs: 0.656,
    asGrowth: 3.0,
    critPreference: 1.18,
    combo: {
      3: { autos: 3, physicalSpell: 190, magicSpell: 45, trueSpell: 0, cooldown: 8, label: "Double Up bounce + Love Tap" },
      11: { autos: 4, physicalSpell: 650, magicSpell: 130, trueSpell: 0, cooldown: 6, label: "Make It Rain slow + Bullet Time" },
      16: { autos: 5, physicalSpell: 980, magicSpell: 210, trueSpell: 0, cooldown: 5, label: "Crit Bullet Time + Q reset" },
    },
  },
  {
    id: "samira",
    name: "Samira",
    style: "Reset skirmisher",
    iconUrl: "https://ddragon.leagueoflegends.com/cdn/14.24.1/img/champion/Samira.png",
    iconInitials: "SM",
    iconClassName: "from-red-400/85 via-fuchsia-600/75 to-zinc-950 ring-red-200/45",
    baseAd: 57,
    adGrowth: 3.0,
    baseAs: 0.658,
    asGrowth: 3.3,
    critPreference: 1.16,
    combo: {
      3: { autos: 4, physicalSpell: 160, magicSpell: 0, trueSpell: 0, cooldown: 7, label: "Q weave + blade dash trade" },
      11: { autos: 7, physicalSpell: 560, magicSpell: 0, trueSpell: 0, cooldown: 4, label: "Style stack + Inferno Trigger" },
      16: { autos: 9, physicalSpell: 860, magicSpell: 0, trueSpell: 0, cooldown: 3, label: "Reset chain + full S-rank ultimate" },
    },
  },
  {
    id: "tristana",
    name: "Tristana",
    style: "Reset all-in",
    iconUrl: "https://ddragon.leagueoflegends.com/cdn/14.24.1/img/champion/Tristana.png",
    iconInitials: "TR",
    iconClassName: "from-lime-300/85 via-sky-500/75 to-indigo-900 ring-lime-200/45",
    baseAd: 59,
    adGrowth: 3.7,
    baseAs: 0.679,
    asGrowth: 2.5,
    critPreference: 1.15,
    combo: {
      3: { autos: 4, physicalSpell: 210, magicSpell: 70, trueSpell: 0, cooldown: 8, label: "Explosive Charge stack + jump" },
      11: { autos: 7, physicalSpell: 570, magicSpell: 220, trueSpell: 0, cooldown: 5, label: "Q steroid + E detonation + R" },
      16: { autos: 10, physicalSpell: 840, magicSpell: 330, trueSpell: 0, cooldown: 4, label: "Late range siege + reset burst" },
    },
  },
  {
    id: "twitch",
    name: "Twitch",
    style: "Stealth hypercarry",
    iconUrl: "https://ddragon.leagueoflegends.com/cdn/14.24.1/img/champion/Twitch.png",
    iconInitials: "TW",
    iconClassName: "from-lime-400/85 via-emerald-600/75 to-purple-950 ring-lime-200/45",
    baseAd: 59,
    adGrowth: 3.11,
    baseAs: 0.679,
    asGrowth: 3.38,
    critPreference: 1.12,
    combo: {
      3: { autos: 4, physicalSpell: 90, magicSpell: 70, trueSpell: 0, cooldown: 9, label: "Ambush opener + poison stack" },
      11: { autos: 8, physicalSpell: 330, magicSpell: 220, trueSpell: 0, cooldown: 6, label: "Spray and Pray line burst" },
      16: { autos: 11, physicalSpell: 530, magicSpell: 330, trueSpell: 0, cooldown: 5, label: "Full stealth flank + contaminate" },
    },
  },
  {
    id: "varus",
    name: "Varus",
    style: "Blight artillery",
    iconUrl: "https://ddragon.leagueoflegends.com/cdn/14.24.1/img/champion/Varus.png",
    iconInitials: "VR",
    iconClassName: "from-violet-500/85 via-pink-500/75 to-slate-950 ring-violet-200/45",
    baseAd: 59,
    adGrowth: 3.4,
    baseAs: 0.658,
    asGrowth: 4.0,
    critPreference: 0.86,
    combo: {
      3: { autos: 3, physicalSpell: 150, magicSpell: 90, trueSpell: 0, cooldown: 8, label: "Piercing Arrow + blight pop" },
      11: { autos: 6, physicalSpell: 430, magicSpell: 330, trueSpell: 0, cooldown: 5, label: "Chain root + charged Q blight" },
      16: { autos: 8, physicalSpell: 650, magicSpell: 520, trueSpell: 0, cooldown: 4, label: "Late blight stack + artillery execute" },
    },
  },
  {
    id: "xayah",
    name: "Xayah",
    style: "Feather crit",
    iconUrl: "https://ddragon.leagueoflegends.com/cdn/14.24.1/img/champion/Xayah.png",
    iconInitials: "XY",
    iconClassName: "from-pink-400/85 via-purple-600/75 to-indigo-950 ring-pink-200/45",
    baseAd: 60,
    adGrowth: 3.5,
    baseAs: 0.625,
    asGrowth: 3.9,
    critPreference: 1.16,
    combo: {
      3: { autos: 4, physicalSpell: 155, magicSpell: 0, trueSpell: 0, cooldown: 8, label: "Double Daggers + feather pull" },
      11: { autos: 7, physicalSpell: 520, magicSpell: 0, trueSpell: 0, cooldown: 5, label: "Deadly Plumage + E root" },
      16: { autos: 9, physicalSpell: 820, magicSpell: 0, trueSpell: 0, cooldown: 4, label: "Bladecaller burst + ult feather fan" },
    },
  },
  {
    id: "zeri",
    name: "Zeri",
    style: "Ramp mobility",
    iconUrl: "https://ddragon.leagueoflegends.com/cdn/14.24.1/img/champion/Zeri.png",
    iconInitials: "ZR",
    iconClassName: "from-lime-300/85 via-teal-400/75 to-blue-900 ring-lime-100/45",
    baseAd: 53,
    adGrowth: 2.0,
    baseAs: 0.658,
    asGrowth: 2.0,
    critPreference: 0.98,
    combo: {
      3: { autos: 5, physicalSpell: 120, magicSpell: 60, trueSpell: 0, cooldown: 8, label: "Burst Fire poke + charged zap" },
      11: { autos: 9, physicalSpell: 410, magicSpell: 230, trueSpell: 0, cooldown: 5, label: "Lightning Crash ramp + wall spark" },
      16: { autos: 12, physicalSpell: 680, magicSpell: 340, trueSpell: 0, cooldown: 4, label: "Overcharged chain DPS" },
    },
  },
  {
    id: "jhin",
    name: "Jhin",
    style: "4-shot burst",
    iconUrl: "https://ddragon.leagueoflegends.com/cdn/14.24.1/img/champion/Jhin.png",
    iconInitials: "JH",
    iconClassName: "from-rose-500/85 via-red-600/75 to-zinc-950 ring-rose-200/45",
    baseAd: 59,
    adGrowth: 4.7,
    baseAs: 0.625,
    asGrowth: 0.0,
    critPreference: 1.35,
    combo: {
      3: { autos: 3, physicalSpell: 195, magicSpell: 45, trueSpell: 0, cooldown: 8, label: "4th shot setup + Q bounce" },
      11: { autos: 4, physicalSpell: 590, magicSpell: 120, trueSpell: 0, cooldown: 6, label: "Root pick + 4th shot execute" },
      16: { autos: 5, physicalSpell: 890, magicSpell: 170, trueSpell: 0, cooldown: 5, label: "Curtain Call finisher + 4th shot" },
    },
  },
  {
    id: "aphelios",
    name: "Aphelios",
    style: "Weapon-cycle hypercarry",
    iconUrl: "https://ddragon.leagueoflegends.com/cdn/14.24.1/img/champion/Aphelios.png",
    iconInitials: "AP",
    iconClassName: "from-violet-500/85 via-indigo-600/75 to-slate-950 ring-violet-200/45",
    baseAd: 55,
    adGrowth: 3.0,
    baseAs: 0.64,
    asGrowth: 2.1,
    critPreference: 1.2,
    combo: {
      3: { autos: 4, physicalSpell: 140, magicSpell: 55, trueSpell: 0, cooldown: 8, label: "Calibrum mark + Severum weave" },
      11: { autos: 7, physicalSpell: 470, magicSpell: 160, trueSpell: 0, cooldown: 5, label: "Infernum splash + Crescendum stack" },
      16: { autos: 9, physicalSpell: 760, magicSpell: 250, trueSpell: 0, cooldown: 4, label: "Moonlight Vigil + weapon chain" },
    },
  },
  {
    id: "kogmaw",
    name: "Kog'Maw",
    style: "Bio-arcane on-hit",
    iconUrl: "https://ddragon.leagueoflegends.com/cdn/14.24.1/img/champion/KogMaw.png",
    iconInitials: "KG",
    iconClassName: "from-lime-300/85 via-emerald-500/75 to-slate-950 ring-lime-200/45",
    baseAd: 61,
    adGrowth: 3.1,
    baseAs: 0.665,
    asGrowth: 2.65,
    critPreference: 0.72,
    combo: {
      3: { autos: 4, physicalSpell: 90, magicSpell: 115, trueSpell: 0, cooldown: 8, label: "W uptime + Q shred poke" },
      11: { autos: 8, physicalSpell: 280, magicSpell: 420, trueSpell: 0, cooldown: 5, label: "Bio-Arcane Barrage extended trade" },
      16: { autos: 11, physicalSpell: 430, magicSpell: 640, trueSpell: 0, cooldown: 4, label: "Range siege + repeated W procs" },
    },
  },
  {
    id: "sivir",
    name: "Sivir",
    style: "Ricochet wave DPS",
    iconUrl: "https://ddragon.leagueoflegends.com/cdn/14.24.1/img/champion/Sivir.png",
    iconInitials: "SV",
    iconClassName: "from-amber-300/85 via-orange-500/75 to-zinc-950 ring-amber-200/45",
    baseAd: 60,
    adGrowth: 2.9,
    baseAs: 0.625,
    asGrowth: 1.6,
    critPreference: 1.08,
    combo: {
      3: { autos: 4, physicalSpell: 165, magicSpell: 0, trueSpell: 0, cooldown: 8, label: "Q boomerang + ricochet autos" },
      11: { autos: 7, physicalSpell: 470, magicSpell: 0, trueSpell: 0, cooldown: 6, label: "W ricochet chain + ult tempo" },
      16: { autos: 10, physicalSpell: 720, magicSpell: 0, trueSpell: 0, cooldown: 5, label: "Late bounce DPS + Q return hit" },
    },
  },
  {
    id: "kalista",
    name: "Kalista",
    style: "Rend execute skirmisher",
    iconUrl: "https://ddragon.leagueoflegends.com/cdn/14.24.1/img/champion/Kalista.png",
    iconInitials: "KL",
    iconClassName: "from-cyan-300/85 via-sky-500/75 to-indigo-950 ring-cyan-200/45",
    baseAd: 59,
    adGrowth: 3.25,
    baseAs: 0.694,
    asGrowth: 4.0,
    critPreference: 0.78,
    combo: {
      3: { autos: 5, physicalSpell: 120, magicSpell: 0, trueSpell: 65, cooldown: 7, label: "Hop autos + Rend execute" },
      11: { autos: 8, physicalSpell: 330, magicSpell: 0, trueSpell: 250, cooldown: 5, label: "Spear stack + Rend reset" },
      16: { autos: 11, physicalSpell: 530, magicSpell: 0, trueSpell: 420, cooldown: 4, label: "High AS kite + large Rend pop" },
    },
  },
  {
    id: "nilah",
    name: "Nilah",
    style: "Melee crit diver",
    iconUrl: "https://ddragon.leagueoflegends.com/cdn/14.24.1/img/champion/Nilah.png",
    iconInitials: "NL",
    iconClassName: "from-sky-300/85 via-teal-500/75 to-slate-950 ring-sky-200/45",
    baseAd: 58,
    adGrowth: 2.6,
    baseAs: 0.697,
    asGrowth: 3.0,
    critPreference: 1.24,
    combo: {
      3: { autos: 3, physicalSpell: 180, magicSpell: 40, trueSpell: 0, cooldown: 8, label: "Q empower + short all-in" },
      11: { autos: 6, physicalSpell: 520, magicSpell: 120, trueSpell: 0, cooldown: 5, label: "Slipstream engage + ult pull" },
      16: { autos: 8, physicalSpell: 790, magicSpell: 180, trueSpell: 0, cooldown: 4, label: "Crit dive reset + sustained slash" },
    },
  },
  {
    id: "senna",
    name: "Senna",
    style: "Soul scaling poke",
    iconUrl: "https://ddragon.leagueoflegends.com/cdn/14.24.1/img/champion/Senna.png",
    iconInitials: "SN",
    iconClassName: "from-emerald-300/85 via-cyan-500/75 to-slate-950 ring-emerald-200/45",
    baseAd: 50,
    adGrowth: 0.0,
    baseAs: 0.625,
    asGrowth: 4.0,
    critPreference: 1.1,
    combo: {
      3: { autos: 3, physicalSpell: 155, magicSpell: 65, trueSpell: 0, cooldown: 8, label: "Q poke + soul proc trade" },
      11: { autos: 5, physicalSpell: 430, magicSpell: 180, trueSpell: 0, cooldown: 6, label: "Long-range pick + Dawning Shadow" },
      16: { autos: 7, physicalSpell: 700, magicSpell: 260, trueSpell: 0, cooldown: 5, label: "Late soul scaling burst chain" },
    },
  },
  {
    id: "corki",
    name: "Corki",
    style: "Hybrid artillery",
    iconUrl: "https://ddragon.leagueoflegends.com/cdn/14.24.1/img/champion/Corki.png",
    iconInitials: "CK",
    iconClassName: "from-orange-300/85 via-amber-500/75 to-slate-950 ring-orange-200/45",
    baseAd: 55,
    adGrowth: 2.8,
    baseAs: 0.638,
    asGrowth: 2.3,
    critPreference: 0.88,
    combo: {
      3: { autos: 3, physicalSpell: 105, magicSpell: 130, trueSpell: 0, cooldown: 8, label: "Missile poke + Gatling shred" },
      11: { autos: 6, physicalSpell: 300, magicSpell: 430, trueSpell: 0, cooldown: 5, label: "Package engage + rocket burst" },
      16: { autos: 8, physicalSpell: 470, magicSpell: 690, trueSpell: 0, cooldown: 4, label: "Late rocket barrage + autos" },
    },
  },
  {
    id: "akshan",
    name: "Akshan",
    style: "Reset marksman assassin",
    iconUrl: "https://ddragon.leagueoflegends.com/cdn/14.24.1/img/champion/Akshan.png",
    iconInitials: "AK",
    iconClassName: "from-amber-200/85 via-yellow-500/75 to-slate-900 ring-amber-100/45",
    baseAd: 52,
    adGrowth: 3.5,
    baseAs: 0.638,
    asGrowth: 4.0,
    critPreference: 1.0,
    combo: {
      3: { autos: 4, physicalSpell: 170, magicSpell: 65, trueSpell: 0, cooldown: 7, label: "Passive double-hit + Q sweep" },
      11: { autos: 7, physicalSpell: 480, magicSpell: 170, trueSpell: 0, cooldown: 5, label: "Grapple swing + execute threat" },
      16: { autos: 9, physicalSpell: 730, magicSpell: 240, trueSpell: 0, cooldown: 4, label: "Late reset chain + burst finish" },
    },
  },
  {
    id: "kindred",
    name: "Kindred",
    style: "Mark scaling duelist",
    iconUrl: "https://ddragon.leagueoflegends.com/cdn/14.24.1/img/champion/Kindred.png",
    iconInitials: "KD",
    iconClassName: "from-indigo-300/85 via-violet-500/75 to-slate-950 ring-indigo-200/45",
    baseAd: 65,
    adGrowth: 2.5,
    baseAs: 0.625,
    asGrowth: 3.5,
    critPreference: 1.05,
    combo: {
      3: { autos: 4, physicalSpell: 165, magicSpell: 55, trueSpell: 0, cooldown: 7, label: "Q hop + wolf bite trade" },
      11: { autos: 7, physicalSpell: 460, magicSpell: 170, trueSpell: 0, cooldown: 5, label: "Mark proc + E execute" },
      16: { autos: 10, physicalSpell: 700, magicSpell: 260, trueSpell: 0, cooldown: 4, label: "Late kite DPS + mark burst" },
    },
  },
];

const combatItems: CombatItem[] = [
  { id: "kraken", name: "Kraken Slayer", ad: 45, attackSpeed: 35, crit: 0, armorPen: 0, lethality: 0, lifesteal: 0, onHitPhysical: 20, onHitMagic: 0, thirdHitPhysical: 140, thirdHitMagic: 0, currentHpPhysicalPercent: 0, energizedMagic: 0, survivability: 0, tags: ["on-hit", "third auto", "DPS"] },
  { id: "infinity", name: "Infinity Edge", ad: 75, attackSpeed: 0, crit: 25, armorPen: 0, lethality: 0, lifesteal: 0, onHitPhysical: 0, onHitMagic: 0, thirdHitPhysical: 0, thirdHitMagic: 0, currentHpPhysicalPercent: 0, energizedMagic: 0, survivability: 0, tags: ["crit", "burst"] },
  { id: "bork", name: "Blade of the Ruined King", ad: 40, attackSpeed: 25, crit: 0, armorPen: 0, lethality: 0, lifesteal: 10, onHitPhysical: 15, onHitMagic: 0, thirdHitPhysical: 0, thirdHitMagic: 0, currentHpPhysicalPercent: 0.07, energizedMagic: 0, survivability: 8, tags: ["on-hit", "anti-tank", "sustain"] },
  { id: "rageblade", name: "Guinsoo's Rageblade", ad: 30, attackSpeed: 30, crit: 0, armorPen: 0, lethality: 0, lifesteal: 0, onHitPhysical: 35, onHitMagic: 35, thirdHitPhysical: 0, thirdHitMagic: 0, currentHpPhysicalPercent: 0, energizedMagic: 0, survivability: 0, tags: ["on-hit", "hybrid"] },
  { id: "lorddoms", name: "Lord Dominik's Regards", ad: 35, attackSpeed: 0, crit: 25, armorPen: 35, lethality: 0, lifesteal: 0, onHitPhysical: 0, onHitMagic: 0, thirdHitPhysical: 0, thirdHitMagic: 0, currentHpPhysicalPercent: 0, energizedMagic: 0, survivability: 0, tags: ["armor pen", "anti-tank"] },
  { id: "collector", name: "The Collector", ad: 50, attackSpeed: 0, crit: 25, armorPen: 0, lethality: 10, lifesteal: 0, onHitPhysical: 0, onHitMagic: 0, thirdHitPhysical: 0, thirdHitMagic: 0, currentHpPhysicalPercent: 0, energizedMagic: 0, survivability: 0, tags: ["crit", "execute", "burst"] },
  { id: "bloodthirster", name: "Bloodthirster", ad: 55, attackSpeed: 0, crit: 25, armorPen: 0, lethality: 0, lifesteal: 15, onHitPhysical: 0, onHitMagic: 0, thirdHitPhysical: 0, thirdHitMagic: 0, currentHpPhysicalPercent: 0, energizedMagic: 0, survivability: 18, tags: ["crit", "sustain", "shield"] },
  { id: "trinity", name: "Trinity Force", ad: 36, attackSpeed: 30, crit: 0, armorPen: 0, lethality: 0, lifesteal: 0, onHitPhysical: 0, onHitMagic: 0, thirdHitPhysical: 120, thirdHitMagic: 0, currentHpPhysicalPercent: 0, energizedMagic: 0, survivability: 12, tags: ["spellblade", "spell ADC"] },
];

const combatTargets: CombatTarget[] = [
  { id: "squishy", label: "Squishy ADC/Mage", hp: { 3: 760, 11: 1500, 16: 2150 }, armor: { 3: 32, 11: 72, 16: 98 }, mr: { 3: 30, 11: 46, 16: 58 } },
  { id: "bruiser", label: "Bruiser/Fighter", hp: { 3: 880, 11: 2100, 16: 3100 }, armor: { 3: 44, 11: 118, 16: 178 }, mr: { 3: 34, 11: 78, 16: 112 } },
  { id: "tank", label: "Tank/Engage Support", hp: { 3: 950, 11: 2650, 16: 3900 }, armor: { 3: 52, 11: 165, 16: 260 }, mr: { 3: 38, 11: 105, 16: 155 } },
];

const combatIntents: Array<{ id: CombatIntentId; label: string; weight: string; copy: string }> = [
  { id: "burst", label: "Burst", weight: "Front-load score", copy: "Crit, spell combo, and short-window damage get extra weight." },
  { id: "dps", label: "DPS", weight: "Sustained output", copy: "Raw DPS, autos, and repeatable proc volume drive the ranking." },
  { id: "anti_tank", label: "Anti-Tank", weight: "Current-HP and armor answer weighting", copy: "Current-HP and armor answer weighting favors penetration, on-hit volume, and extended fights." },
  { id: "sustain", label: "Sustain", weight: "Stability weighting", copy: "Lifesteal, shielding, and survivability points get promoted when fights are unstable." },
  { id: "hybrid", label: "Hybrid", weight: "Damage mix weighting", copy: "Magic, physical, and tag diversity are rewarded to dodge single-resist stacking." },
];

const combatLenses: Array<{ id: CombatLensId; label: string }> = [
  { id: "formula", label: "Formula" },
  { id: "proc_share", label: "Proc Share" },
  { id: "sensitivity", label: "Sensitivity" },
  { id: "next_action", label: "Next Action" },
];

const combatSortModes: Array<{ id: CombatBuildSortId; label: string }> = [
  { id: "score", label: "Intent score" },
  { id: "damage", label: "Damage" },
  { id: "dps", label: "DPS" },
  { id: "crit", label: "Crit %" },
  { id: "autos", label: "Autos" },
];

const combatItemFilters: Array<{ id: CombatItemFilterId; label: string }> = [
  { id: "crit", label: "Crit" },
  { id: "on-hit", label: "On-hit" },
  { id: "anti-tank", label: "Anti-tank" },
  { id: "hybrid", label: "Hybrid" },
  { id: "sustain", label: "Sustain" },
  { id: "execute", label: "Execute" },
  { id: "armor pen", label: "Armor pen" },
];

const combatPresets: CombatPreset[] = [
  { id: "default", label: "Balanced baseline", level: 11, targetId: "squishy", scenario: "all_in", intentId: "dps", buildSlots: 3, itemTagFilters: [] },
  { id: "skirmish", label: "Lane skirmish", level: 3, targetId: "squishy", scenario: "short_trade", intentId: "burst", buildSlots: 1, itemTagFilters: ["crit", "execute"], targetLab: { tempo: 1 } },
  { id: "all_in", label: "All-in execution", level: 11, targetId: "bruiser", scenario: "all_in", intentId: "burst", buildSlots: 3, itemTagFilters: ["crit", "execute"] },
  { id: "pressure", label: "Pressure lane", level: 11, targetId: "squishy", scenario: "short_trade", intentId: "dps", buildSlots: 3, itemTagFilters: ["on-hit"], targetLab: { tempo: 1 } },
  { id: "siege", label: "Siege pattern", level: 16, targetId: "bruiser", scenario: "all_in", intentId: "hybrid", buildSlots: 5, itemTagFilters: ["hybrid", "sustain"] },
  { id: "anti_tank", label: "Anti-tank answer", level: 16, targetId: "tank", scenario: "anti_tank", intentId: "anti_tank", buildSlots: 5, itemTagFilters: ["anti-tank", "armor pen"] },
];

function defaultBuildSlotsForLevel(level: CombatLevel): CombatBuildSlot {
  return level === 3 ? 1 : level === 11 ? 3 : 5;
}

function levelStat(base: number, growth: number, level: CombatLevel) {
  return base + growth * (level - 1);
}

function normalizeCombatTag(value: string) {
  return value.toLowerCase().replace(/[_\s]+/g, "-");
}

function itemMatchesCombatFilter(item: CombatItem, filter: CombatItemFilterId) {
  const needle = normalizeCombatTag(filter);
  return item.tags.some((tag) => normalizeCombatTag(tag).includes(needle));
}

function mitigate(rawDamage: number, resistance: number) {
  if (rawDamage <= 0) return 0;
  if (resistance >= 0) return rawDamage * (100 / (100 + resistance));
  return rawDamage * (2 - 100 / (100 - resistance));
}

function calculateCombatResult(champion: CombatChampion, items: CombatItem[], level: CombatLevel, target: CombatTarget, scenario: CombatScenario, options: CombatCalculationOptions = {}): CombatResult {
  const combo = champion.combo[level];
  const totalAd = levelStat(champion.baseAd, champion.adGrowth, level) + items.reduce((sum, item) => sum + item.ad, 0);
  const attackSpeed = levelStat(champion.baseAs, champion.baseAs * champion.asGrowth / 100, level) * (1 + items.reduce((sum, item) => sum + item.attackSpeed, 0) / 100);
  const critChance = Math.min(100, items.reduce((sum, item) => sum + item.crit, 0));
  const armorPen = Math.min(55, items.reduce((sum, item) => sum + item.armorPen, 0));
  const lethality = items.reduce((sum, item) => sum + item.lethality, 0);
  const targetHp = Math.max(450, target.hp[level] + (options.hpAdjustment ?? 0));
  const adjustedArmor = Math.max(0, target.armor[level] + (options.armorAdjustment ?? 0));
  const targetArmor = Math.max(0, adjustedArmor * (1 - armorPen / 100) - lethality);
  const targetMr = Math.max(0, target.mr[level] + (options.mrAdjustment ?? 0));
  const baseAutos = scenario === "short_trade" ? Math.max(2, combo.autos - 2) : scenario === "anti_tank" ? combo.autos + 2 : combo.autos;
  const autos = Math.max(1, baseAutos + (options.extraAutos ?? 0));
  const critMultiplier = 1 + (critChance / 100) * 0.75 * champion.critPreference;

  const autoPhysical = autos * totalAd * critMultiplier;
  const onHitPhysical = autos * items.reduce((sum, item) => sum + item.onHitPhysical, 0);
  const onHitMagic = autos * items.reduce((sum, item) => sum + item.onHitMagic, 0);
  const thirdHits = Math.floor(autos / 3);
  const thirdHitPhysical = thirdHits * items.reduce((sum, item) => sum + item.thirdHitPhysical, 0);
  const thirdHitMagic = thirdHits * items.reduce((sum, item) => sum + item.thirdHitMagic, 0);
  const currentHpPhysical = autos * targetHp * items.reduce((sum, item) => sum + item.currentHpPhysicalPercent, 0);
  const energizedMagic = items.reduce((sum, item) => sum + item.energizedMagic, 0);
  const scenarioProcBonus = scenario === "anti_tank" ? targetHp * 0.025 : scenario === "short_trade" ? 25 : 0;

  const physicalDamage = autoPhysical + combo.physicalSpell + onHitPhysical + thirdHitPhysical + currentHpPhysical + scenarioProcBonus;
  const magicDamage = combo.magicSpell + onHitMagic + thirdHitMagic + energizedMagic;
  const trueDamage = combo.trueSpell;
  const mitigatedDamage = mitigate(physicalDamage, targetArmor) + mitigate(magicDamage, targetMr) + trueDamage;
  const windowSeconds = Math.max(combo.cooldown, autos / Math.max(attackSpeed, 0.4));
  const dps = mitigatedDamage / windowSeconds;
  const survivability = items.reduce((sum, item) => sum + item.survivability + item.lifesteal * 0.7, 0);
  const score = dps + mitigatedDamage / Math.max(targetHp, 1) * 45 + survivability;

  return {
    champion,
    items,
    level,
    scenario,
    autos,
    attackDamage: Math.round(totalAd),
    attackSpeed: Number(attackSpeed.toFixed(2)),
    critChance,
    targetHp,
    targetArmor: Math.round(targetArmor),
    targetMr: Math.round(targetMr),
    physicalDamage: Math.round(physicalDamage),
    magicDamage: Math.round(magicDamage),
    trueDamage: Math.round(trueDamage),
    mitigatedDamage: Math.round(mitigatedDamage),
    dps: Math.round(dps),
    score: Math.round(score),
    procBreakdown: [
      { label: "Autos + crit", value: Math.round(autoPhysical) },
      { label: "Spell combo", value: Math.round(combo.physicalSpell + combo.magicSpell + combo.trueSpell) },
      { label: "On-hit", value: Math.round(onHitPhysical + onHitMagic) },
      { label: "Every 3rd auto", value: Math.round(thirdHitPhysical + thirdHitMagic) },
      { label: "Current HP proc", value: Math.round(currentHpPhysical) },
    ],
  };
}

function recommendedCombatBuilds(champion: CombatChampion, level: CombatLevel, target: CombatTarget, scenario: CombatScenario, options: CombatCalculationOptions = {}, intentId: CombatIntentId = "dps") {
  const poolSize = options.poolSize ?? defaultBuildSlotsForLevel(level);
  const sourcePool = options.itemPool ?? combatItems;
  const activeFilters = options.itemTagFilters ?? [];
  const filteredPool = activeFilters.length === 0
    ? sourcePool
    : sourcePool.filter((item) => activeFilters.every((filterId) => itemMatchesCombatFilter(item, filterId)));
  const activePool = filteredPool.length >= poolSize ? filteredPool : sourcePool;
  const combos = combineItems(activePool, poolSize);

  return combos
    .map((items) => calculateCombatResult(champion, items, level, target, scenario, options))
    .sort((left, right) => scoreCombatIntent(right, intentId) - scoreCombatIntent(left, intentId))
    .slice(0, 5);
}

function sortCombatBuilds(builds: CombatResult[], sortId: CombatBuildSortId, intentId: CombatIntentId) {
  const ranked = [...builds];

  ranked.sort((left, right) => {
    if (sortId === "damage") return right.mitigatedDamage - left.mitigatedDamage;
    if (sortId === "dps") return right.dps - left.dps;
    if (sortId === "crit") return right.critChance - left.critChance;
    if (sortId === "autos") return right.autos - left.autos;
    return scoreCombatIntent(right, intentId) - scoreCombatIntent(left, intentId);
  });

  return ranked;
}

function combineItems(items: CombatItem[], size: number): CombatItem[][] {
  if (size <= 1) return items.map((item) => [item]);
  const result: CombatItem[][] = [];

  function walk(start: number, combo: CombatItem[]) {
    if (combo.length === size) {
      result.push([...combo]);
      return;
    }

    for (let index = start; index < items.length; index += 1) {
      combo.push(items[index]);
      walk(index + 1, combo);
      combo.pop();
    }
  }

  walk(0, []);
  return result;
}

function signedDelta(value: number, comparedTo?: number) {
  if (comparedTo === undefined) return "n/a";
  const delta = value - comparedTo;
  return `${delta >= 0 ? "+" : ""}${delta}`;
}

function dominantProc(result: CombatResult) {
  return result.procBreakdown.reduce((best, proc) => proc.value > best.value ? proc : best, result.procBreakdown[0]);
}

function uniqueTags(result: CombatResult) {
  return [...new Set(result.items.flatMap((item) => item.tags))];
}

function combatBuildKey(result: CombatResult) {
  return result.items.map((item) => item.id).join("-");
}

function procValue(result: CombatResult, label: string) {
  return result.procBreakdown.find((proc) => proc.label === label)?.value ?? 0;
}

function combatSurvivabilityScore(result: CombatResult) {
  return result.items.reduce((sum, item) => sum + item.survivability + item.lifesteal * 0.7, 0);
}

function hasCombatTag(result: CombatResult, needle: string) {
  const normalizedNeedle = needle.toLowerCase();
  return uniqueTags(result).some((tag) => tag.toLowerCase().includes(normalizedNeedle));
}

function scoreCombatIntent(result: CombatResult, intentId: CombatIntentId) {
  const sustain = combatSurvivabilityScore(result);
  const currentHp = procValue(result, "Current HP proc");
  const onHit = procValue(result, "On-hit");
  const thirdAuto = procValue(result, "Every 3rd auto");
  const spellCombo = procValue(result, "Spell combo");
  const autos = procValue(result, "Autos + crit");
  const tagBonus = (needle: string, value: number) => hasCombatTag(result, needle) ? value : 0;

  if (intentId === "burst") return result.score + spellCombo * 0.08 + autos * 0.04 + result.critChance * 1.2 + tagBonus("burst", 42) + tagBonus("execute", 28);
  if (intentId === "anti_tank") return result.score + currentHp * 0.1 + onHit * 0.05 + thirdAuto * 0.05 + result.targetHp / 45 + tagBonus("anti-tank", 48) + tagBonus("armor pen", 42);
  if (intentId === "sustain") return result.score + sustain * 4.2 + result.dps * 0.12 + tagBonus("sustain", 46) + tagBonus("shield", 30);
  if (intentId === "hybrid") return result.score + result.magicDamage * 0.045 + onHit * 0.045 + tagBonus("hybrid", 46) + tagBonus("spell", 24);
  return result.score + result.dps * 0.2 + result.autos * 6 + onHit * 0.03 + thirdAuto * 0.035 + tagBonus("DPS", 36);
}

function formatAdjustment(value: number, label: string) {
  return `${value >= 0 ? "+" : ""}${value} ${label}`;
}

function formatAutos(value: number) {
  return `${value >= 0 ? "+" : ""}${value} autos`;
}

function buildCounterSignal(result: CombatResult, target: CombatTarget, signalLabel: string): CombatCounterSignal {
  const selected = result.procBreakdown.find((proc) => proc.label === signalLabel) ?? dominantProc(result);
  const total = Math.max(result.procBreakdown.reduce((sum, proc) => sum + proc.value, 0), 1);
  const share = Math.round(selected.value / total * 100);

  if (selected.label === "On-hit") {
    return {
      title: "On-hit pressure lane",
      copy: "Repeatable item damage is carrying enough value to punish durable targets over the whole window.",
      pivot: "Protect Rageblade/BORK style pivots before adding pure crit.",
      share,
    };
  }

  if (selected.label === "Current HP proc") {
    return {
      title: "Health-scaling answer",
      copy: `${target.label} is giving current-HP damage a larger target pool to harvest.`,
      pivot: "Keep the fight extended and avoid swapping into flat lethality too early.",
      share,
    };
  }

  if (selected.label === "Every 3rd auto") {
    return {
      title: "Proc cadence spike",
      copy: "Every-third-auto value means attack speed and extra autos are converting directly into burst windows.",
      pivot: "Favor tempo, peel, and uptime before adding a low-frequency spell item.",
      share,
    };
  }

  if (selected.label === "Spell combo") {
    return {
      title: "Spell-loaded window",
      copy: "The simulated combo is front-loading enough raw spell value to beat slower DPS lines.",
      pivot: "Use burst intent or short-trade assumptions before committing to all-in scaling.",
      share,
    };
  }

  return {
    title: "Auto-crit pressure",
    copy: "Raw autos are the largest signal, so crit, AD, and uptime explain the recommendation.",
    pivot: "Keep the build stable unless armor or current-HP pressure starts overtaking the lane.",
    share,
  };
}

function buildLensInsight(
  lensId: CombatLensId,
  result: CombatResult,
  runnerUp: CombatResult | undefined,
  intent: { id: CombatIntentId; label: string; weight: string },
  advice: CombatAdvice | null,
  targetLab: { hp: number; armor: number; mr: number; tempo: number }
): CombatLensInsight {
  const primary = dominantProc(result);
  const totalRaw = Math.max(result.procBreakdown.reduce((sum, proc) => sum + proc.value, 0), 1);
  const dominantShare = Math.round(primary.value / totalRaw * 100);
  const sensitivity = Math.abs(targetLab.hp / 100) + Math.abs(targetLab.armor / 10) + Math.abs(targetLab.mr / 10) + Math.abs(targetLab.tempo) * 2;

  if (lensId === "proc_share") {
    return {
      title: `${primary.label} is the dominant signal`,
      copy: "This lens exposes whether the build is winning through autos, spell loading, on-hit math, cadence procs, or health scaling.",
      metricLabel: "Dominant share",
      metricValue: `${dominantShare}%`,
    };
  }

  if (lensId === "sensitivity") {
    return {
      title: "Target lab pressure test",
      copy: sensitivity > 0 ? "The recommendation is being recalculated against your HP, resistance, and tempo changes." : "Move the target sliders to stress test whether the top build survives a tougher model.",
      metricLabel: "Scenario drift",
      metricValue: `${Math.round(sensitivity)}`,
    };
  }

  if (lensId === "next_action") {
    return {
      title: advice?.title ?? "Hold the current line",
      copy: advice?.copy ?? "No counter pivot is needed because this build is still leading the current simulation.",
      metricLabel: "Score edge",
      metricValue: runnerUp ? signedDelta(result.score, runnerUp.score) : "Top lock",
    };
  }

  return {
    title: `${intent.label} intent formula`,
    copy: `${intent.weight} ranks every item combination against current champion, target, scenario, damage source, mitigation, and survivability data.`,
    metricLabel: "Intent score",
    metricValue: `${Math.round(scoreCombatIntent(result, intent.id))}`,
  };
}

function buildCombatInsights(result: CombatResult, runnerUp?: CombatResult): CombatInsight[] {
  const primary = dominantProc(result);
  const tags = uniqueTags(result).slice(0, 4).join(" / ");

  return [
    {
      label: "Primary source",
      title: primary.label,
      copy: `${primary.value} raw damage drives the highest share of the winning pattern.`,
    },
    {
      label: "Score edge",
      title: runnerUp ? signedDelta(result.score, runnerUp.score) : "Top lock",
      copy: runnerUp ? `Lead over the next build, with ${signedDelta(result.dps, runnerUp.dps)} DPS difference.` : "Only one build is available at this item count.",
    },
    {
      label: "Item identity",
      title: tags || "Stat stick",
      copy: "Tag mix shows whether the recommendation is burst, on-hit, sustain, or anti-tank pressure.",
    },
  ];
}

function buildDamageTimeline(result: CombatResult): CombatTimelineStep[] {
  const total = Math.max(result.procBreakdown.reduce((sum, proc) => sum + proc.value, 0), 1);

  return result.procBreakdown.map((proc) => ({
    label: proc.label,
    value: proc.value,
    share: Math.max(6, Math.round(proc.value / total * 100)),
  }));
}

function buildCounterAdvice(result: CombatResult, target: CombatTarget, scenario: CombatScenario): CombatAdvice {
  const tags = uniqueTags(result).map((tag) => tag.toLowerCase());
  const hasAntiTankAnswer = tags.some((tag) => tag.includes("anti-tank") || tag.includes("armor pen") || tag.includes("on-hit"));

  if (target.id === "tank" || result.targetArmor >= 150) {
    return {
      title: "Armor stacking detected",
      copy: hasAntiTankAnswer
        ? "This build already answers armor with penetration, current-HP pressure, or on-hit volume."
        : "Swap toward armor penetration or current-HP pressure before chasing more raw crit.",
      tags: ["Armor pen", "Current HP", scenario === "anti_tank" ? "Extended DPS" : "Target swap"],
    };
  }

  if (target.id === "bruiser") {
    return {
      title: "Mixed durability profile",
      copy: "Bruiser targets reward builds that keep DPS high while preserving a sustain or hybrid-damage angle.",
      tags: ["Hybrid", "Sustain", "DPS hold"],
    };
  }

  return {
    title: "Burst window favored",
    copy: "Squishy targets reward front-loaded autos, spell combo damage, and short-window score efficiency.",
    tags: ["Burst", "Crit", "Short trade"],
  };
}

export default function QuietPilotCommandCenter() {
  const [activePage, setActivePage] = useState<PageId>("command");
  const [activeFilter, setActiveFilter] = useState<FilterId>("all");
  const [selectedActionId, setSelectedActionId] = useState(actionQueue[0]?.id ?? "");
  const [dismissedActionIds, setDismissedActionIds] = useState<string[]>([]);
  const [selectedJobId, setSelectedJobId] = useState(jobs[0]?.id ?? "");
  const [selectedQuoteId, setSelectedQuoteId] = useState(quotes[0]?.id ?? "");
  const [selectedInventoryId, setSelectedInventoryId] = useState(inventory[0]?.id ?? "");
  const [isCopilotOpen, setIsCopilotOpen] = useState(false);
  const [modal, setModal] = useState<null | "plan" | "buy" | "simulator">(null);

  const selectedNavItem = useMemo(() => nav.flatMap((group) => group.items).find((item) => item.id === activePage), [activePage]);
  const visibleActions = useMemo(
    () => actionQueue.filter((item) => item.filterIds.includes(activeFilter) && !dismissedActionIds.includes(item.id)),
    [activeFilter, dismissedActionIds]
  );
  const selectedAction = useMemo(() => actionQueue.find((item) => item.id === selectedActionId && !dismissedActionIds.includes(item.id)) ?? visibleActions[0] ?? actionQueue[0], [dismissedActionIds, selectedActionId, visibleActions]);
  const selectedJob = useMemo(() => jobs.find((job) => job.id === selectedJobId) ?? jobs[0], [selectedJobId]);
  const selectedQuote = useMemo(() => quotes.find((quote) => quote.id === selectedQuoteId) ?? quotes[0], [selectedQuoteId]);
  const selectedInventory = useMemo(() => inventory.find((item) => item.id === selectedInventoryId) ?? inventory[0], [selectedInventoryId]);

  function handleFilterChange(filterId: FilterId) {
    const nextActions = actionQueue.filter((item) => item.filterIds.includes(filterId) && !dismissedActionIds.includes(item.id));
    setActiveFilter(filterId);
    if (nextActions[0]) setSelectedActionId(nextActions[0].id);
  }

  function handleActionDismiss(actionId: string) {
    const nextDismissedActionIds = dismissedActionIds.includes(actionId) ? dismissedActionIds : [...dismissedActionIds, actionId];
    const nextAction = actionQueue.find((item) => item.id !== actionId && item.filterIds.includes(activeFilter) && !nextDismissedActionIds.includes(item.id));

    setDismissedActionIds(nextDismissedActionIds);
    if (selectedActionId === actionId && nextAction) setSelectedActionId(nextAction.id);
  }

  return (
    <main className="relative grid min-h-screen grid-cols-[260px_minmax(0,1fr)_360px] overflow-hidden bg-[#05080f] text-slate-100 max-[1450px]:grid-cols-[236px_minmax(0,1fr)] max-[820px]:block">
      <AmbientBackground />
      <Sidebar activePage={activePage} isCopilotOpen={isCopilotOpen} onCopilotToggle={() => setIsCopilotOpen((value) => !value)} onPageChange={setActivePage} />
      <section className="relative z-10 flex h-screen min-w-0 flex-col overflow-hidden max-[820px]:h-auto">
        <TopBar activeItem={selectedNavItem} />
        <AnimatePresence mode="wait">
          <motion.div key={activePage} className="flex-1 overflow-auto p-7 max-[820px]:p-4" variants={fadeSlide} initial="initial" animate="animate" exit="exit" transition={{ duration: 0.22, ease: "easeOut" }}>
            {activePage === "command" ? (
              <CommandPage
                activeFilter={activeFilter}
                selectedAction={selectedAction}
                visibleActions={visibleActions}
                onActionDismiss={handleActionDismiss}
                onActionSelect={setSelectedActionId}
                onFilterChange={handleFilterChange}
                onOpenPlan={() => setModal("plan")}
                onPageChange={setActivePage}
              />
            ) : null}
            {activePage === "jobs" ? <JobsPage selectedJob={selectedJob} onJobSelect={setSelectedJobId} onOpenPlan={() => setModal("plan")} /> : null}
            {activePage === "quotes" ? <QuotesPage selectedQuote={selectedQuote} onQuoteSelect={setSelectedQuoteId} onOpenSimulator={() => setModal("simulator")} /> : null}
            {activePage === "inventory" ? <InventoryPage selectedItem={selectedInventory} onItemSelect={setSelectedInventoryId} onBuy={() => setModal("buy")} /> : null}
            {activePage === "leads" ? <LeadsPage /> : null}
            {activePage !== "command" && activePage !== "jobs" && activePage !== "quotes" && activePage !== "inventory" && activePage !== "leads" ? <PlaceholderPage page={selectedNavItem} /> : null}
          </motion.div>
        </AnimatePresence>
      </section>
      <RightRail selectedAction={selectedAction} selectedJob={selectedJob} selectedQuote={selectedQuote} selectedInventory={selectedInventory} activePage={activePage} onOpenSimulator={() => setModal("simulator")} />
      <AnimatePresence>{isCopilotOpen ? <CopilotPanel action={selectedAction} onClose={() => setIsCopilotOpen(false)} /> : null}</AnimatePresence>
      <AnimatePresence>
        {modal === "plan" ? <ActionPlanModal action={selectedAction} job={selectedJob} onClose={() => setModal(null)} /> : null}
        {modal === "buy" ? <PurchaseModal item={selectedInventory} onClose={() => setModal(null)} /> : null}
        {modal === "simulator" ? <SimulatorModal quote={selectedQuote} onClose={() => setModal(null)} /> : null}
      </AnimatePresence>
    </main>
  );
}

function AmbientBackground() {
  return (
    <>
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_78%_12%,rgba(74,125,255,0.2),transparent_25%),radial-gradient(circle_at_24%_92%,rgba(18,216,232,0.14),transparent_28%),linear-gradient(180deg,#05080f_0%,#071827_48%,#02070d_100%)]" />
      <div className="pointer-events-none fixed inset-0 bg-[linear-gradient(rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:32px_32px] opacity-20" />
    </>
  );
}

function Sidebar({ activePage, isCopilotOpen, onCopilotToggle, onPageChange }: { activePage: PageId; isCopilotOpen: boolean; onCopilotToggle: () => void; onPageChange: (page: PageId) => void }) {
  return (
    <aside className="relative z-10 flex min-h-screen flex-col border-r border-white/10 bg-slate-950/75 px-4 py-5 backdrop-blur-xl max-[820px]:min-h-0">
      <div className="mb-8 flex items-center gap-3 text-xl font-bold tracking-tight text-stone-100">
        <span className="grid h-10 w-10 place-items-center rounded-xl bg-cyan-400/10 text-cyan-300 ring-1 ring-cyan-400/30 shadow-[0_0_24px_rgba(18,216,232,0.16)]"><WandSparkles className="h-5 w-5" /></span>
        QuietPilot
      </div>
      <nav className="space-y-7" aria-label="QuietPilot navigation">
        {nav.map((group) => (
          <div key={group.label}>
            <p className="mb-2 px-2 text-[11px] font-semibold uppercase tracking-widest text-slate-500">{group.label}</p>
            <div className="space-y-1">
              {group.items.map((item) => {
                const Icon = item.icon;
                const active = activePage === item.id;
                return (
                  <Button key={item.id} variant="ghost" className={`relative h-11 w-full justify-start overflow-hidden rounded-xl px-3 text-sm ${active ? "border border-cyan-400/30 bg-cyan-500/15 text-white shadow-[0_0_24px_rgba(18,216,232,0.18)]" : "text-slate-400 hover:bg-white/5 hover:text-white"}`} aria-current={active ? "page" : undefined} onClick={() => onPageChange(item.id)}>
                    {active ? <motion.span className="absolute inset-0 bg-gradient-to-r from-cyan-400/15 to-blue-500/10" layoutId="nav-active" transition={spring} /> : null}
                    <span className="relative flex w-full items-center gap-3"><Icon className="h-4 w-4 text-cyan-300" />{item.label}{item.badge ? <Badge className="ml-auto bg-cyan-400/15 text-cyan-100">{item.badge}</Badge> : null}</span>
                  </Button>
                );
              })}
            </div>
          </div>
        ))}
      </nav>
      <motion.button className="mt-auto grid grid-cols-[36px_1fr_auto] items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.035] p-4 text-left text-slate-100" type="button" whileHover={{ y: -3 }} whileTap={{ scale: 0.98 }} onClick={onCopilotToggle}>
        <span className="grid h-9 w-9 place-items-center rounded-full bg-cyan-400/10 text-cyan-300 ring-1 ring-cyan-400/30"><Sparkles className="h-4 w-4" /></span>
        <span><strong className="block text-sm">QuietPilot AI</strong><small className="mt-1 block text-xs text-slate-400">{isCopilotOpen ? "Copilot panel open" : "Your AI operations copilot."}</small></span>
        <Badge variant="outline" className="border-white/10 text-[10px] text-slate-400">BETA</Badge>
      </motion.button>
      <div className="mt-5 flex items-center gap-3 border-t border-white/10 pt-5">
        <span className="grid h-10 w-10 place-items-center rounded-full bg-cyan-400/10 font-bold text-cyan-100 ring-1 ring-cyan-400/30">OM</span>
        <div><strong className="block text-sm">Operator Mode</strong><small className="block text-xs text-slate-400">Acme Services LLC</small></div>
        <ChevronDown className="ml-auto h-4 w-4 text-slate-500" />
      </div>
    </aside>
  );
}

function TopBar({ activeItem }: { activeItem?: NavItem }) {
  const Icon = activeItem?.icon ?? Home;
  return (
    <header className="flex min-h-[76px] items-center gap-4 border-b border-white/10 bg-slate-950/50 px-7 backdrop-blur-xl max-[820px]:flex-wrap max-[820px]:px-4 max-[820px]:py-4">
      <div className="flex min-w-44 items-center gap-2 text-sm"><span className="text-cyan-300">Work</span><ChevronRight className="h-3.5 w-3.5 text-slate-600" /><strong className="text-slate-300">{activeItem?.label ?? "Command Center"}</strong></div>
      <label className="flex h-10 w-[min(360px,34vw)] items-center gap-2 rounded-lg border border-white/10 bg-white/[0.035] px-3 text-slate-500 max-[820px]:order-3 max-[820px]:w-full">
        <Search className="h-4 w-4" /><Input className="h-8 border-0 bg-transparent px-0 text-slate-200 shadow-none focus-visible:ring-0" placeholder="Search anything..." /><kbd className="rounded border border-white/10 px-1.5 text-[10px]">⌘ K</kbd>
      </label>
      <div className="ml-auto flex items-center gap-2">
        <Button variant="outline" className="border-white/10 bg-white/[0.035] text-slate-200 max-[1180px]:hidden"><CalendarDays className="mr-2 h-4 w-4" />May 12 - May 18</Button>
        <Button variant="outline" className="border-white/10 bg-white/[0.035] text-slate-200 max-[1180px]:hidden"><Filter className="mr-2 h-4 w-4" />Filters</Button>
        <Button className="bg-cyan-500/15 text-cyan-50 ring-1 ring-cyan-400/40 hover:bg-cyan-500/25"><Icon className="mr-2 h-4 w-4" />New Event</Button>
      </div>
    </header>
  );
}

function ChampionIcon({ champion, size = "md" }: { champion: CombatChampion; size?: "sm" | "md" | "lg" }) {
  const sizeClass = size === "lg" ? "h-14 w-14 text-base" : size === "sm" ? "h-9 w-9 text-xs" : "h-11 w-11 text-sm";

  return (
    <span
      aria-hidden="true"
      className={`relative grid ${sizeClass} shrink-0 place-items-center overflow-hidden rounded-full bg-gradient-to-br ${champion.iconClassName} font-black text-white ring-1 shadow-[0_0_20px_rgba(18,216,232,0.14)]`}
    >
      <span className="absolute inset-0 grid place-items-center">{champion.iconInitials}</span>
      <img
        src={champion.iconUrl}
        alt=""
        className="relative h-full w-full object-cover"
        draggable={false}
        loading="lazy"
      />
      <span className="pointer-events-none absolute inset-0 rounded-full ring-1 ring-inset ring-white/20" />
    </span>
  );
}

function CombatSimulatorPanel() {
  const [championId, setChampionId] = useState(combatChampions[0].id);
  const [presetId, setPresetId] = useState<CombatPresetId>("default");
  const [level, setLevel] = useState<CombatLevel>(11);
  const [targetId, setTargetId] = useState(combatTargets[0].id);
  const [scenario, setScenario] = useState<CombatScenario>("all_in");
  const [intentId, setIntentId] = useState<CombatIntentId>("dps");
  const [buildSlots, setBuildSlots] = useState<CombatBuildSlot>(3);
  const [sortId, setSortId] = useState<CombatBuildSortId>("score");
  const [itemTagFilters, setItemTagFilters] = useState<CombatItemFilterId[]>([]);
  const [targetLab, setTargetLab] = useState({ hp: 0, armor: 0, mr: 0, tempo: 0 });
  const [selectedProcLabel, setSelectedProcLabel] = useState("On-hit");
  const [challengerKey, setChallengerKey] = useState("");
  const [lensId, setLensId] = useState<CombatLensId>("formula");

  const champion = useMemo(() => combatChampions.find((item) => item.id === championId) ?? combatChampions[0], [championId]);
  const target = useMemo(() => combatTargets.find((item) => item.id === targetId) ?? combatTargets[0], [targetId]);
  const calculationOptions = useMemo(() => ({
    hpAdjustment: targetLab.hp,
    armorAdjustment: targetLab.armor,
    mrAdjustment: targetLab.mr,
    extraAutos: targetLab.tempo,
    poolSize: buildSlots,
    itemTagFilters,
  }), [buildSlots, itemTagFilters, targetLab]);
  const builds = useMemo(() => recommendedCombatBuilds(champion, level, target, scenario, calculationOptions, intentId), [champion, level, target, scenario, calculationOptions, intentId]);
  const rankedBuilds = useMemo(() => sortCombatBuilds(builds, sortId, intentId), [builds, intentId, sortId]);
  const best = rankedBuilds[0];
  const runnerUp = rankedBuilds[1];
  const intent = combatIntents.find((item) => item.id === intentId) ?? combatIntents[1];
  const selectedProc = best ? (best.procBreakdown.find((proc) => proc.label === selectedProcLabel) ?? dominantProc(best)) : undefined;
  const counterSignal = best && selectedProc ? buildCounterSignal(best, target, selectedProc.label) : null;
  const activeChallengerOptions = best ? rankedBuilds.filter((result) => combatBuildKey(result) !== combatBuildKey(best)) : [];
  const activeChallenger = activeChallengerOptions.find((result) => combatBuildKey(result) === challengerKey) ?? activeChallengerOptions[0];
  const insights = useMemo(() => best ? buildCombatInsights(best, runnerUp) : [], [best, runnerUp]);
  const timeline = useMemo(() => best ? buildDamageTimeline(best) : [], [best]);
  const advice = useMemo(() => best ? buildCounterAdvice(best, target, scenario) : null, [best, target, scenario]);
  const lensInsight = useMemo(() => best ? buildLensInsight(lensId, best, activeChallenger ?? runnerUp, intent, advice, targetLab) : null, [activeChallenger, advice, best, intent, lensId, runnerUp, targetLab]);

  useEffect(() => {
    if (presetId === "custom") return;
    const preset = combatPresets.find((item) => item.id === presetId) ?? combatPresets[0];
    setLevel(preset.level);
    setTargetId(preset.targetId);
    setScenario(preset.scenario);
    setIntentId(preset.intentId);
    setBuildSlots(preset.buildSlots);
    setItemTagFilters(preset.itemTagFilters);
    setTargetLab({
      hp: preset.targetLab?.hp ?? 0,
      armor: preset.targetLab?.armor ?? 0,
      mr: preset.targetLab?.mr ?? 0,
      tempo: preset.targetLab?.tempo ?? 0,
    });
  }, [presetId]);

  useEffect(() => {
    if (!best) return;
    if (!best.procBreakdown.some((proc) => proc.label === selectedProcLabel)) {
      setSelectedProcLabel(best.procBreakdown[0]?.label ?? "On-hit");
    }
  }, [best, selectedProcLabel]);

  useEffect(() => {
    if (activeChallengerOptions.length === 0) {
      if (challengerKey) setChallengerKey("");
      return;
    }
    if (!activeChallengerOptions.some((result) => combatBuildKey(result) === challengerKey)) {
      setChallengerKey(combatBuildKey(activeChallengerOptions[0]));
    }
  }, [activeChallengerOptions, challengerKey]);

  function markPresetCustom() {
    setPresetId((current) => current === "custom" ? current : "custom");
  }

  function updateTargetLab(key: "hp" | "armor" | "mr" | "tempo", value: number) {
    markPresetCustom();
    setTargetLab((current) => ({ ...current, [key]: value }));
  }

  function toggleItemFilter(filterId: CombatItemFilterId) {
    markPresetCustom();
    setItemTagFilters((current) => current.includes(filterId)
      ? current.filter((value) => value !== filterId)
      : [...current, filterId]);
  }

  return (
    <Panel title="ADC Combat Simulator" icon={<WandSparkles className="h-4 w-4 text-violet-300" />} action="Formula-driven preview">
      <CardContent className="space-y-4 p-4 pt-0">
        <div className="grid grid-cols-4 gap-3 max-[1180px]:grid-cols-2 max-[640px]:grid-cols-1">
          <label className="space-y-1 text-xs font-semibold uppercase tracking-wide text-slate-500">
            Preset
            <select className="h-10 w-full rounded-lg border border-white/10 bg-slate-950 px-3 text-sm normal-case text-slate-100 outline-none focus:border-cyan-400/50" value={presetId} onChange={(event) => setPresetId(event.target.value as CombatPresetId)}>
              {combatPresets.map((item) => <option key={item.id} value={item.id}>{item.label}</option>)}
              <option value="custom">Custom setup</option>
            </select>
          </label>
          <label className="space-y-1 text-xs font-semibold uppercase tracking-wide text-slate-500">
            Champion
            <select className="h-10 w-full rounded-lg border border-white/10 bg-slate-950 px-3 text-sm normal-case text-slate-100 outline-none focus:border-cyan-400/50" value={championId} onChange={(event) => setChampionId(event.target.value)}>
              {combatChampions.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}
            </select>
          </label>
          <label className="space-y-1 text-xs font-semibold uppercase tracking-wide text-slate-500">
            Level
            <select className="h-10 w-full rounded-lg border border-white/10 bg-slate-950 px-3 text-sm normal-case text-slate-100 outline-none focus:border-cyan-400/50" value={level} onChange={(event) => { markPresetCustom(); setLevel(Number(event.target.value) as CombatLevel); }}>
              <option value={3}>3 - lane trade</option>
              <option value={11}>11 - two/three item spike</option>
              <option value={16}>16 - late fight</option>
            </select>
          </label>
          <label className="space-y-1 text-xs font-semibold uppercase tracking-wide text-slate-500">
            Target
            <select className="h-10 w-full rounded-lg border border-white/10 bg-slate-950 px-3 text-sm normal-case text-slate-100 outline-none focus:border-cyan-400/50" value={targetId} onChange={(event) => { markPresetCustom(); setTargetId(event.target.value); }}>
              {combatTargets.map((item) => <option key={item.id} value={item.id}>{item.label}</option>)}
            </select>
          </label>
          <label className="space-y-1 text-xs font-semibold uppercase tracking-wide text-slate-500">
            Scenario
            <select className="h-10 w-full rounded-lg border border-white/10 bg-slate-950 px-3 text-sm normal-case text-slate-100 outline-none focus:border-cyan-400/50" value={scenario} onChange={(event) => { markPresetCustom(); setScenario(event.target.value as CombatScenario); }}>
              <option value="short_trade">Short trade</option>
              <option value="all_in">All-in combo</option>
              <option value="anti_tank">Anti-tank extended fight</option>
            </select>
          </label>
        </div>

        <div className="grid grid-cols-3 gap-3 max-[1180px]:grid-cols-2 max-[640px]:grid-cols-1">
          <label className="space-y-1 text-xs font-semibold uppercase tracking-wide text-slate-500">
            Build slots
            <select className="h-10 w-full rounded-lg border border-white/10 bg-slate-950 px-3 text-sm normal-case text-slate-100 outline-none focus:border-cyan-400/50" value={buildSlots} onChange={(event) => { markPresetCustom(); setBuildSlots(Number(event.target.value) as CombatBuildSlot); }}>
              <option value={1}>1 item</option>
              <option value={2}>2 items</option>
              <option value={3}>3 items</option>
              <option value={4}>4 items</option>
              <option value={5}>5 items</option>
            </select>
          </label>
          <label className="space-y-1 text-xs font-semibold uppercase tracking-wide text-slate-500">
            Sort builds
            <select className="h-10 w-full rounded-lg border border-white/10 bg-slate-950 px-3 text-sm normal-case text-slate-100 outline-none focus:border-cyan-400/50" value={sortId} onChange={(event) => setSortId(event.target.value as CombatBuildSortId)}>
              {combatSortModes.map((mode) => <option key={mode.id} value={mode.id}>{mode.label}</option>)}
            </select>
          </label>
          <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
            <p className="text-xs font-bold uppercase tracking-wide text-slate-500">Item filters</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {combatItemFilters.map((filter) => {
                const active = itemTagFilters.includes(filter.id);
                return (
                  <button
                    key={filter.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => toggleItemFilter(filter.id)}
                    className={`rounded-full border px-2 py-1 text-[11px] font-semibold transition ${active ? "border-cyan-300/45 bg-cyan-300/10 text-cyan-100" : "border-white/10 bg-white/[0.03] text-slate-400 hover:border-cyan-300/25"}`}
                  >
                    {filter.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/[0.025] p-3">
          <div className="mb-3 flex items-center justify-between gap-3">
            <p className="text-xs font-bold uppercase tracking-wide text-slate-500">Champion Icons</p>
            <span className="text-xs text-slate-400">{champion.style}</span>
          </div>
          <div role="group" aria-label="Champion icons" className="grid grid-cols-5 gap-2 max-[900px]:grid-cols-3 max-[640px]:grid-cols-2">
            {combatChampions.map((item) => {
              const active = item.id === championId;

              return (
                <button
                  key={item.id}
                  type="button"
                  aria-label={`Select ${item.name}`}
                  aria-pressed={active}
                  onClick={() => setChampionId(item.id)}
                  className={`flex min-h-[84px] items-center gap-3 rounded-xl border p-2 text-left transition ${active ? "border-cyan-400/50 bg-cyan-500/10 text-white shadow-[0_0_20px_rgba(18,216,232,0.14)]" : "border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/20 hover:bg-white/[0.055]"}`}
                >
                  <ChampionIcon champion={item} size="md" />
                  <span className="min-w-0">
                    <strong className="block truncate text-sm">{item.name}</strong>
                    <small className="block truncate text-xs text-slate-500">{item.style}</small>
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {best ? (
          <section aria-label="Combat intel deck" className="rounded-2xl border border-cyan-300/15 bg-cyan-500/[0.035] p-4">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="text-xs font-bold uppercase tracking-wide text-cyan-200">Intel Deck</p>
                <h3 className="mt-1 text-lg font-semibold text-slate-100">Interactive combat intelligence</h3>
              </div>
              <Badge className="border-cyan-400/30 bg-cyan-400/10 text-cyan-200">Intent score {Math.round(scoreCombatIntent(best, intentId))}</Badge>
            </div>

            <div className="mt-4 grid grid-cols-[1.25fr_0.9fr] gap-3 max-[1180px]:grid-cols-1">
              <div className="rounded-xl border border-white/10 bg-slate-950/45 p-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-xs font-bold uppercase tracking-wide text-cyan-200">Intent Chips</p>
                  <span className="text-xs text-slate-400">{intent.weight}</span>
                </div>
                <div role="group" aria-label="Intel intent" className="mt-3 grid grid-cols-5 gap-2 max-[900px]:grid-cols-2">
                  {combatIntents.map((item) => {
                    const active = item.id === intentId;

                    return (
                      <button
                        key={item.id}
                        type="button"
                        aria-label={`Select ${item.label} intent`}
                        aria-pressed={active}
                        onClick={() => setIntentId(item.id)}
                        className={`min-h-[82px] rounded-lg border px-3 py-2 text-left transition ${active ? "border-cyan-300/50 bg-cyan-300/10 text-white shadow-[0_0_18px_rgba(103,232,249,0.14)]" : "border-white/10 bg-white/[0.03] text-slate-300 hover:border-cyan-300/25 hover:bg-cyan-300/[0.06]"}`}
                      >
                        <strong className="block text-sm">{item.label}</strong>
                        <span className="mt-1 block text-[11px] leading-4 text-slate-500">{item.weight}</span>
                      </button>
                    );
                  })}
                </div>
                <p className="mt-3 text-sm leading-6 text-slate-400">{intent.copy}</p>
              </div>

              <div className="rounded-xl border border-white/10 bg-slate-950/45 p-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-xs font-bold uppercase tracking-wide text-cyan-200">What-If Target Lab</p>
                  <button type="button" className="text-xs font-semibold text-cyan-200 hover:text-cyan-100" onClick={() => setTargetLab({ hp: 0, armor: 0, mr: 0, tempo: 0 })}>
                    Reset lab
                  </button>
                </div>
                <div className="mt-3 grid gap-3">
                  <label className="grid gap-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
                    <span className="flex items-center justify-between gap-3"><span>Target HP swing</span><strong className="normal-case text-slate-100">{formatAdjustment(targetLab.hp, "HP")}</strong></span>
                    <input className="accent-cyan-300" type="range" min={-500} max={900} step={100} value={targetLab.hp} onChange={(event) => updateTargetLab("hp", Number(event.target.value))} />
                  </label>
                  <label className="grid gap-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
                    <span className="flex items-center justify-between gap-3"><span>Armor swing</span><strong className="normal-case text-slate-100">{formatAdjustment(targetLab.armor, "armor")}</strong></span>
                    <input className="accent-amber-300" type="range" min={-40} max={80} step={10} value={targetLab.armor} onChange={(event) => updateTargetLab("armor", Number(event.target.value))} />
                  </label>
                  <label className="grid gap-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
                    <span className="flex items-center justify-between gap-3"><span>MR swing</span><strong className="normal-case text-slate-100">{formatAdjustment(targetLab.mr, "MR")}</strong></span>
                    <input className="accent-blue-300" type="range" min={-40} max={80} step={10} value={targetLab.mr} onChange={(event) => updateTargetLab("mr", Number(event.target.value))} />
                  </label>
                  <label className="grid gap-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
                    <span className="flex items-center justify-between gap-3"><span>Tempo autos</span><strong className="normal-case text-slate-100">{formatAutos(targetLab.tempo)}</strong></span>
                    <input className="accent-violet-300" type="range" min={-2} max={3} step={1} value={targetLab.tempo} onChange={(event) => updateTargetLab("tempo", Number(event.target.value))} />
                  </label>
                </div>
              </div>
            </div>

            <div className="mt-3 grid grid-cols-3 gap-3 max-[1180px]:grid-cols-1">
              <div className="rounded-xl border border-white/10 bg-slate-950/45 p-3">
                <p className="text-xs font-bold uppercase tracking-wide text-cyan-200">Counter Intel Matrix</p>
                <div className="mt-3 grid gap-2">
                  {best.procBreakdown.map((proc) => {
                    const active = selectedProc?.label === proc.label;

                    return (
                      <button
                        key={proc.label}
                        type="button"
                        aria-label={`Inspect ${proc.label}`}
                        aria-pressed={active}
                        onClick={() => setSelectedProcLabel(proc.label)}
                        className={`grid grid-cols-[1fr_58px] items-center gap-2 rounded-lg border px-3 py-2 text-left text-sm transition ${active ? "border-cyan-300/45 bg-cyan-300/10 text-white" : "border-white/10 bg-white/[0.03] text-slate-300 hover:border-cyan-300/25"}`}
                      >
                        <span>{proc.label}</span>
                        <strong className="text-right text-cyan-200">{proc.value}</strong>
                      </button>
                    );
                  })}
                </div>
                {counterSignal ? (
                  <div className="mt-3 rounded-lg border border-cyan-300/15 bg-cyan-300/[0.055] p-3">
                    <span className="text-[11px] font-bold uppercase tracking-wide text-cyan-200">Selected signal</span>
                    <strong className="mt-1 block text-sm text-slate-100">{counterSignal.title}</strong>
                    <p className="mt-1 text-xs leading-5 text-slate-400">{selectedProc?.label}: {counterSignal.copy}</p>
                    <div className="mt-2 flex flex-wrap items-center gap-2">
                      <Badge className="bg-cyan-300/10 text-cyan-100">{counterSignal.share}% share</Badge>
                      <Badge className="bg-violet-300/10 text-violet-100">{counterSignal.pivot}</Badge>
                    </div>
                  </div>
                ) : null}
              </div>

              <div className="rounded-xl border border-white/10 bg-slate-950/45 p-3">
                <p className="text-xs font-bold uppercase tracking-wide text-cyan-200">Build Duel Arena</p>
                <label className="mt-3 block text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Challenger build
                    <select className="mt-2 h-10 w-full rounded-lg border border-white/10 bg-slate-950 px-3 text-sm normal-case text-slate-100 outline-none focus:border-cyan-400/50" value={activeChallenger ? combatBuildKey(activeChallenger) : ""} onChange={(event) => setChallengerKey(event.target.value)}>
                      {activeChallengerOptions.map((result) => (
                        <option key={combatBuildKey(result)} value={combatBuildKey(result)}>
                          #{rankedBuilds.findIndex((item) => combatBuildKey(item) === combatBuildKey(result)) + 1} · Score {result.score}
                        </option>
                      ))}
                    </select>
                  </label>
                {activeChallenger ? (
                  <div className="mt-3 grid gap-2">
                    <div className="grid grid-cols-2 gap-2">
                      <MiniStat label="Leader" value={`${best.score}`} tone="cyan" />
                      <MiniStat label="Challenger" value={`${activeChallenger.score}`} tone="violet" />
                    </div>
                    <div className="rounded-lg border border-white/10 bg-white/[0.03] p-3 text-xs leading-5 text-slate-400">
                      <strong className="block text-sm text-slate-100">{activeChallenger.items.map((item) => item.name).join(" → ")}</strong>
                      <span className="mt-2 block">Damage {signedDelta(best.mitigatedDamage, activeChallenger.mitigatedDamage)} · DPS {signedDelta(best.dps, activeChallenger.dps)} · Score {signedDelta(best.score, activeChallenger.score)}</span>
                    </div>
                  </div>
                ) : null}
              </div>

              <div className="rounded-xl border border-white/10 bg-slate-950/45 p-3">
                <p className="text-xs font-bold uppercase tracking-wide text-cyan-200">Explainability Lens</p>
                <div role="group" aria-label="Explainability lens" className="mt-3 grid grid-cols-2 gap-2">
                  {combatLenses.map((lens) => {
                    const active = lens.id === lensId;

                    return (
                      <button
                        key={lens.id}
                        type="button"
                        aria-label={`Show ${lens.label} lens`}
                        aria-pressed={active}
                        onClick={() => setLensId(lens.id)}
                        className={`rounded-lg border px-3 py-2 text-left text-xs font-semibold transition ${active ? "border-violet-300/45 bg-violet-300/10 text-violet-100" : "border-white/10 bg-white/[0.03] text-slate-300 hover:border-violet-300/25"}`}
                      >
                        {lens.label}
                      </button>
                    );
                  })}
                </div>
                {lensInsight ? (
                  <div className="mt-3 rounded-lg border border-violet-300/15 bg-violet-300/[0.055] p-3">
                    <span className="text-[11px] font-bold uppercase tracking-wide text-violet-200">{lensInsight.metricLabel}</span>
                    <strong className="mt-1 block text-2xl text-slate-100">{lensInsight.metricValue}</strong>
                    <h4 className="mt-3 text-sm font-semibold text-slate-100">{lensInsight.title}</h4>
                    <p className="mt-1 text-xs leading-5 text-slate-400">{lensInsight.copy}</p>
                  </div>
                ) : null}
              </div>
            </div>
          </section>
        ) : null}

        {best ? (
          <div className="grid grid-cols-[1fr_340px] gap-4 max-[1180px]:grid-cols-1">
            <div className="rounded-2xl border border-violet-400/20 bg-violet-500/[0.055] p-4">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="flex min-w-0 items-start gap-3">
                  <ChampionIcon champion={champion} size="lg" />
                  <div className="min-w-0">
                    <p className="text-xs font-bold uppercase tracking-wide text-violet-300">Best simulated pattern</p>
                    <h3 className="mt-1 text-xl font-semibold text-stone-100">{champion.name} · {champion.combo[level].label}</h3>
                    <p className="mt-1 text-sm text-slate-400">{best.items.map((item) => item.name).join(" → ")}</p>
                  </div>
                </div>
                <Badge className="border-cyan-400/30 bg-cyan-400/10 text-cyan-200">Score {best.score}</Badge>
              </div>

              <div className="mt-4 grid grid-cols-5 gap-2 max-[900px]:grid-cols-2">
                <MiniStat label="Damage" value={`${best.mitigatedDamage}`} tone="cyan" />
                <MiniStat label="DPS" value={`${best.dps}`} tone="emerald" />
                <MiniStat label="Autos" value={`${best.autos}`} tone="amber" />
                <MiniStat label="AD" value={`${best.attackDamage}`} tone="blue" />
                <MiniStat label="AS" value={`${best.attackSpeed}`} tone="violet" />
              </div>

              <div className="mt-4 rounded-xl border border-violet-300/15 bg-slate-950/45 p-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-xs font-bold uppercase tracking-wide text-violet-200">Why this build wins</p>
                  <span className="text-xs text-slate-500">{target.label}</span>
                </div>
                <div className="mt-3 grid grid-cols-3 gap-2 max-[900px]:grid-cols-1">
                  {insights.map((insight) => (
                    <div key={insight.label} className="rounded-lg border border-white/10 bg-white/[0.035] p-3">
                      <span className="text-[11px] font-bold uppercase tracking-wide text-slate-500">{insight.label}</span>
                      <strong className="mt-1 block text-sm text-slate-100">{insight.title}</strong>
                      <p className="mt-1 text-xs leading-5 text-slate-400">{insight.copy}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-4 rounded-xl border border-cyan-300/15 bg-cyan-500/[0.045] p-3">
                <p className="text-xs font-bold uppercase tracking-wide text-cyan-200">Damage timeline</p>
                <div className="mt-3 grid gap-2">
                  {timeline.map((step, index) => (
                    <div key={step.label} className="grid grid-cols-[34px_132px_minmax(0,1fr)_56px] items-center gap-3 text-sm max-[640px]:grid-cols-[30px_1fr_48px]">
                      <span className="grid h-7 w-7 place-items-center rounded-full border border-cyan-300/25 bg-cyan-300/10 text-xs font-bold text-cyan-100">{index + 1}</span>
                      <span className="text-slate-300 max-[640px]:hidden">{step.label}</span>
                      <div className="h-2 overflow-hidden rounded-full bg-slate-800">
                        <div className="h-full rounded-full bg-cyan-300 shadow-[0_0_12px_rgba(103,232,249,0.35)]" style={{ width: `${step.share}%` }} />
                      </div>
                      <span className="text-right font-semibold text-slate-100">{step.value}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-4 grid gap-2">
                {best.procBreakdown.map((proc) => (
                  <div key={proc.label} className="grid grid-cols-[140px_1fr_60px] items-center gap-3 text-sm">
                    <span className="text-slate-400">{proc.label}</span>
                    <Progress value={Math.min(100, proc.value / Math.max(best.physicalDamage + best.magicDamage + best.trueDamage, 1) * 100)} className="h-2" />
                    <span className="text-right font-semibold text-slate-200">{proc.value}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-slate-950/50 p-4">
              <p className="text-xs font-bold uppercase tracking-wide text-slate-500">Target model</p>
              <div className="mt-3 grid grid-cols-3 gap-2">
                <MiniStat label="HP" value={`${best.targetHp}`} tone="red" />
                <MiniStat label="Armor" value={`${best.targetArmor}`} tone="amber" />
                <MiniStat label="MR" value={`${best.targetMr}`} tone="cyan" />
              </div>
              <div className="mt-4 rounded-xl border border-white/10 bg-white/[0.035] p-3 text-sm text-slate-400">
                Combines base AD scaling, spell combo templates, item stats, on-hit damage, every-third-auto procs, current-HP effects, armor/MR mitigation, and survivability weighting.
              </div>

              {runnerUp ? (
                <div className="mt-4 rounded-xl border border-blue-300/15 bg-blue-500/[0.045] p-3">
                  <p className="text-xs font-bold uppercase tracking-wide text-blue-200">Build duel</p>
                  <div className="mt-3 grid grid-cols-2 gap-2">
                    <div className="rounded-lg border border-white/10 bg-slate-950/55 p-3">
                      <span className="text-[11px] font-bold uppercase tracking-wide text-slate-500">Leader</span>
                      <strong className="mt-1 block text-sm text-slate-100">Score {best.score}</strong>
                    </div>
                    <div className="rounded-lg border border-white/10 bg-slate-950/55 p-3">
                      <span className="text-[11px] font-bold uppercase tracking-wide text-slate-500">Challenger</span>
                      <strong className="mt-1 block text-sm text-slate-100">Score {runnerUp.score}</strong>
                    </div>
                  </div>
                  <div className="mt-3 grid gap-2 text-sm">
                    <div className="flex justify-between gap-3 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2"><span className="text-slate-400">Damage gap</span><strong className="text-cyan-200">{signedDelta(best.mitigatedDamage, runnerUp.mitigatedDamage)}</strong></div>
                    <div className="flex justify-between gap-3 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2"><span className="text-slate-400">DPS gap</span><strong className="text-emerald-200">{signedDelta(best.dps, runnerUp.dps)}</strong></div>
                    <div className="flex justify-between gap-3 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2"><span className="text-slate-400">Score gap</span><strong className="text-violet-200">{signedDelta(best.score, runnerUp.score)}</strong></div>
                  </div>
                </div>
              ) : null}

              {advice ? (
                <div className="mt-4 rounded-xl border border-amber-300/15 bg-amber-500/[0.045] p-3">
                  <p className="text-xs font-bold uppercase tracking-wide text-amber-200">Counter-build advisor</p>
                  <strong className="mt-2 block text-sm text-slate-100">{advice.title}</strong>
                  <p className="mt-1 text-sm leading-6 text-slate-400">{advice.copy}</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {advice.tags.map((tag) => (
                      <Badge key={tag} className="border-amber-300/20 bg-amber-300/10 text-amber-100">{tag}</Badge>
                    ))}
                  </div>
                </div>
              ) : null}
            </div>
          </div>
        ) : null}

        <div className="overflow-hidden rounded-2xl border border-white/10">
          <div className="grid grid-cols-[42px_1.25fr_110px_110px_110px_110px] gap-3 border-b border-white/10 bg-white/[0.035] px-3 py-2 text-xs font-bold uppercase tracking-wide text-slate-500 max-[900px]:hidden">
            <span>#</span><span>Build</span><span>Damage</span><span>DPS</span><span>Crit</span><span>Score</span>
          </div>
          {builds.map((result, index) => (
            <div key={result.items.map((item) => item.id).join("-")} className="grid grid-cols-[42px_1.25fr_110px_110px_110px_110px] gap-3 border-b border-white/5 px-3 py-3 text-sm last:border-0 max-[900px]:grid-cols-1">
              <span className="font-bold text-violet-300">#{index + 1}</span>
              <div>
                <strong className="text-slate-100">{result.items.map((item) => item.name).join(" → ")}</strong>
                <small className="mt-1 block text-slate-500">{result.items.flatMap((item) => item.tags).slice(0, 5).join(" · ")}</small>
              </div>
              <span>{result.mitigatedDamage}</span>
              <span>{result.dps}</span>
              <span>{result.critChance}%</span>
              <span className="font-semibold text-cyan-200">{result.score}</span>
            </div>
          ))}
        </div>
      </CardContent>
    </Panel>
  );
}


function CommandPage({ activeFilter, selectedAction, visibleActions, onActionDismiss, onActionSelect, onFilterChange, onOpenPlan, onPageChange }: { activeFilter: FilterId; selectedAction: ActionItem; visibleActions: ActionItem[]; onActionDismiss: (id: string) => void; onActionSelect: (id: string) => void; onFilterChange: (id: FilterId) => void; onOpenPlan: () => void; onPageChange: (page: PageId) => void }) {
  return (
    <>
      <HeroHeader title="Good morning, Olivia." copy="You have 12 items that need attention today." />
      <FilterDeck activeFilter={activeFilter} onFilterChange={onFilterChange} />
      <FeaturedEvent action={selectedAction} onOpenPlan={onOpenPlan} />
      <section className="grid grid-cols-[minmax(0,1fr)_320px] gap-4 max-[1450px]:grid-cols-1">
        <div className="flex min-w-0 flex-col gap-4">
          <CombatSimulatorPanel />
          <ActionQueue actions={visibleActions} selectedActionId={selectedAction.id} onActionDismiss={onActionDismiss} onActionSelect={onActionSelect} onOpenPlan={onOpenPlan} />
          <KpiGrid />
          <div className="grid grid-cols-[1fr_1.15fr_1fr] gap-4 max-[1180px]:grid-cols-1">
            <RecentInquiries onPageChange={onPageChange} />
            <ScheduleReadiness onPageChange={onPageChange} />
            <OperationsSnapshot onPageChange={onPageChange} />
          </div>
          <WorkflowStages onPageChange={onPageChange} />
        </div>
        <div className="flex flex-col gap-4"><RevenueChart /><ReadinessTrend /></div>
      </section>
    </>
  );
}

function HeroHeader({ title, copy }: { title: string; copy: string }) {
  return (
    <motion.div className="mb-5 flex items-start justify-between gap-4" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={spring}>
      <div><h1 className="text-3xl font-semibold tracking-tight text-stone-100 md:text-4xl">{title}</h1><p className="mt-1 text-sm text-slate-400">{copy}</p></div>
      <Button variant="ghost" className="text-slate-400 hover:text-white"><Bell className="mr-2 h-4 w-4" />Live Ops</Button>
    </motion.div>
  );
}

function FilterDeck({ activeFilter, onFilterChange }: { activeFilter: FilterId; onFilterChange: (filter: FilterId) => void }) {
  return (
    <div className="mb-4 flex flex-wrap gap-2" role="tablist" aria-label="Action filters">
      {filters.map((filter) => (
        <Button key={filter.id} variant="outline" className={`relative overflow-hidden border-white/10 bg-white/[0.04] text-slate-300 hover:border-cyan-400/40 hover:bg-cyan-500/10 hover:text-white ${activeFilter === filter.id ? "border-cyan-400/40 text-white" : ""}`} role="tab" aria-selected={activeFilter === filter.id} onClick={() => onFilterChange(filter.id)}>
          {activeFilter === filter.id ? <motion.span className="absolute inset-0 bg-cyan-400/10" layoutId="filter-active" transition={spring} /> : null}
          <span className="relative">{filter.label}</span><Badge className={`relative ml-2 ${toneBg[filter.tone]} ${toneText[filter.tone]}`}>{filter.count}</Badge>
        </Button>
      ))}
    </div>
  );
}

function FeaturedEvent({ action, onOpenPlan }: { action: ActionItem; onOpenPlan: () => void }) {
  return (
    <motion.div layout className={`mb-4 grid grid-cols-[1fr_360px] overflow-hidden rounded-2xl border ${toneBorder[action.tone]} bg-white/[0.035] shadow-[0_0_50px_rgba(18,216,232,0.06)] max-[1180px]:grid-cols-1`}>
      <div className={`flex gap-5 border-l-4 ${toneBorder[action.tone]} p-6`}>
        <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-full ring-1 ${toneBg[action.tone]} ${toneText[action.tone]} ${toneBorder[action.tone]}`}><AlertTriangle className="h-6 w-6" /></span>
        <div><div className={`text-xs font-bold uppercase tracking-wide ${toneText[action.tone]}`}>{action.severity} Event</div><h2 className="mt-2 text-2xl font-semibold text-stone-100">{action.title.replace("Job Blocked: ", "")}</h2><p className="mt-1 text-sm text-slate-400">{action.copy}</p><div className="mt-5 flex flex-wrap gap-2"><BadgeLike icon={<CalendarDays className="h-3 w-3" />} label="May 16, 2026" /><BadgeLike label={action.impact} tone="emerald" /><BadgeLike label="Priority: High" tone={action.tone} /></div></div>
      </div>
      <div className="border-l border-white/10 p-6 max-[1180px]:border-l-0 max-[1180px]:border-t">
        <div className="text-xs font-bold uppercase tracking-widest text-slate-500">Readiness after action</div><div className="mt-1 text-4xl font-semibold text-stone-100">{action.readiness}%</div><p className="text-sm text-slate-400">{Math.max(1, Math.round(action.readiness / 25))} of 5 gaps resolved</p><Progress className="mt-4" value={action.readiness} /><Button className="mt-5 w-full bg-cyan-500/15 text-cyan-50 ring-1 ring-cyan-400/40 hover:bg-cyan-500/25" onClick={onOpenPlan}>{action.action}<ArrowRight className="ml-2 h-4 w-4" /></Button>
      </div>
    </motion.div>
  );
}

function BadgeLike({ label, icon, tone = "cyan" }: { label: string; icon?: React.ReactNode; tone?: Tone }) {
  return <Badge variant="outline" className={`border-white/10 bg-white/5 ${toneText[tone]}`}>{icon}{label}</Badge>;
}

function ActionQueue({ actions, selectedActionId, onActionDismiss, onActionSelect, onOpenPlan }: { actions: ActionItem[]; selectedActionId: string; onActionDismiss: (id: string) => void; onActionSelect: (id: string) => void; onOpenPlan: () => void }) {
  return (
    <Panel title="Action Queue" icon={<Sparkles className="h-4 w-4 text-cyan-300" />} action="View all actions">
      <CardContent className="space-y-2 p-3 pt-0"><AnimatePresence mode="popLayout">{actions.map((item) => (
        <motion.div key={item.id} data-action-id={item.id} className={`grid w-full grid-cols-[120px_minmax(0,1fr)_92px_215px] items-center gap-3 rounded-xl border border-white/5 bg-slate-950/50 px-3 py-2.5 transition max-[1180px]:grid-cols-[100px_1fr] ${selectedActionId === item.id ? "border-cyan-400/40 bg-cyan-500/10" : ""}`} layout initial={{ opacity: 0, x: -14 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 14 }}>
          <button className="text-left" type="button" onClick={() => onActionSelect(item.id)} aria-pressed={selectedActionId === item.id} aria-label={`Select ${item.title}`}>
            <Badge className={`${toneBorder[item.tone]} ${toneBg[item.tone]} ${toneText[item.tone]}`}>{item.severity}</Badge>
          </button>
          <button className="min-w-0 text-left" type="button" onClick={() => onActionSelect(item.id)} aria-pressed={selectedActionId === item.id}>
            <strong className="block text-sm text-slate-100">{item.title}</strong>
            <small className="block truncate text-xs text-slate-500">{item.copy}</small>
          </button>
          <button className={`text-left text-xs ${item.time.includes("overdue") ? "text-red-300" : "text-slate-500"}`} type="button" onClick={() => onActionSelect(item.id)} aria-pressed={selectedActionId === item.id}>
            <time>{item.time}</time>
          </button>
          <span className="flex justify-end gap-2 max-[1180px]:col-start-2 max-[1180px]:justify-start">
            <Button size="sm" className="h-8 bg-cyan-500/10 text-cyan-100 ring-1 ring-cyan-400/30 hover:bg-cyan-500/20" onClick={onOpenPlan}>{item.action}</Button>
            <Button size="sm" variant="outline" className="h-8 border-white/10 bg-white/[0.03] text-slate-300" aria-label={`Dismiss ${item.title}`} onClick={() => onActionDismiss(item.id)}>Dismiss</Button>
          </span>
        </motion.div>
      ))}</AnimatePresence>{actions.length === 0 ? <div className="rounded-xl border border-white/10 bg-slate-950/50 p-4 text-sm text-slate-400">No active actions match this filter.</div> : null}</CardContent>
    </Panel>
  );
}

function KpiGrid() {
  return <section className="grid grid-cols-5 gap-3 max-[1180px]:grid-cols-2 max-[820px]:grid-cols-1">{kpis.map((kpi, index) => { const Icon = kpi.icon; return <motion.div key={kpi.label} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ ...spring, delay: index * 0.045 }} whileHover={{ y: -4 }}><Card className="border-white/10 bg-white/[0.035] text-slate-100"><CardContent className="flex items-center justify-between p-4"><div><div className={`text-xs font-bold uppercase tracking-wide ${toneText[kpi.tone]}`}>{kpi.label}</div><div className="mt-2 text-2xl font-semibold">{kpi.value}</div><div className="mt-1 text-xs text-slate-500">{kpi.note}</div></div><Icon className={`h-8 w-8 ${toneText[kpi.tone]}`} /></CardContent></Card></motion.div>; })}</section>;
}

function RecentInquiries({ onPageChange }: { onPageChange: (page: PageId) => void }) {
  return <Panel title="Recent Inquiries" action="View all leads" onAction={() => onPageChange("leads")}><CardContent className="space-y-4">{inquiries.map((item) => <button key={item.name} className="flex w-full gap-3 text-left" type="button"><span className="mt-1.5 h-2 w-2 rounded-full bg-cyan-300 shadow-[0_0_12px_rgba(18,216,232,0.8)]" /><span className="min-w-0 flex-1"><span className="flex justify-between gap-3"><strong className="font-medium text-slate-100">{item.name}</strong><time className="text-xs text-slate-500">{item.time}</time></span><span className="block text-sm text-slate-400">{item.copy}</span><span className="mt-2 flex flex-wrap gap-1">{item.tags.map((tag) => <Badge key={tag} className="bg-blue-500/10 text-blue-300">{tag}</Badge>)}</span></span></button>)}</CardContent></Panel>;
}

function ScheduleReadiness({ onPageChange }: { onPageChange: (page: PageId) => void }) {
  return <Panel title="Schedule & Readiness" action="View jobs" onAction={() => onPageChange("jobs")}><CardContent><div className="mb-4 grid grid-cols-7 gap-1 text-center text-xs text-slate-500">{["Sun 12", "Mon 13", "Tue 14", "Wed 15", "Thu 16", "Fri 17", "Sat 18"].map((day) => <div key={day} className={`rounded-lg px-2 py-2 ${day.includes("Thu") ? "bg-cyan-500/10 text-cyan-300 ring-1 ring-cyan-400/30" : ""}`}>{day}</div>)}</div><div className="space-y-2">{jobs.slice(0, 3).map((job) => <button key={job.id} className={`grid w-full grid-cols-[64px_1fr_92px_80px_20px] items-center gap-2 rounded-xl border bg-slate-950/60 px-3 py-3 text-left ${toneBorder[job.tone]}`} type="button" onClick={() => onPageChange("jobs")}><time className="text-sm text-slate-400">{job.time.split("•")[1]}</time><span><strong className="block text-slate-100">{job.title}</strong><small className="text-xs text-slate-500">{job.detail}</small></span><Badge className={`${toneBorder[job.tone]} ${toneBg[job.tone]} ${toneText[job.tone]}`}>{job.ready}% Ready</Badge><span className={`text-right text-xs ${toneText[job.tone]}`}>{job.risk}</span><ChevronDown className="h-4 w-4 text-slate-500" /></button>)}</div></CardContent></Panel>;
}

function OperationsSnapshot({ onPageChange }: { onPageChange: (page: PageId) => void }) {
  const [tab, setTab] = useState("staffing");
  return <Panel title="Operations Snapshot"><CardContent><div className="grid grid-cols-4 gap-1 rounded-xl bg-slate-950/70 p-1">{["staffing", "inventory", "setup", "delivery"].map((item) => <Button key={item} variant="ghost" size="sm" className={`capitalize ${tab === item ? "bg-cyan-500/10 text-cyan-200" : "text-slate-400"}`} onClick={() => setTab(item)}>{item}</Button>)}</div><AnimatePresence mode="wait"><motion.div key={tab} className="mt-5 space-y-4" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}>{tab === "staffing" ? <><div className="grid grid-cols-[1fr_70px] gap-4"><div><div className="text-sm text-slate-400">Staffing Coverage</div><div className="mt-1 text-3xl font-semibold">82%</div><div className="text-xs text-slate-500">On 16 of 19 events</div></div><div className="grid h-16 w-16 place-items-center rounded-full bg-emerald-500/10 ring-4 ring-emerald-400/30"><div className="h-8 w-8 rounded-full border-4 border-emerald-300" /></div></div><div className="grid grid-cols-2 gap-2"><MiniStat label="Total Staff" value="48" /><MiniStat label="Short" value="9" tone="red" /></div><Button variant="ghost" className="w-full text-blue-300" onClick={() => onPageChange("staff")}>View staffing plan<ArrowRight className="ml-2 h-4 w-4" /></Button></> : null}{tab === "inventory" ? <><p className="text-sm leading-6 text-slate-400">5 low-stock items need review. Open inventory to buy, substitute, or check vendor ETAs.</p><Button variant="ghost" className="w-full text-blue-300" onClick={() => onPageChange("inventory")}>Open inventory drilldown<ArrowRight className="ml-2 h-4 w-4" /></Button></> : null}{tab === "setup" ? <p className="text-sm leading-6 text-slate-400">2 setup checklists need confirmation before job activation.</p> : null}{tab === "delivery" ? <p className="text-sm leading-6 text-slate-400">All deliveries are currently within routing tolerance.</p> : null}</motion.div></AnimatePresence></CardContent></Panel>;
}

function WorkflowStages({ onPageChange }: { onPageChange: (page: PageId) => void }) {
  return <Card className="border-white/10 bg-white/[0.035] text-slate-100"><CardContent className="flex items-center gap-4 p-4 max-[1180px]:block"><div className="w-44 max-[1180px]:mb-4"><div className="font-semibold">Workflow Stages</div><div className="text-xs text-slate-500">Track deal progress across the lifecycle.</div></div><div className="flex min-w-0 flex-1 items-center gap-2 overflow-auto">{workflowStages.map((stage, index) => { const Icon = stage.icon; return <button key={stage.label} className="flex shrink-0 items-center gap-2 rounded-xl border border-white/10 bg-slate-950/60 px-3 py-2 text-left" type="button" onClick={() => onPageChange(stage.page)}><Icon className="h-4 w-4 text-cyan-300" /><span><span className="block text-xs text-slate-400">{stage.label}</span><strong className="text-xs text-cyan-300">{stage.count}</strong></span>{index < workflowStages.length - 1 ? <ChevronRight className="h-4 w-4 text-slate-600" /> : null}</button>; })}</div></CardContent></Card>;
}

function JobsPage({ selectedJob, onJobSelect, onOpenPlan }: { selectedJob: Job; onJobSelect: (id: string) => void; onOpenPlan: () => void }) {
  return <><HeroHeader title="Jobs Board" copy="Click a job to inspect staffing, payment, inventory, and readiness gaps." /><div className="grid grid-cols-[minmax(0,1fr)_410px] gap-4 max-[1180px]:grid-cols-1"><section className="grid grid-cols-2 gap-4 max-[820px]:grid-cols-1">{jobs.map((job) => <motion.button key={job.id} className={`rounded-2xl border bg-white/[0.035] p-5 text-left ${selectedJob.id === job.id ? "border-cyan-400/50 shadow-[0_0_24px_rgba(18,216,232,0.14)]" : toneBorder[job.tone]}`} type="button" onClick={() => onJobSelect(job.id)} whileHover={{ y: -4 }}><Badge className={`${toneBg[job.tone]} ${toneText[job.tone]}`}>{job.status.replace("-", " ")}</Badge><h3 className="mt-4 text-xl font-semibold text-stone-100">{job.title}</h3><p className="mt-1 text-sm text-slate-400">{job.detail}</p><div className="my-4 flex justify-between gap-3 text-xs text-slate-400"><span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5" />{job.time}</span><span className="flex items-center gap-1"><ShieldAlert className="h-3.5 w-3.5" />{job.risk}</span></div><Progress value={job.ready} /></motion.button>)}</section><DetailPanel title={selectedJob.title} subtitle={`${selectedJob.client} · ${selectedJob.time}`} icon={<BriefcaseBusiness />} tone={selectedJob.tone}><ReadinessBlock value={selectedJob.ready} /><DetailRows rows={[["Staff", selectedJob.staff], ["Inventory", selectedJob.inventory], ["Payment", selectedJob.payment]]} /><div className="space-y-2">{selectedJob.checklist.map((item, index) => <motion.div key={item} className="grid grid-cols-[28px_1fr] items-center gap-2 rounded-xl border border-white/10 bg-slate-950/50 p-3 text-sm" initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: index * 0.045 }}><span className="grid h-7 w-7 place-items-center rounded-full border border-cyan-400/40 text-cyan-100">{index + 1}</span>{item}</motion.div>)}</div><Button className="mt-4 w-full bg-cyan-500/15 text-cyan-50 ring-1 ring-cyan-400/40 hover:bg-cyan-500/25" onClick={onOpenPlan}>Open Action Plan<ArrowRight className="ml-2 h-4 w-4" /></Button></DetailPanel></div></>;
}

function QuotesPage({ selectedQuote, onQuoteSelect, onOpenSimulator }: { selectedQuote: Quote; onQuoteSelect: (id: string) => void; onOpenSimulator: () => void }) {
  const pipelineValue = quotes.reduce((sum, quote) => sum + quote.value, 0);
  return <><HeroHeader title="Quotes" copy="Prioritize viewed, high-value, and blocked quotes before they stall." /><section className="mb-4 grid grid-cols-4 gap-3 max-[820px]:grid-cols-1"><MiniStat label="Pipeline" value={`$${Math.round(pipelineValue / 1000)}k`} tone="cyan" /><MiniStat label="Viewed" value={String(quotes.filter((quote) => quote.status === "viewed").length)} tone="amber" /><MiniStat label="Approved" value={String(quotes.filter((quote) => quote.status === "approved").length)} tone="emerald" /><MiniStat label="Blocked" value={String(quotes.filter((quote) => quote.status === "blocked").length)} tone="red" /></section><div className="grid grid-cols-[minmax(0,1fr)_410px] gap-4 max-[1180px]:grid-cols-1"><section className="space-y-2">{quotes.map((quote) => <motion.button key={quote.id} className={`grid w-full grid-cols-[1fr_100px_90px] items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.035] p-4 text-left ${selectedQuote.id === quote.id ? "border-cyan-400/50 shadow-[0_0_24px_rgba(18,216,232,0.14)]" : ""}`} type="button" onClick={() => onQuoteSelect(quote.id)} whileHover={{ x: 4 }}><span><strong className="block text-slate-100">{quote.event}</strong><small className="text-slate-400">{quote.client} · {quote.package}</small></span><em className="font-bold not-italic text-stone-100">${quote.value.toLocaleString()}</em><BadgeLike label={quote.status} tone={quote.status === "blocked" ? "red" : quote.status === "approved" ? "emerald" : quote.status === "viewed" ? "amber" : "cyan"} /></motion.button>)}</section><DetailPanel title={selectedQuote.event} subtitle={`${selectedQuote.client} · ${selectedQuote.package}`} icon={<FileText />} tone="violet"><div className="my-5"><strong className="text-4xl text-stone-100">${selectedQuote.value.toLocaleString()}</strong><p className="mt-1 text-sm text-slate-400">{selectedQuote.confidence}% close confidence</p><Progress className="mt-3" value={selectedQuote.confidence} /></div><DetailRows rows={[["Status", selectedQuote.status], ["Views", `${selectedQuote.viewed}`], ["Due", selectedQuote.due]]} /><RevenueChart compact /><Button className="mt-4 w-full bg-cyan-500/15 text-cyan-50 ring-1 ring-cyan-400/40 hover:bg-cyan-500/25" onClick={onOpenSimulator}>Open Deal Simulator<ArrowRight className="ml-2 h-4 w-4" /></Button></DetailPanel></div></>;
}

function InventoryPage({ selectedItem, onItemSelect, onBuy }: { selectedItem: InventoryItem; onItemSelect: (id: string) => void; onBuy: () => void }) {
  const atRisk = inventory.filter((item) => item.status !== "healthy");
  const selectedTone = selectedItem.status === "risk" ? "red" : selectedItem.status === "low" ? "amber" : "emerald";
  return <><HeroHeader title="Inventory" copy="Buy supplies, track at-risk stock, and preview substitutions before jobs are blocked." /><section className="mb-4 grid grid-cols-4 gap-3 max-[820px]:grid-cols-1"><MiniStat label="At Risk" value={String(atRisk.length)} tone="red" /><MiniStat label="Healthy" value={String(inventory.filter((item) => item.status === "healthy").length)} tone="emerald" /><MiniStat label="Open POs" value="4" tone="amber" /><MiniStat label="Vendors" value="6" tone="cyan" /></section><div className="grid grid-cols-[minmax(0,1fr)_410px] gap-4 max-[1180px]:grid-cols-1"><section className="grid grid-cols-3 gap-4 max-[1180px]:grid-cols-2 max-[820px]:grid-cols-1">{inventory.map((item) => { const tone = item.status === "risk" ? "red" : item.status === "low" ? "amber" : "emerald"; return <motion.button key={item.id} className={`rounded-2xl border bg-white/[0.035] p-5 text-left ${selectedItem.id === item.id ? "border-cyan-400/50 shadow-[0_0_24px_rgba(18,216,232,0.14)]" : toneBorder[tone]}`} type="button" onClick={() => onItemSelect(item.id)} whileHover={{ y: -4 }}><span className={`grid h-11 w-11 place-items-center rounded-full ${toneBg[tone]} ${toneText[tone]}`}><Package className="h-5 w-5" /></span><h3 className="mt-4 text-lg font-semibold text-stone-100">{item.name}</h3><p className="text-sm text-slate-400">{item.category} · {item.vendor}</p><Progress className="my-4" value={Math.min(100, Math.round((item.stock / item.par) * 100))} /><div className="flex justify-between text-sm"><span className="text-slate-400">{item.stock}/{item.par} in stock</span><strong>${item.price}</strong></div></motion.button>; })}</section><DetailPanel title={selectedItem.name} subtitle={`${selectedItem.vendor} · ETA ${selectedItem.eta}`} icon={<Package />} tone={selectedTone}><ReadinessBlock value={Math.min(100, Math.round((selectedItem.stock / selectedItem.par) * 100))} /><DetailRows rows={[["Current Stock", `${selectedItem.stock}`], ["Par Level", `${selectedItem.par}`], ["Unit Cost", `$${selectedItem.price}`], ["Vendor ETA", selectedItem.eta]]} /><div className="mt-4 grid gap-2"><Button className="bg-cyan-500/15 text-cyan-50 ring-1 ring-cyan-400/40 hover:bg-cyan-500/25" onClick={onBuy}>Buy Now<ArrowRight className="ml-2 h-4 w-4" /></Button><Button variant="outline" className="border-white/10 bg-white/[0.035] text-slate-200">Find Substitute</Button></div></DetailPanel></div></>;
}

function LeadsPage() {
  return <><HeroHeader title="Leads" copy="Score new inquiries and convert high-intent leads into quotes." /><section className="grid grid-cols-4 gap-4 max-[1180px]:grid-cols-2 max-[820px]:grid-cols-1">{inquiries.map((lead) => <motion.div key={lead.name} whileHover={{ y: -4 }}><Card className="border-white/10 bg-white/[0.035] text-slate-100"><CardContent className="p-5"><span className="block h-2 w-2 rounded-full bg-cyan-300 shadow-[0_0_12px_rgba(18,216,232,0.8)]" /><h3 className="mt-4 text-xl font-semibold">{lead.name}</h3><p className="mt-2 text-sm text-slate-400">{lead.copy}</p><div className="my-4 flex items-baseline gap-2"><strong className="text-4xl text-cyan-300">{lead.score}</strong><span className="text-sm text-slate-500">intent score</span></div><div className="mb-4 flex flex-wrap gap-2">{lead.tags.map((tag) => <Badge key={tag} className="bg-cyan-500/10 text-cyan-200">{tag}</Badge>)}</div><Button className="w-full bg-cyan-500/15 text-cyan-50 ring-1 ring-cyan-400/40 hover:bg-cyan-500/25">Create Quote<ArrowRight className="ml-2 h-4 w-4" /></Button></CardContent></Card></motion.div>)}</section></>;
}

function PlaceholderPage({ page }: { page?: NavItem }) {
  const Icon = page?.icon ?? LayoutDashboard;
  return <section className="grid place-items-start gap-4"><span className="grid h-12 w-12 place-items-center rounded-full bg-cyan-400/10 text-cyan-300 ring-1 ring-cyan-400/30"><Icon className="h-6 w-6" /></span><h1 className="text-4xl font-semibold text-stone-100">{page?.label ?? "Page"}</h1><p className="text-slate-400">This subpage is ready for workflow-specific cards, charts, and drilldowns.</p><RevenueChart /></section>;
}

function RightRail({ selectedAction, selectedJob, selectedQuote, selectedInventory, activePage, onOpenSimulator }: { selectedAction: ActionItem; selectedJob: Job; selectedQuote: Quote; selectedInventory: InventoryItem; activePage: PageId; onOpenSimulator: () => void }) {
  const score = activePage === "quotes" ? selectedQuote.confidence : activePage === "inventory" ? Math.min(100, Math.round((selectedInventory.stock / selectedInventory.par) * 100)) : activePage === "jobs" ? selectedJob.ready : 44;
  return <aside className="relative z-10 h-screen overflow-auto border-l border-white/10 bg-slate-950/50 p-5 backdrop-blur-xl max-[1450px]:hidden"><Panel title="AI Purchase Support" badge="Live"><CardContent className="space-y-4"><div className="rounded-2xl border border-white/10 bg-slate-950/70 p-4"><div className="text-sm font-medium">AI Readiness Score</div><div className="mt-3 text-4xl font-black text-yellow-300">{score}/100</div><p className="mt-2 text-xs text-slate-400">{score < 55 ? "Moderate risk. Validate readiness." : "Operational confidence is improving."}</p><Progress className="mt-4" value={score} /></div><div className="rounded-2xl border border-white/10 bg-slate-950/70 p-4"><div className="mb-3 text-sm font-medium">AI Readiness Notes</div><p className="text-sm leading-6 text-slate-400">{activePage === "inventory" ? `${selectedInventory.name} is ${selectedInventory.status}. Vendor ETA is ${selectedInventory.eta}.` : activePage === "jobs" ? `${selectedJob.title} is ${selectedJob.ready}% ready. ${selectedJob.staff}.` : activePage === "quotes" ? `${selectedQuote.event} has ${selectedQuote.confidence}% close confidence and ${selectedQuote.viewed} views.` : selectedAction.copy}</p></div><div className="space-y-2 rounded-2xl border border-white/10 bg-slate-950/70 p-4">{[["Staffing", activePage === "jobs" ? selectedJob.staff : "Low"], ["Inventory / Materials", activePage === "inventory" ? selectedInventory.status : "Low"], ["Setup Time", "Low"], ["Close Confidence", activePage === "quotes" ? `${selectedQuote.confidence}%` : "68%"]].map(([label, value]) => <div key={label} className="flex justify-between rounded-xl border border-white/10 px-3 py-2 text-sm"><span className="text-slate-300">{label}</span><span className="text-cyan-300">{value}</span></div>)}</div><div className="flex flex-wrap gap-2 rounded-2xl border border-white/10 bg-slate-950/70 p-4">{["Compare package fit", "Estimate staffing need", "Check materials readiness", "Run readiness check"].map((action) => <Button key={action} size="sm" variant="outline" className="border-blue-400/20 bg-blue-500/5 text-blue-200 hover:bg-blue-500/10">{action}</Button>)}</div><Button className="w-full bg-blue-600 hover:bg-blue-500" onClick={onOpenSimulator}>Open Simulator<ArrowRight className="ml-2 h-4 w-4" /></Button></CardContent></Panel></aside>;
}

function RevenueChart({ compact = false }: { compact?: boolean }) {
  return <Panel title={compact ? "Quote Trend" : "Revenue vs Risk"} icon={<BarChart3 className="h-4 w-4 text-cyan-300" />}><CardContent className={compact ? "h-44 p-3" : "h-60 p-3"}><ResponsiveContainer width="100%" height="100%"><AreaChart data={revenueTrend}><CartesianGrid stroke="rgba(255,255,255,.08)" vertical={false} /><XAxis dataKey="day" stroke="#8f9bb4" tickLine={false} axisLine={false} /><YAxis stroke="#8f9bb4" tickLine={false} axisLine={false} /><Tooltip /><Area type="monotone" dataKey="revenue" stroke="#12d8e8" fill="#12d8e833" strokeWidth={2} /><Area type="monotone" dataKey="risk" stroke="#ff6a5f" fill="#ff6a5f22" strokeWidth={2} /></AreaChart></ResponsiveContainer></CardContent></Panel>;
}

function ReadinessTrend() {
  return <Panel title="Readiness Trend" icon={<LineChart className="h-4 w-4 text-emerald-300" />}><CardContent className="h-48 p-3"><ResponsiveContainer width="100%" height="100%"><TrendLineChart data={revenueTrend}><CartesianGrid stroke="rgba(255,255,255,.08)" vertical={false} /><XAxis dataKey="day" stroke="#8f9bb4" tickLine={false} axisLine={false} /><YAxis stroke="#8f9bb4" tickLine={false} axisLine={false} domain={[40, 100]} /><Tooltip /><Line type="monotone" dataKey="readiness" stroke="#23c766" strokeWidth={3} dot={{ r: 4, fill: "#23c766" }} /></TrendLineChart></ResponsiveContainer></CardContent></Panel>;
}

function Panel({ title, children, icon, action, badge, onAction }: { title: string; children: React.ReactNode; icon?: React.ReactNode; action?: string; badge?: string; onAction?: () => void }) {
  return <Card className="overflow-hidden border-white/10 bg-white/[0.035] text-slate-100"><CardHeader className="flex-row items-center justify-between border-b border-white/10 py-3"><CardTitle className="flex items-center gap-2 text-base">{icon}{title}</CardTitle>{badge ? <Badge className="bg-emerald-500/10 text-emerald-300">{badge}</Badge> : action ? <Button variant="ghost" size="sm" className="h-7 text-xs text-blue-300" onClick={onAction}>{action}<ChevronRight className="ml-1 h-4 w-4" /></Button> : null}</CardHeader>{children}</Card>;
}

function MiniStat({ label, value, tone = "cyan" }: { label: string; value: string; tone?: Tone }) {
  return <Card className="border-white/10 bg-white/[0.035] text-slate-100"><CardContent className="p-4"><div className="text-xs font-bold uppercase tracking-wide text-slate-500">{label}</div><div className={`mt-2 text-2xl font-semibold ${toneText[tone]}`}>{value}</div></CardContent></Card>;
}

function DetailPanel({ title, subtitle, icon, tone, children }: { title: string; subtitle: string; icon: React.ReactNode; tone: Tone; children: React.ReactNode }) {
  return <Card className="self-start border-white/10 bg-white/[0.035] text-slate-100"><CardContent className="p-5"><div className="flex items-center gap-4"><span className={`grid h-12 w-12 place-items-center rounded-full ${toneBg[tone]} ${toneText[tone]} ring-1 ${toneBorder[tone]}`}>{icon}</span><div><p className="text-sm text-slate-400">{subtitle}</p><h2 className="text-2xl font-semibold text-stone-100">{title}</h2></div></div>{children}</CardContent></Card>;
}

function ReadinessBlock({ value }: { value: number }) {
  return <div className="my-5"><div className="flex items-end justify-between"><div><div className="text-sm text-slate-400">Readiness</div><div className="text-3xl font-semibold text-stone-100">{value}%</div></div><ShieldAlert className="h-8 w-8 text-cyan-300" /></div><Progress className="mt-3" value={value} /></div>;
}

function DetailRows({ rows }: { rows: Array<[string, string]> }) {
  return <div className="my-4 space-y-2">{rows.map(([label, value]) => <div key={label} className="flex justify-between gap-4 rounded-xl border border-white/10 bg-slate-950/50 p-3 text-sm"><span className="text-slate-400">{label}</span><strong className="text-right text-slate-100">{value}</strong></div>)}</div>;
}

function CopilotPanel({ action, onClose }: { action: ActionItem; onClose: () => void }) {
  return <motion.aside className="fixed bottom-5 right-[380px] top-24 z-30 w-[346px] rounded-2xl border border-cyan-400/30 bg-slate-950/95 p-4 shadow-2xl backdrop-blur-xl max-[1450px]:right-5 max-[820px]:left-4 max-[820px]:right-4 max-[820px]:w-auto" initial={{ x: 360, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: 360, opacity: 0 }} transition={spring}><div className="grid grid-cols-[38px_1fr_32px] items-center gap-3 border-b border-white/10 pb-4"><span className="grid h-9 w-9 place-items-center rounded-full bg-cyan-400/10 text-cyan-300"><Sparkles className="h-4 w-4" /></span><div><strong>QuietPilot AI</strong><small className="block text-slate-400">Operational command assistant</small></div><Button variant="outline" size="icon" className="h-8 w-8 border-white/10 bg-white/[0.035]" aria-label="Close copilot panel" onClick={onClose}>×</Button></div><div className="my-4 rounded-xl border border-white/10 bg-white/[0.035] p-3"><strong className="text-amber-300">Current focus</strong><p className="mt-2 text-sm text-slate-400">{action.title}</p></div><div className="mb-4 rounded-xl border border-white/10 bg-white/[0.035] p-3"><strong className="text-amber-300">Suggested sequence</strong><ol className="mt-2 list-decimal pl-5 text-sm leading-6 text-slate-400"><li>Resolve the highest-risk gap first.</li><li>Send the client-facing status update.</li><li>Recalculate readiness after confirmation.</li></ol></div><Button className="w-full bg-cyan-500/15 text-cyan-50 ring-1 ring-cyan-400/40 hover:bg-cyan-500/25">Generate client update<ArrowRight className="ml-2 h-4 w-4" /></Button></motion.aside>;
}

function ActionPlanModal({ action, job, onClose }: { action: ActionItem; job: Job; onClose: () => void }) {
  const titleId = useId();
  return <ModalFrame onClose={onClose} titleId={titleId}><div className="flex items-center gap-4"><span className={`grid h-12 w-12 place-items-center rounded-full ${toneBg[action.tone]} ${toneText[action.tone]}`}><AlertTriangle className="h-6 w-6" /></span><div><h2 id={titleId} className="text-2xl font-semibold text-stone-100">{action.action}</h2><p className="text-sm text-slate-400">{job.title} · {job.client}</p></div></div><div className="my-6 space-y-2">{[...action.gaps, ...job.checklist.slice(0, 2)].map((step, index) => <motion.div key={step} className="grid grid-cols-[30px_1fr] gap-2 rounded-xl border border-white/10 bg-slate-950/60 p-3" initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: index * 0.05 }}><span className="grid h-7 w-7 place-items-center rounded-full border border-cyan-400/40 text-cyan-100">{index + 1}</span><div><strong>{step}</strong><small className="block text-slate-400">{buildRecommendation(step)}</small></div></motion.div>)}</div><ModalActions onClose={onClose} action="Start Action Plan" /></ModalFrame>;
}

function PurchaseModal({ item, onClose }: { item: InventoryItem; onClose: () => void }) {
  const titleId = useId();
  return <ModalFrame onClose={onClose} titleId={titleId}><div className="flex items-center gap-4"><span className="grid h-12 w-12 place-items-center rounded-full bg-cyan-500/10 text-cyan-300"><Package className="h-6 w-6" /></span><div><h2 id={titleId} className="text-2xl font-semibold text-stone-100">Buy {item.name}</h2><p className="text-sm text-slate-400">{item.vendor} · ETA {item.eta}</p></div></div><div className="my-6 grid grid-cols-3 gap-3"><MiniStat label="Current" value={`${item.stock}`} tone="amber" /><MiniStat label="Par" value={`${item.par}`} tone="cyan" /><MiniStat label="Unit" value={`$${item.price}`} tone="emerald" /></div><div className="my-5 grid grid-cols-[42px_1fr_42px] gap-3"><Button variant="outline" className="border-white/10 bg-white/[0.035]">−</Button><div className="grid h-10 place-items-center rounded-lg border border-white/10 bg-white/[0.035] text-xl font-bold">{Math.max(1, item.par - item.stock)}</div><Button variant="outline" className="border-white/10 bg-white/[0.035]">＋</Button></div><ModalActions onClose={onClose} action="Create Purchase Order" /></ModalFrame>;
}

function SimulatorModal({ quote, onClose }: { quote: Quote; onClose: () => void }) {
  const titleId = useId();
  return <ModalFrame onClose={onClose} titleId={titleId}><div className="flex items-center gap-4"><span className="grid h-12 w-12 place-items-center rounded-full bg-violet-500/10 text-violet-300"><WandSparkles className="h-6 w-6" /></span><div><h2 id={titleId} className="text-2xl font-semibold text-stone-100">Deal Readiness Simulator</h2><p className="text-sm text-slate-400">{quote.event} · ${quote.value.toLocaleString()}</p></div></div><div className="my-6 grid grid-cols-3 gap-3"><MiniStat label="Current" value={`${quote.confidence}%`} tone="cyan" /><MiniStat label="Deposit Deadline" value={`${Math.min(99, quote.confidence + 9)}%`} tone="emerald" /><MiniStat label="Discount" value={`${Math.min(99, quote.confidence + 4)}%`} tone="amber" /></div><RevenueChart compact /><ModalActions onClose={onClose} action="Apply Best Scenario" /></ModalFrame>;
}

function ModalFrame({ children, onClose, titleId }: { children: React.ReactNode; onClose: () => void; titleId: string }) {
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    dialogRef.current?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  return <motion.div className="fixed inset-0 z-40 grid place-items-center bg-black/70 p-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={onClose}><motion.div ref={dialogRef} className="w-full max-w-2xl rounded-2xl border border-yellow-700/40 bg-[#07131e] p-6 shadow-2xl focus:outline-none" role="dialog" aria-modal="true" aria-labelledby={titleId} tabIndex={-1} initial={{ opacity: 0, y: 24, scale: 0.94 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 24, scale: 0.94 }} transition={spring} onMouseDown={(event) => event.stopPropagation()}>{children}</motion.div></motion.div>;
}

function ModalActions({ onClose, action }: { onClose: () => void; action: string }) {
  return <div className="mt-5 flex justify-end gap-3"><Button variant="outline" className="border-white/10 bg-white/[0.035] text-slate-200" onClick={onClose}>Cancel</Button><Button className="bg-cyan-500/15 text-cyan-50 ring-1 ring-cyan-400/40 hover:bg-cyan-500/25" onClick={onClose}>{action}</Button></div>;
}

function buildRecommendation(gap: string) {
  const lower = gap.toLowerCase();
  if (lower.includes("technician") || lower.includes("staff")) return "Offer preferred senior staff first, then backfill with verified contractors.";
  if (lower.includes("payment") || lower.includes("deposit")) return "Send a payment link with a firm hold deadline and finance watch enabled.";
  if (lower.includes("inventory") || lower.includes("kit") || lower.includes("cable")) return "Reserve required stock and check vendor ETA before job activation.";
  if (lower.includes("quote") || lower.includes("proposal")) return "Send a short follow-up with a decision deadline and package-fit summary.";
  return "Assign an owner, add a due time, and request confirmation before end of day.";
}
