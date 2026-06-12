<template>
  <div id="app">
    <router-view v-if="isShow"></router-view>
  </div>
</template>

<style lang="scss">
</style>
<script>
import Vue from "vue";

export default {
  provide() {
    return {
      reload: this.reload,
    };
  },
  data() {
    return {
      isShow: true,
    };
  },
  mounted() {},
  created() {},
  methods: {
    reload() {
      this.isShow = false;
      this.$nextTick(() => {
        this.isShow = true;
      });
    },
  },
};
</script>
