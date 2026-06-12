<template>
    <el-dialog
            title="部门选择"
            :close-on-click-modal="false"
            append-to-body
            width="900px"
            :visible.sync="visible">
        <el-form
                label-position="left"
                label-width="80px">
            <el-form-item label="已选部门">
                <div class="tag-box">
                    <el-tag
                            v-for="tag in tags"
                            :key="'tag'+tag.id"
                            size="medium"
                            type="primary">
                        {{tag.name}}
                    </el-tag>
                </div>
            </el-form-item>


        </el-form>

        <el-input
                placeholder="输入关键字进行过滤"
                v-model.trim="filterText">
        </el-input>
        <el-tree
                class="filter-tree"
                :data="orgList"
                :render-after-expand="false"
                :props="orgListTreeProps"
                node-key="id"
                show-checkbox
                default-expand-all
                :check-strictly="true"
                :highlight-current="true"
                :filter-node-method="filterNode"
                :default-checked-keys="defaultCheckedKeys"
                ref="tree2"
                @check-change="checked">
        </el-tree>
        <span slot="footer" class="dialog-footer">
                <el-button @click="visible=false">取消</el-button>
                <el-button type="primary" @click="dataFormSubmit()" :disabled="isSubmitDisable">确定</el-button>
            </span>

    </el-dialog>
</template>

<script>
    export default {
        name: 'OrgDepControlDomainManage',
        data () {
            return {
                //表单重复提交
                isSubmitDisable: false,
                tags: [],
                // organizes: [],
                visible: false,
                // active: '',
                orgList: [],
                filterText: '',
                //message实例容器  用于关闭上一个message
                messageBox: null,
                //默认选中 节点
                defaultCheckedKeys: [],
                orgListTreeProps: {
                    label: 'name',
                    children: 'children'
                }
            }
        },
        watch: {
            filterText (val) {
                this.$refs.tree2.filter(val)
            },
            tags () {

            }
        },
        methods: {
            showDialog (organizes, orgId, mustChooseDepId) {
                //visible  放在前边
                this.visible = true
                this.$nextTick(() => {
                    this.$refs.tree2.setCheckedKeys([])
                })
                this.defaultCheckedKeys = []
                this.tags = []
                this.filterText = ''
                if (organizes != undefined && organizes != null && organizes.length > 0) {
                    this.tags = [].concat(organizes)
                    this.treeUpdate()
                }
                this.$http({
                    url: this.$http.adornUrl('/orgDepartments'),
                    method: 'get',
                    params: this.$http.adornParams({
                        'organizationId': orgId
                    })
                }).then(({ data }) => {
                    if (data && data.code === 40000) {
                        let list = data.list;
                        if (mustChooseDepId !== null && mustChooseDepId !== undefined && mustChooseDepId !== '' ) {
                            if (organizes === undefined && organizes === null && organizes.length === 0) {
                                this.defaultCheckedKeys.push(mustChooseDepId)
                            }
                            this.setDisabled(list, mustChooseDepId)
                        }
                        this.orgList = list
                    } else {
                        this.messageBox && this.messageBox.close()
                        this.messageBox = this.$message.error(data.msg)
                    }

                })
            },
            setDisabled (list, id) {
                if (list !== null && list !== undefined && list.length > 0) {
                    for (let i = 0; i < list.length; i++) {
                        if (list[i].id === id) {
                            list[i].disabled = true
                            break
                        }
                        this.setDisabled(list[i].children, id)
                    }
                }
            },
            filterNode (value, data) {
                if (!value) return true
                return data.name.indexOf(value) !== -1
            },
            //弹窗打开后 更新树组件已经被勾选的项
            treeUpdate () {
                let arr = []
                for (let i = 0; i < this.tags.length; i++) {
                    arr.push(this.tags[i].id)
                }
                this.$nextTick(() => {
                    this.$refs.tree2.setCheckedKeys(arr)
                })

            },
            checked (data, checked, childChecked) {
                if (checked) {
                    //判断选择的结果是否已经包含在数组里
                    let cz = true
                    //this.tags.push({name: data.name, id: data.id});
                    for (let i = 0; i < this.tags.length; i++) {

                        if (data.id == this.tags[i].id) {
                            cz = false
                        }
                    }
                    //如果已经包含，则不再push
                    if (cz) {
                        this.tags.push({ name: data.name, id: data.id })
                    }
                } else {
                    for (let i = 0; i < this.tags.length; i++) {
                        if (data.id == this.tags[i].id) {
                            this.tags.splice(i, 1)
                        }
                    }
                }

            },
            // 表单提交按钮点击事件
            dataFormSubmit () {
                // 新增画面组件返回选项值
                this.$emit('listenToChildEvent', this.tags)
                this.visible = false

            }
        }
    }
</script>

<style scoped>
    .tag-box {
        width: 100%;
        height: auto;
        border: 1px solid #DCDFE6;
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
