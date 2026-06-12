<template>
  <article class="split-page">
    <split-pane
      :default-percent="defaultPercent"
      :max-percent="maxPercent"
      split="vertical"
    >
      <template slot="paneL">
        <div class="leftContent">
          <div>
            <slot name="leftContent"></slot>
          </div>
        </div>
      </template>
      <template slot="paneR">
        <div class="rightContent">
          <div class="split-page__header">
            <slot name="header"></slot>
          </div>
          <!--footer 为 true   padding-bottom:0-->
          <div
            :class="footer ? 'split-page__body1' : 'split-page__body2'"
            :style="{ paddingBottom: footer ? '40px' : '0' }"
          >
            <!--内容区域-->
            <slot name="body"></slot>
            <!--内容区域 END-->
          </div>
          <div
            v-if="footer"
            class="split-page__pagination"
            :style="{ marginTop: footer ? '-40px' : '0' }"
          >
            <!--分页控件：footer 为 true 显示-->
            <slot name="footer"></slot>
            <!--分页控件 END-->
          </div>
        </div>
      </template>
    </split-pane>

    <!--    <div class="single-page__header">-->
    <!--      <slot name="header"></slot>-->
    <!--    </div>-->
    <!--    &lt;!&ndash;footer 为 true   padding-bottom:0&ndash;&gt;-->
    <!--    <div :class="footer? 'single-page__body1' : 'single-page__body2'" :style="{paddingBottom:footer?'40px':'0'}">-->
    <!--      &lt;!&ndash;内容区域&ndash;&gt;-->
    <!--      <slot name="body"></slot>-->
    <!--      &lt;!&ndash;内容区域 END&ndash;&gt;-->
    <!--    </div>-->
    <!--    <div v-if="footer" class="single-page__pagination" :style="{marginTop:footer?'-40px':'0'}">-->
    <!--      &lt;!&ndash;分页控件：footer 为 true 显示&ndash;&gt;-->
    <!--      <slot name="footer"></slot>-->
    <!--      &lt;!&ndash;分页控件 END&ndash;&gt;-->
    <!--    </div>-->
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
    defaultPercent: {
      type: Number,
      default: 20,
    },
    maxPercent: {
      type: Number,
      default: 20,
    },
  },
  components: {},
  created() {},
  mounted() {},
  activated() {},
  methods: {},
};
</script>
