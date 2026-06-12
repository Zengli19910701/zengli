<template>
    <el-dialog
            title="移动节点"
            :close-on-click-modal="false"
            custom-class="body-reset"
            append-to-body
            :visible.sync="visible"
            width="1000px">
        <el-row class="mod-bom">
            <el-form :model="dataForm" ref="dataForm" @keyup.enter.native="dataFormSubmit()"
                     label-width="120px">
                <el-col :span="24">
                    <el-form-item label="节点名称" prop="name">
                        <el-input v-model.trim="dataForm.name" :disabled="true"
                                  placeholder="节点名称"></el-input>
                    </el-form-item>
                </el-col>
                <el-col :span="24">
                    <el-form-item label="变更前上级节点" prop="parentName">
                        <el-input v-model.trim="dataForm.parentName" :disabled="true"
                                  placeholder="一级菜单"
                                  class="menu-list__input"></el-input>
                    </el-form-item>
                </el-col>
                <el-col :span="24">
                    <el-form-item label="变更后上级节点" prop="aftParentName">
                        <el-input v-model.trim="dataForm.aftParentName"
                                  placeholder="点击选择上级节点"
                                  @focus="showTree = true" :readonly="true"
                                  class="bom-list__input"></el-input>
                    </el-form-item>
                </el-col>
            </el-form>
        </el-row>
        <span slot="footer" class="dialog-footer">
          <el-button @click="visible = false">取消</el-button>
          <el-button type="primary" @click="dataFormSubmit()">确定</el-button>
       </span>
        <el-dialog
                @opened="categoryTreeSetCurrentNode"
                title="节点树"
                :visible.sync="showTree"
                width="30%"
                append-to-body>
            <el-tree
                    :data="treeData"
                    :props="defaultProps"
                    node-key="id"
                    ref="categoryTree"
                    @current-change="categoryTreeCurrentChangeHandle"
                    :default-expand-all="true"
                    :highlight-current="true"
                    :expand-on-click-node="false">
            </el-tree>
        </el-dialog>

    </el-dialog>
</template>

