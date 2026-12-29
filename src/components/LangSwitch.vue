<script setup lang="ts">
import { ref, computed, watch, onBeforeUnmount } from "vue";
import Button from "./Button.vue";
import { locale } from "../i18n/store";
import { changeLocale } from "../i18n/utils/locale";
import { LOCALES } from "../i18n/constants";

import type { Locale } from "../i18n/types";

const open = ref(false);
const rootRef = ref<HTMLDivElement | null>(null);

const options = (Object.keys(LOCALES) as Locale[]).map((key) => ({
  value: key,
  code: key.toUpperCase(),
  name: LOCALES[key].name,
}));

const current = computed<Locale>(() => locale.value ?? "en");

const select = (value: Locale) => {
  changeLocale(value);
  open.value = false;
};

const handleOutsideClick = (event: MouseEvent) => {
  if (rootRef.value && !rootRef.value.contains(event.target as Node)) {
    open.value = false;
  }
};

watch(open, (isOpen) => {
  if (isOpen) {
    document.addEventListener("click", handleOutsideClick);
  } else {
    document.removeEventListener("click", handleOutsideClick);
  }
});

onBeforeUnmount(() => {
  document.removeEventListener("click", handleOutsideClick);
});
</script>

<template>
  <div ref="rootRef" class="lang-switch">
    <Button
      variant="border"
      size="sm"
      class="lang-switch-button"
      :aria-expanded="open"
      aria-haspopup="listbox"
      @click.stop="open = !open"
      data-cursor="circle-white"
      data-sound="click"
      data-hoversound="hover"
      >{{ current.toUpperCase() }} ▾</Button
    >
    <ul v-if="open" class="lang-switch-menu" role="listbox">
      <li v-for="option in options" :key="option.value">
        <button
          type="button"
          class="lang-switch-option"
          :class="{ 'lang-switch-option-active': option.value === current }"
          role="option"
          :aria-selected="option.value === current"
          @click.stop="select(option.value)"
        >
          <span class="lang-switch-option-code">{{ option.code }}</span>
          <span class="lang-switch-option-name">{{ option.name }}</span>
        </button>
      </li>
    </ul>
  </div>
</template>

<style scoped lang="scss">
.lang-switch {
  position: relative;
  display: inline-flex;

  &-button {
    cursor: pointer;
  }

  &-menu {
    position: absolute;
    bottom: calc(100% + 8px);
    right: 0;
    list-style: none;
    margin: 0;
    padding: var(--space-xxs);
    min-width: 150px;
    background-color: var(--color-beige-400);
    border: var(--stroke-md) solid var(--color-grayscale-400);
    border-radius: var(--radius-md);
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
    z-index: var(--z-index-layout, 10);
    display: flex;
    flex-direction: column;
    gap: 2px;
  }

  &-option {
    display: flex;
    align-items: center;
    gap: var(--space-sm);
    width: 100%;
    padding: var(--space-xs) var(--space-sm);
    border: none;
    border-radius: var(--radius-sm, 8px);
    background: transparent;
    font-size: var(--font-size-sm);
    font-weight: 600;
    color: var(--color-text-400);
    cursor: pointer;
    text-align: left;
    transition: background-color 0.1s ease-in-out;

    &:hover {
      background-color: var(--color-grayscale-500);
    }

    &-active {
      background-color: var(--color-grayscale-500);
      font-weight: 800;
    }

    &-code {
      font-weight: 800;
      min-width: 24px;
    }

    &-name {
      color: var(--color-text-300);
    }
  }
}
</style>
