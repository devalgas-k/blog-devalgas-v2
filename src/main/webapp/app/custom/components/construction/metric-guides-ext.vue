<template>
  <div
    ref="root"
    :class="['dv-metrics', { 'is-drawn': drawn, 'is-simplified': simplified }]"
    @pointermove="onPointerMove"
    @pointerleave="onPointerLeave"
  >
    <component :is="as" ref="textEl" class="dv-metrics__text">{{ text }}</component>
    <div class="dv-metrics__guides" aria-hidden="true">
      <span
        v-for="(line, index) in lines"
        :key="line.name"
        :class="['dv-metrics__line', `dv-metrics__line--${line.name}`]"
        :style="{ top: `${line.top}em`, transitionDelay: `${index * 60}ms` }"
      >
        <span class="dv-metrics__label">
          <span>{{ label(line.name) }}</span>
          <span class="dv-num">{{ line.value }}</span>
        </span>
      </span>
      <span
        v-if="current"
        class="dv-metrics__measure"
        :style="{ transform: `translateX(${current.x}px)`, '--measure-width': `${current.width}px` }"
      >
        <span class="dv-metrics__measure-rule" :style="{ transform: `scaleX(${current.width})` }"></span>
        <span class="dv-metrics__measure-value dv-num">{{ current.char }} {{ current.units }}</span>
      </span>
    </div>
  </div>
</template>

<script lang="ts" src="./metric-guides-ext.component.ts"></script>

<style lang="scss">
.dv-public .dv-metrics {
  position: relative;
  display: block;
  max-width: 100%;
  font-size: var(--title-hero);
}

/* full guides: the lines run across the column and the labels sit at its right end, clear of the glyphs */
.dv-public .dv-metrics:not(.is-simplified) {
  font-size: clamp(4.5rem, 10vw, 8.5rem);
}

.dv-public .dv-metrics.is-simplified {
  display: inline-block;
}

.dv-public .dv-metrics__text {
  margin: 0;
  color: var(--color-ink);
  font-family: var(--font-display);
  font-size: 1em;
  font-weight: var(--display-weight);
  letter-spacing: var(--tracking-display);
  line-height: 1;
  white-space: nowrap;
}

.dv-public .dv-metrics__guides {
  position: absolute;
  inset: 0;
  pointer-events: none;
}

.dv-public .dv-metrics__line {
  position: absolute;
  left: -1rem;
  right: -1rem;
  height: 0;
  border-top: var(--rule-hair) solid var(--color-mark);
  transform: scaleX(0);
  transform-origin: left;
  transition: transform var(--dur-long) var(--ease-out);
}

.dv-public .dv-metrics__line--baseline {
  border-top-color: var(--color-accent);
}

.dv-public .dv-metrics.is-drawn .dv-metrics__line {
  transform: scaleX(1);
}

.dv-public .dv-metrics__label {
  position: absolute;
  right: 0;
  bottom: 2px;
  display: flex;
  gap: var(--space-2);
  color: var(--color-muted);
  font-family: var(--font-code);
  font-size: var(--text-xs);
  line-height: 1;
  letter-spacing: 0;
  white-space: nowrap;
}

.dv-public .dv-metrics.is-simplified .dv-metrics__label {
  display: none;
}

.dv-public .dv-metrics__label {
  @media (max-width: 991.98px) {
    display: none;
  }
}

.dv-public .dv-metrics__measure {
  position: absolute;
  left: 0;
  top: 0;
  font-size: var(--text-xs);
}

.dv-public .dv-metrics__measure-rule {
  display: block;
  width: 1px;
  height: 1px;
  background: var(--color-accent);
  transform-origin: left;
}

.dv-public .dv-metrics__measure-value {
  position: absolute;
  left: 0;
  bottom: var(--space-2);
  color: var(--color-accent);
  font-family: var(--font-code);
  white-space: nowrap;
}

@media (prefers-reduced-motion: reduce) {
  .dv-public .dv-metrics__line {
    transition: none;
  }
}
</style>
