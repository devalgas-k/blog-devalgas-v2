<template>
  <router-link v-if="to" :to="to" :class="['dv-chip', { 'dv-chip--active': active }]" :aria-current="active ? 'true' : undefined">
    <slot></slot>
  </router-link>
  <span v-else :class="['dv-chip', { 'dv-chip--active': active }]"><slot></slot></span>
</template>

<script lang="ts" src="./dv-chip.component.ts"></script>
