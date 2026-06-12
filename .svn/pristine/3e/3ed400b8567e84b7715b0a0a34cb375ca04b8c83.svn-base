<template>
  <el-dialog title="用户组授控域"
             :close-on-click-modal="false"
             append-to-body
             width="900px"
             :visible.sync="visible">
    <el-form label-position="left"
             label-width="90px">
      <el-form-item label="管控用户组">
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
    <el-input placeholder="输入关键字进行过滤"
              v-model.trim="filterText">
    </el-input>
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
                 :data="userGroupList"
                 :render-after-expand="false"
                 :props="userGroupListTreeProps"
                 node-key="id"
                 show-checkbox
                 default-expand-all
                 :check-strictly="true"
                 :highlight-current="true"
                 :filter-node-method="filterNode"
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
  name: "UserGroupControlDomainManage",
  data () {
    return {
      //表单重复提交
      isSubmitDisable: false,
      tags: [],
      visible: false,
      userGroupList: [],
      filterText: '',
      userGroupListTreeProps: {
        label: 'name',
        children: 'children'
      },
      //message实例容器  用于关闭上一个message
      messageBox: null,
      selectAllFlg: false
    }
  },
  watch: {
    filterText (val) {
      this.$refs.tree2.filter(val);
    }
  },
  methods: {
    showDialog (userGroups, groupId) {
      this.selectAllFlg = false
      //visible  放在前边
      this.visible = true;
      this.$nextTick(() => {
        this.$refs.tree2.setCheckedKeys([])
      })
      this.tags = [];
      this.filterText = ''
      if (userGroups != undefined) {
        this.tags = [].concat(userGroups)
        this.treeUpdate()
      }
      this.$http({
        url: this.$http.adornUrl('/sysUserGroups/query/groupApps/UserGroups'),
        method: 'post',
        data: this.$http.adornData({
          'groupId': groupId
        })
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          this.userGroupList = data.list
          this.checkSelectAll()
        } else {
          this.messageBox && this.messageBox.close();
          this.messageBox = this.$message.error(data.msg);
        }
      })
    },
    filterNode (value, data) {
      if (!value) return true;
      return data.name.indexOf(value) !== -1;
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
        this.getTagsForOrgChild(this.userGroupList)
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
        //this.tags.push({name: data.name, id: data.id});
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
      this.getNoTreeTableData(noTreeTableData, this.userGroupList)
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
    // 表单提交按钮点击事件
    dataFormSubmit () {
      this.isSubmitDisable = true
      // if (this.userId != '' && this.authId != '') {
      //
      //     // 有效权限 修改组织授控域
      //     this.$http({
      //         url: this.$http.adornUrl('/sysAuths/authMix/userGroupControlDomain'),
      //         method: 'post',
      //         data: this.$http.adornData({
      //             'authId': this.authId,
      //             'userId': this.userId,
      //             'sysUserGroupDOList': this.tags
      //         })
      //     }).then(({data}) => {
      //         if (data && data.code === 40000) {
      //             this.messageBox&&this.messageBox.close();
      //             this.messageBox = this.$message({
      //                 message: data.msg,
      //                 type: 'success',
      //                 duration: 1500
      //             });
      //             this.visible = false
      //             this.$emit('refreshDataList')
      //         } else {
      //             this.messageBox&&this.messageBox.close();
      //             this.messageBox = this.$message.error(data.msg);
      //         }
      //     })
      // } else {
      // 新增画面组件返回选项值
      this.$emit('listenToChildEvent', this.tags);
      this.visible = false
      // }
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
