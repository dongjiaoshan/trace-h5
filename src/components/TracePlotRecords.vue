<template>
  <div class="pr-page">
    <div class="t-card">
      <div class="t-section-title">作物农事记录</div>
      <div v-if="!showRecords" class="t-empty">暂无农事记录</div>
      <ol v-else class="pr-timeline">
        <li v-for="(r, idx) in shownRecords" :key="idx" class="pr-row">
          <span class="pr-marker" aria-hidden="true">
            <span class="pr-dot" :style="{ background: dotColor(r.workType) }"></span>
          </span>
          <span class="pr-date">{{ r.date }}</span>
          <span class="pr-type">{{ plotRecordLabel(r) }}</span>
        </li>
      </ol>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import type { PublicTraceVo } from '@/api/types';
import { plotRecordLabel } from '@/api/labels';

const props = defineProps<{ trace: PublicTraceVo }>();

const records = computed(() => props.trace.plotRecords ?? []);

// 直接访问详情页时也应用记录条数门槛。
const showRecords = computed(
  () => records.value.length >= (props.trace.plotRecordShowMin ?? 3)
);
const shownRecords = computed(() => {
  if (!showRecords.value) return [];
  return [...records.value].sort((a, b) => (b.date ?? '').localeCompare(a.date ?? ''));
});

// 农事类型 → 圆点色（浇灌/水肥蓝 / 施肥橙 / 其他主色绿）
function dotColor(workType?: string): string {
  switch (workType) {
    case 'irrigation':
    case 'water_fertilize':
      return '#4a90d9';
    case 'fertilize':
      return '#e6791a';
    default:
      return '#2f7c44';
  }
}
</script>

<style lang="scss" scoped>
@use '@/styles/trace.scss' as trace;

.pr-page {
  padding: 12px;
}
.pr-timeline {
  margin: 0;
  padding: 0;
  list-style: none;
}
.pr-row {
  --pr-dot-center: 18px;
  display: grid;
  grid-template-columns: 12px max-content minmax(0, 1fr);
  column-gap: 12px;
  line-height: 20px;
}
.pr-marker {
  position: relative;
}
.pr-row:not(:last-child) .pr-marker::before {
  content: '';
  position: absolute;
  top: var(--pr-dot-center);
  left: 5px;
  width: 2px;
  height: 100%;
  background: trace.$trace-primary;
  opacity: 0.25;
}
.pr-dot {
  position: relative;
  z-index: 1;
  display: block;
  width: 12px;
  height: 12px;
  margin-top: calc(var(--pr-dot-center) - 6px);
  border-radius: 50%;
}
.pr-date,
.pr-type {
  padding: 8px 0;
}
.pr-type {
  font-size: 14px;
  font-weight: 600;
  color: trace.$trace-text-strong;
  text-align: right;
  overflow-wrap: anywhere;
}
.pr-date {
  font-size: 12px;
  color: trace.$trace-text-faint;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
</style>
