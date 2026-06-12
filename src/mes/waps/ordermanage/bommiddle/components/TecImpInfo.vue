<template>
  <el-dialog
      :title="'信息提示'"
      :close-on-click-modal="false"
      :visible.sync="visible"
      width="700px"
      append-to-body>
    <div>
      <p v-for="item in exceptionList"> {{item}}</p>
    </div>
  </el-dialog>
</template>
​
<script>
export default {
  name: "TEC_IMP_INFO",
  data() {
    return {
      visible: false,
      exceptionList: []
    }
  },
  methods: {
    init(exceptionList) {
      this.visible = true
      this.exceptionList = exceptionList
    }
  }
}
</script>