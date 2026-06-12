<template>
  <el-popover v-model="treePop"
              :props="defaultProps"
              :width="treeInputWidth?treeInputWidth:360"
              popper-class="single-selection-tree"
              :title="placeholder?placeholder:'请选择流程'"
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
               :props="defaultProps">
        <span class="custom-tree-node"
              slot-scope="{ node, data }">
          <span class="custom-tree-node__title"
                style="font-size: 14px">
            <i v-if="data.type === 'childNode'"
               :class="'iconfont icon-clipboard-list'"></i>
            <i v-if="data.type === 'parentNode' || data.type === 'categoryNode'"
               :class="'iconfont icon-folder-open'"></i>
            {{ data.label }}
          </span>
        </span>
      </el-tree>
    </el-scrollbar>
    <el-input v-model="treeSelectedData.flowName"
              autocomplete="off"
              slot="reference"
              :readonly="true"
              ref="input"
              :size="size?size:'medium'"
              :placeholder="placeholder?placeholder:'请选择流程'"
              :style="{width:width}"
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
  props: ['treeInputWidth', 'placeholder', 'width', 'size'],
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
        flowName: '',
        flowType: '',
        flowId: null
      },
      treeData: [],
      appId: ''

    }
  },
  //首次创建实例  数据 方法加载后  回调
  created () {
    this.appId = this.$cookie.get('appName')
    this.getTreeData()
  },
  computed: {},
  methods: {
    getTreeData () {
      this.treeData = []
      this.treeData.push({
        label: '所有流程', id: '0', type: 'parentNode', children: []
      })
      this.$http({
        url: this.$http.adornWorkFlowUrl(this.appId + '/wfdFlowCategorys/list/all', true),
        method: 'get',
        params: this.$http.adornParams({
          'app_id': this.appId
        })
      }).then((response) => {
        if (response.data && response.data.code === 40000) {
          let list = response.data.list
          if (list.length > 0) {
            for (let i = 0; i < list.length; i++) {
              this.treeData[0].children.push({
                label: list[i].name,
                id: list[i].id,
                type: 'categoryNode',
                children: []
              });
              this.getFlowList(list[i].id, i)
            }
          }
        } else {
          this.messageBox && this.messageBox.close();
          this.messageBox = this.$message.error(data.msg)
        }
      }).catch(() => {
      })
    },
    getFlowList (categoryId, i) {
      this.$http({
        url: this.$http.adornWorkFlowUrl(this.appId + '/wfdFlows/list/all', true),
        method: 'get',
        params: this.$http.adornParams({
          'category_id': categoryId
        })
      }).then((response) => {
        if (response.data && response.data.code === 40000) {
          let list = response.data.list
          if (list.length > 0) {
            for (let j = 0; j < list.length; j++) {
              this.treeData[0].children[i].children.push({
                label: list[j].name,
                id: list[j].id,
                type: 'childNode',
                children: []
              })
            }
          }
        } else {
          this.messageBox && this.messageBox.close();
          this.messageBox = this.$message.error(data.msg)
        }
      }).catch(() => {
      })
    },
    defultInputVal (val) {
      this.treeSelectedData.flowName = val
    },
    treeNodeClick (data) {
      this.treeSelectedData.flowName = data.label;
      this.treeSelectedData.flowId = data.id;
      this.treeSelectedData.flowType = data.type;
      this.treePop = false;
      //点击后主动向父组件传值事件
      this.$emit("listenToChildEvent", this.treeSelectedData);
    },


  },

  watch: {},
  comments: {},
  mounted () {

  },
}
</script>

<style lang="scss" scoped>
::v-deep .single-selection-tree {
  .el-popover {
    .el-popover__title {
      font-size: 14px;
    }
  }

  .popTree {
    border: none !important;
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
