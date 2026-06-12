<template>
  <article class="split-page">
    <split-pane :default-percent='defaultPercent' :max-percent="maxPercent" split="vertical">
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
          <div class="split-complex-page__body">
            <!--内容区域-->
            <slot name="body"></slot>
            <!--内容区域 END-->
          </div>
        </div>
      </template>
    </split-pane>
  </article>
</template>

<script>
export default {
  data() {
    return {}
  },
  props: {

    footer: {
      type: Boolean,
      default: true
    },
    defaultPercent: {
      type: Number,
      default: 20
    },
    maxPercent: {
      type: Number,
      default: 20
    }
  },
  components: {},
  created() {
  },
  mounted() {

  },
  activated() {
  },
  methods: {}
}
</script>
<style lang="scss">

</style>
