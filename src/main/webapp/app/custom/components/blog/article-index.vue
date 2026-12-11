<template>
  <ul class="dv-article-index dv-set">
    <li v-for="article in articles" :key="article.id"><article-row :article="article" /></li>
  </ul>
</template>

<script lang="ts" src="./article-index.component.ts"></script>

<style lang="scss">
.dv-public .dv-article-index {
  list-style: none;
}
</style>
