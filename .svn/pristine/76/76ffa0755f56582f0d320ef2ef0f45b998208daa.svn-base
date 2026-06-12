<template>
  <div class="magicalDragScene"></div>
</template>

<script>
export default {
  name: "magicaldragDemo",
  props: {
    pageId: {
      type: String,
      default: ''
    }
  },
  created () {
    if (!this.pageId) {
      this.$alert('没用检查到传入pageId属性，请传入pageID后再重试。', '提示', {
        confirmButtonText: '确定',
        callback: action => {
        }
      });
    } else {
      //this.submitApi()
    }

    this.$emit('beforeSubmitApi')
  },
  mounted () {

  },
  methods: {
    submitApi (url) {
      this.$http({
        url: this.$http.adornWorkFlowUrl('formEdit/getFormPage'),
      }).then(result => {
      })
    }
  }
}
</script>

<style scoped>
</style>