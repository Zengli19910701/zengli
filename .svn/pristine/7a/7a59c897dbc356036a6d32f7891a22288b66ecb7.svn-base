<template>
  <el-dialog title="应用授控域（默认授予应用下所有权限）"
             :close-on-click-modal="false"
             append-to-body
             width="900px"
             :visible.sync="visible">
    <el-form label-position="left"
             label-width="80px">
      <el-form-item label="管控应用">
        <div class="tag-box">
          <el-tag v-for="tag in tags"
                  :key="'tag'+tag.id"
                  size="medium"
                  type="primary">
            {{tag.name}}
          </el-tag>
        </div>
      </el-form-item>
    </el-form>
    <el-row>
      <el-col :span="24"
              style="margin-bottom: 5px"
              class="text-align-right">
        <el-tag>
          <el-checkbox v-model="selectAllFlg"
                       @change="handleCheckAllChange">全选</el-checkbox>
        </el-tag>
      </el-col>
      <el-col :span="24">
        <el-tree class="filter-tree"
                 :data="appList"
                 :render-after-expand="false"
                 :props="appListTreeProps"
                 node-key="id"
                 show-checkbox
                 default-expand-all
                 :check-strictly="true"
                 :highlight-current="true"
                 ref="tree2"
                 @check-change="checked">
        </el-tree>
      </el-col>
    </el-row>
    <span slot="footer"
          class="dialog-footer">
      <el-button @click="visible=false">取消</el-button>
      <el-button type="primary"
                 @click="dataFormSubmit()"
                 :disabled="isSubmitDisable">确定</el-button>
    </span>

  </el-dialog>
</template>

<script>
export default {
  name: "AppControlDomainManageForAdmin",
  data () {
    return {
      //表单重复提交
      isSubmitDisable: false,
      tags: [],
      // organizes: [],
      visible: false,
      // active: '',
      appList: [],
      //message实例容器  用于关闭上一个message
      messageBox: null,
      appListTreeProps: {
        label: 'name',
        children: 'children'
      },
      selectAllFlg: false
    }
  },
  methods: {
    showDialog (appIds, groupId) {
      this.selectAllFlg = false
      //visible  放在前边
      this.visible = true;
      this.$nextTick(() => {
        this.$refs.tree2.setCheckedKeys([])
      })
      this.appList = []
      this.tags = []

      this.$http({
        url: this.$http.adornUrl('/sysGroupApps/list/AppHaveAuth'),
        method: 'get',
        params: this.$http.adornParams({
          'group_id': groupId
        })
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          if (data.appList.length > 0) {
            data.appList.forEach(app => {
              this.appList.push({
                name: app.name,
                id: app.id
              })

              if (appIds != undefined && appIds != null && appIds.length > 0) {
                if (appIds.indexOf(app.id) > -1) {
                  this.tags.push({ name: app.name, id: app.id })
                }
              }
            })
            this.checkSelectAll()
          }
          this.treeUpdate()
          // if (data.noAuthList.length > 0) {
          //     for (let i = 0; i < data.noAuthList.length; i++) {
          //         this.appList.push({
          //             name: data.noAuthList[i].name + '【该应用无权限，不可授予】',
          //             id: data.noAuthList[i].id,
          //             disabled: true
          //         })
          //     }
          // }
          // if (data.haveAuthList.length > 0) {
          //     for (let i = 0; i < data.haveAuthList.length; i++) {
          //
          //         this.appList.push({name: data.haveAuthList[i].name, id: data.haveAuthList[i].id})
          //
          //         if (appIds != undefined && appIds != null && appIds.length > 0) {
          //             if (appIds.indexOf(data.haveAuthList[i].id) > -1) {
          //                 this.tags.push({name: data.haveAuthList[i].name, id: data.haveAuthList[i].id})
          //             }
          //         }
          //     }
          // }


        } else {
          this.messageBox && this.messageBox.close();
          this.messageBox = this.$message.error(data.msg)
        }

      })
    },
    //弹窗打开后 更新树组件已经被勾选的项
    treeUpdate () {
      let arr = [];

      for (let i = 0; i < this.tags.length; i++) {
        arr.push(this.tags[i].id)
      }
      this.$nextTick(() => {
        this.$refs.tree2.setCheckedKeys(arr)
      })

    },
    handleCheckAllChange (val) {
      this.tags = [];
      // 全选
      if (val) {
        this.getTagsForOrgChild(this.appList)
      }
      // 全不选
      this.treeUpdate()
    },
    getTagsForOrgChild (list) {
      list.forEach(item => {
        this.tags.push({ name: item.name, id: item.id });
        if (item.children != undefined && item.children.length > 0) {
          this.getTagsForOrgChild(item.children)
        }
      })
    },
    checked (data, checked, childChecked) {
      if (checked) {
        //判断选择的结果是否已经包含在数组里
        let cz = true;
        for (let i = 0; i < this.tags.length; i++) {

          if (data.id == this.tags[i].id) {
            cz = false
          }
        }
        //如果已经包含，则不再push
        if (cz) {
          this.tags.push({ name: data.name, id: data.id });
        }

        this.checkSelectAll()

      } else {
        this.selectAllFlg = false
        for (let i = 0; i < this.tags.length; i++) {
          if (data.id == this.tags[i].id) {
            this.tags.splice(i, 1)
          }
        }
      }

    },
    checkSelectAll () {
      // 判断数据是否被全部选择，是的话全选按钮需要被选中
      let noTreeTableData = []
      this.getNoTreeTableData(noTreeTableData, this.appList)
      if (noTreeTableData.length === this.tags.length && noTreeTableData.length > 0) {
        this.selectAllFlg = true
      }
    },
    getNoTreeTableData (noTreeTableData, datas) {
      for (let i = 0; i < datas.length; i++) {
        noTreeTableData.push(datas[i])
        if (datas[i].children != undefined && datas[i].children.length > 0) {
          this.getNoTreeTableData(noTreeTableData, datas[i].children)
        }
      }
    },
    // queryNoTreeAuths(allAuth, list) {
    //     for (let i = 0; i < list.length; i++) {
    //         allAuth.push(list[i])
    //         if (list[i].children) {
    //             this.queryNoTreeAuths(allAuth, list[i].children)
    //         }
    //     }
    // },
    // 表单提交按钮点击事件
    dataFormSubmit () {
      this.isSubmitDisable = true
      this.$emit('listenToChildEvent', this.tags)
      this.visible = false
      setTimeout(() => {
        this.isSubmitDisable = false
      }, 500)

    }
  }
}
</script>

<style scoped>
.tag-box {
  width: 100%;
  height: auto;
  border: 1px solid #dcdfe6;
  text-align: left;
  min-height: 40px;
  padding-left: 10px;
  border-radius: 4px;
  box-sizing: border-box;
}

.tag-box .el-tag {
  margin-right: 6px;
}

.el-input {
  margin-bottom: 10px;
}
</style>
