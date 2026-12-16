/**
 * 码值 → 中文 label 映射（C 端展示，单语中文，无 i18n 基建）。
 *
 * 后端 traceContent / medications.type / plotRecords.workType / pig.breed / pig.sex 返原码值，
 * 前端做中文展示。未知码兜底返原码值，避免空白。
 */

/** 时间轴节点类型码 → 中文（猪肉 7 节点 row61 / 果蔬 5 节点 row62）。 */
const TRACE_CONTENT_LABELS: Record<string, string> = {
  marketing: '出栏',
  singe: '屠宰完成',
  white_bar_in: '白条入库',
  white_bar_pick: '白条领用',
  white_bar_cut: '白条分割',
  slaughter: '屠宰',
  acid: '排酸',
  in_stock: '产品生产',
  ship: '冷链运输',
  arrival: '到店',
  sowing: '种植',
  seed_sow: '播种',
  transplanting: '移栽',
  harvest: '采摘',
  veg_handle: '毛菜处理',
  pack: '产品生产'
};

/** 用药类型码 → 中文。 */
const MEDICATION_TYPE_LABELS: Record<string, string> = {
  health: '保健',
  treatment: '治疗',
  vaccine: '疫苗'
};

/** 农事类型码 → 中文（对齐后端 djs_farm_work_type）。 */
const FARM_WORK_TYPE_LABELS: Record<string, string> = {
  tillage_break: '翻耕',
  tillage_prepare: '整地',
  fertilize: '施肥',
  sowing: '播种',
  planting: '种植/移栽',
  transplant: '移栽',
  transplanting: '移栽',
  water_fertilize: '水肥',
  irrigation: '浇灌',
  weed: '除草',
  pest_control: '病虫害防治',
  pruning: '整枝绑蔓',
  rotation: '退茬',
  disaster: '灾害损失',
  harvest: '采摘',
  harvest_start: '采摘开始',
  harvest_end: '采摘完成',
  harvest_activity: '采摘活动'
};

/** 猪只性别码 → 中文（F=母 M=公）。 */
const PIG_SEX_LABELS: Record<string, string> = {
  F: '母',
  M: '公'
};

/** 猪只品种码 → 中文（V1 已知 black=黑猪；未知码兜底返原值）。 */
const PIG_BREED_LABELS: Record<string, string> = {
  black: '黑猪'
};

/** traceContent 码 → 中文 label（未知码返原码值）。 */
export function traceContentLabel(code?: string): string {
  if (!code) return '';
  return TRACE_CONTENT_LABELS[code] ?? code;
}

/** medications.type 码 → 中文 label（未知码返原码值）。 */
export function medicationTypeLabel(code?: string): string {
  if (!code) return '';
  return MEDICATION_TYPE_LABELS[code] ?? code;
}

/** plotRecords.workType 码 → 中文 label（未知码返原码值）。 */
export function farmWorkTypeLabel(code?: string): string {
  if (!code) return '';
  return FARM_WORK_TYPE_LABELS[code] ?? code;
}

/** 农事记录行的中文名：后端按字典给的优先（甲方改名即生效），没有再用内置对照。 */
export function plotRecordLabel(r: { workType?: string; workTypeLabel?: string }): string {
  return r.workTypeLabel || farmWorkTypeLabel(r.workType);
}

/** pig.sex 码 → 中文 label（未知码返原码值）。 */
export function pigSexLabel(code?: string): string {
  if (!code) return '';
  return PIG_SEX_LABELS[code] ?? code;
}

/** pig.breed 码 → 中文 label（未知码返原码值）。 */
export function pigBreedLabel(code?: string): string {
  if (!code) return '';
  return PIG_BREED_LABELS[code] ?? code;
}
