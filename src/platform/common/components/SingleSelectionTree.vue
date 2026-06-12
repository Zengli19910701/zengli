<template>
  <el-popover v-model="treePop"
              style="display: flex; align-items: center; height: 100%;width:100%"
              :props="defaultProps"
              :width="treeInputWidth?treeInputWidth:360"
              popper-class="single-selection-tree"
              :title="placeholder?placeholder:'请选择上级组织'"
              placement="bottom-start"
              trigger="focus">
    <el-scrollbar class="default-scrollbar"
                  style="height: 300px"
                  wrap-class="default-scrollbar__wrap">
      <el-tree ref="orgTree"
               :highlight-current="true"
               :node-key="'id'"
               :data="treeData"
               accordion
               :expand-on-click-node="false"
               :default-expand-all="true"
               class="popTree"
               :check-on-click-node="true"
               @node-click="treeNodeClick"
               icon-class="fa fa-chevron-circle-right"
               :props="defaultProps">
      </el-tree>
    </el-scrollbar>
    <el-input v-model="treeSelectedData.name"
              autocomplete="off"
              slot="reference"
              ref="input"
              :readonly="true"
              :size="size?size:'medium'"
              :placeholder="placeholder?placeholder:'请选择上级组织'"
              :style="{width:width?width:'100%'}"
              class="input-with-select">
      <slot slot="prepend"></slot>
      <el-button slot="append"
                 icon="fa fa-th-list"></el-button>
    </el-input>
  </el-popover>

</template>

<script>

export default {
  name: "singleSelectionTree",
  props: ['treeInputWidth', 'treeData', 'placeholder', 'width', 'firstDataName', 'size'],
  data () {
    return {
      //搜索框字段
      filterText: '',
      //树状表格数据

      defaultProps: {
        children: 'children',
        label: 'name'
      },
      //树状目录弹出窗是否可见
      treePop: false,
      //树状输入框文字
      //树状目录已选数据
      treeSelectedData: {
        name: '',
        id: null,
        secretLevel: 5
      },
      //输入框的宽

      isLeaf: ''

    }
  },
  //首次创建实例  数据 方法加载后  回调
  created () {
    if (this.firstDataName) {
      this.treeSelectedData.name = this.firstDataName
    }
  },
  computed: {},
  methods: {
    defultInputVal (val) {
      this.treeSelectedData.name = val
    },
    treeNodeClick (data) {
      this.treeSelectedData.name = data.name;
      this.treeSelectedData.id = data.id;
      this.treeSelectedData.secretLevel = data.secretLevel;
      this.treeSelectedData.isLeaf = data.leaf;
      this.treePop = false;
      //点击后主动向父组件传值事件
      this.$emit("listenToChildEvent", this.treeSelectedData.id);
      this.$emit("listenToChildEventB", this.treeSelectedData.name);
      this.$emit("listenToChildEventC", this.treeSelectedData.secretLevel);
      this.$emit("listenToChildEventD",  this.treeSelectedData.isLeaf);

    },


  },

  watch: {},
  comments: {},
  mounted () {

  },
}
</script>

<style lang="scss">
.single-selection-tree {
  .el-popover {
    .el-popover__title {
      font-size: 14px;
    }
  }

  .popTree {
    border: 1px solid #d9dae0;
    padding: 5px;

    .el-tree-node__content {
      height: 36px;
    }

    .is-current {
      /*.el-tree-node__content{*/
      /*    background-color: #005996;*/
      /*    color: #FFF;*/
      /*}*/
    }
  }
}
</style>