<script>
    export default {
        name: "categoryMove",
        data() {
            return {
                visible: false,
                //message实例容器  用于关闭上一个message
                messageBox: null,
                dataForm: {
                    id: '',
                    name: '',
                    befParentId: '0',
                    parentName: '',
                    aftParentId: '',
                    aftParentName: '',
                    childIdList: []
                },
                showTree: false,

                treeData: [
                    {
                        id: '0',
                        name: '一级菜单',
                        children: []
                    },
                ],

                defaultProps: {
                    label: 'name',
                    children: 'children'
                }

            }
        },
        methods: {
            init(id, parentId,categoryName, sortPath) {
                if (this.$refs['dataForm'] !== undefined) {
                    this.$refs['dataForm'].resetFields()
                }
                this.dataForm.id = id
                this.dataForm.befParentId = parentId;
                this.dataForm.name = sortPath + ' ' +  categoryName;
                if (parentId) {
                    this.appHttp({
                        url: this.appHttp.adornAppUrl('/knowledgeCategory/' + parentId),
                        methods: 'get'
                    }).then(({data}) => {
                        if (data && data.code === 40000) {
                            this.dataForm.parentName = data.instance.sortPath + ' ' + data.instance.categoryName
                        }
                    });
                } else {
                    this.dataForm.parentName = '顶级分类'
                }
                this.appHttp({
                    url: this.appHttp.adornAppUrl(`/knowledgeCategory/queryChildIdList/`+id),
                    method: 'get',
                    // params: this.appHttp.adornParams({
                    //     'id': this.dataForm.id,
                    // })
                }).then(({data}) => {
                    if (data && data.code == 40000) {
                        this.dataForm.childIdList = data.childIdList;
                        this.getTreeData()
                    } else {
                        this.messageBox && this.messageBox.close();
                        this.messageBox = this.$message.error(data.msg)
                    }
                })

                this.getTreeData();
                this.dataForm.aftParentId = ''
                this.dataForm.aftParentName = ''
                this.visible = true
            },


            getTreeData() {
                this.treeData[0].children = []
                this.appHttp({
                    url: this.appHttp.adornAppUrl('/knowledgeCategory/queryTree'),
                    method: 'get',
                    params: this.appHttp.adornParams({

                    })
                }).then(({data}) => {
                    if (data && data.code === 40000) {
                        console.log(data)
                        this.treeData[0].children = data.list
                    } else {
                        this.treeData[0].children = []
                    }
                })
            },
            // 节点树选中
            categoryTreeCurrentChangeHandle(data) {
                console.log(data)
                this.dataForm.aftParentId = data.id
                this.dataForm.aftParentName = data.name
                this.showTree = false
            },
            // 节点树设置当前选中节点
            categoryTreeSetCurrentNode() {
                this.$refs.categoryTree.setCurrentKey(this.dataForm.befParentId)
            },
            dataFormSubmit() {
                if (this.dataForm.aftParentId === ''&&this.dataForm.aftParentName === '') {
                    this.messageBox && this.messageBox.close();
                    this.messageBox = this.$message({
                        message: '请选择变更后的上级节点',
                        type: 'warning',
                        duration: 1500
                    });
                    return
                }
                if (this.dataForm.aftParentId === this.dataForm.befParentId) {
                    this.messageBox && this.messageBox.close();
                    this.messageBox = this.$message({
                        message: '变更前与变更后的上级节点相同',
                        type: 'warning',
                        duration: 1500
                    });
                    return
                }
                if (this.dataForm.aftParentId === this.dataForm.id) {
                    this.messageBox && this.messageBox.close();
                    this.messageBox = this.$message({
                        message: '自身节点不可选择为上级节点',
                        type: 'warning',
                        duration: 1500
                    });
                    return
                }

                if (this.dataForm.childIdList.length > 0) {
                    let existFlg = false
                    this.dataForm.childIdList.forEach(cid => {
                        if (cid === this.dataForm.aftParentId) {
                            existFlg = true
                        }
                    })
                    if (existFlg) {
                        this.messageBox && this.messageBox.close();
                        this.messageBox = this.$message({
                            message: '不可选择子节点作为上级节点',
                            type: 'warning',
                            duration: 1500
                        });
                        return
                    }
                }


                this.appHttp({
                    url: this.appHttp.adornAppUrl('/knowledgeCategory'),
                    method: 'put',
                    data: this.appHttp.adornParams({
                        'id': this.dataForm.id,
                        'parentId': this.dataForm.aftParentId,
                    })
                }).then(({data}) => {
                    if (data && data.code === 40000) {
                        this.messageBox && this.messageBox.close();
                        this.messageBox = this.$message({
                            message: '操作成功',
                            type: 'success',
                            duration: 1500,
                            onClose: () => {
                            }
                        });
                        this.visible = false
                        this.$emit('refreshDataList')
                    } else {
                        this.messageBox && this.messageBox.close();
                        this.messageBox = this.$message.error(data.msg)
                    }
                })
            }
        }
    }
</script>

<style lang="scss">
    .mod-bom {
        max-height: 400px;
        overflow-y: auto;
        padding: 10px 15px;

        .bom-list__input,
        .icon-list__input {
            > .el-input__inner {
                cursor: pointer;
            }
        }

        &__icon-popover {
            max-width: 370px;
        }

        &__icon-list {
            max-height: 180px;
            padding: 0;
            margin: -8px 0 0 -8px;

            > .el-button {
                padding: 8px;
                margin: 8px 0 0 8px;

                > span {
                    display: inline-block;
                    vertical-align: middle;
                    width: 18px;
                    height: 18px;
                    font-size: 18px;
                }
            }
        }

        .icon-list__tips {
            font-size: 18px;
            text-align: center;
            color: #e6a23c;
            cursor: pointer;
        }
    }
</style>

