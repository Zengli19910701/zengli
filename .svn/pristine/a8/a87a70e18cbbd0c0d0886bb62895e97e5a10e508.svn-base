<template>
  <article class="single-page">
    <div class="single-page__header">
      <slot name="header"></slot>
    </div>
    <!--footer 为 true   padding-bottom:0-->
    <div
      :class="footer ? 'single-page__body1' : 'single-page__body2'"
      :style="{ paddingBottom: footer ? '40px' : '0' }"
    >
      <!--内容区域-->
      <slot name="body"></slot>
      <!--内容区域 END-->
    </div>
    <div
      v-if="footer"
      class="single-page__pagination"
      :style="{ marginTop: footer ? '-40px' : '0' }"
    >
      <!--分页控件：footer 为 true 显示-->
      <slot name="footer"></slot>
      <!--分页控件 END-->
    </div>
  </article>
</template>

<script>
export default {
  data() {
    return {};
  },
  props: {
    footer: {
      type: Boolean,
      default: true,
    },
  },
  components: {},
  created() {},
  mounted() {},
  activated() {},
  methods: {},
};
</script>
