<template>
    <article>
        <el-col
                :span="24"
                class="right-card-content process-chart"
                ref="rightCardContent"
        >
            <el-card :style="elCardStyle" ref="flowBox" class="flow-box">
                <el-container style="height: 100%">
                    <el-header
                            :height="rightHeaderHeight+'px'"
                            :style="rightHeaderStyle"
                            class="flow-box__header"
                    >
                        <el-row>
<!--                            <el-col :span="16">-->
<!--                                <el-button-->
<!--                                        type="warning"-->
<!--                                        size="small"-->
<!--                                        @click="checkOutHandler()"-->
<!--                                >签出-->
<!--                                </el-button>-->
<!--                                <el-button-->
<!--                                        type="warning"-->
<!--                                        size="small"-->
<!--                                        @click="checkInHandler()"-->
<!--                                >签入-->
<!--                                </el-button>-->
<!--                                <el-button-->
<!--                                        type="success"-->
<!--                                        size="small"-->
<!--                                        @click="releaseFlowHandler()"-->
<!--                                >发布-->
<!--                                </el-button>-->
<!--                                <el-button-->
<!--                                        type="primary"-->
<!--                                        size="small"-->
<!--                                        @click="saveJsonHandler('0')"-->
<!--                                >保存-->
<!--                                </el-button>-->
<!--                                <el-button-->
<!--                                        type="primary"-->
<!--                                        size="small"-->
<!--                                        @click="recallHandler()"-->
<!--                                >撤回-->
<!--                                </el-button>-->
<!--                            </el-col>-->
                            <el-col :span="24" class="align-right" style="margin-top: 5px">
                                 <el-upload
                                      class="upload-demo"
                                      action="https://jsonplaceholder.typicode.com/posts/"
                                      :show-file-list="false"
                                      :on-success="handleAvatarSuccess"
                                      :before-upload="beforeAvatarUpload">
                                      <el-button size="small" type="primary">Excel上传</el-button>
                                    </el-upload>                             
                                    <el-button type="primary"
                                               icon="el-icon-view"
                                               title="展开全部"
                                               size="small"
                                               @click="$refs.xTree.setAllTreeExpand(true)">展开全部
                                    </el-button>
                                    <el-button
                                            style="margin-right: 12px"
                                            type="danger"
                                            :disabled="dataListSelectionsId.length <= 0"
                                            icon="el-icon-delete"
                                            title="删除选择节点"
                                            size="small"
                                            @click="deleteHandle(false,'','')">批量删除
                                    </el-button>
                                </el-col>
                        </el-row>
                    </el-header>
                    <el-main style="margin-top: 10px" class="flow-box__body">
                        <vxe-table
                                ref="xTree"
                                size="small"
                                border
                                auto-resize
                                show-overflow
                                row-id="id"
                                :data="bomTree"
                                @checkbox-change="selectionChangeHandle"
                                @checkbox-all="selectionChangeHandle"
                                :tree-config="{children: 'children', expandAll: true, line: true,}">
                            <vxe-table-column type="checkbox" width="60px" align="center"></vxe-table-column>
                            <vxe-table-column
                                    header-align="left"
                                    align="left"
                                    min-width="240"
                                    title="编码-名称"
                                    tree-node>
                                <template slot-scope="scope">
                                    <p class="key-name">
                                        {{ scope.row.name }}
                                    </p>
                                </template>
                            </vxe-table-column>
                            <vxe-table-column
                                    field="num"
                                    align="center"
                                    title="基础数量">
                            </vxe-table-column>
                            <vxe-table-column
                                    header-align="center"
                                    field="inventoryNo"
                                    align="center"
                                    title="存货编号">
                            </vxe-table-column>
                            <vxe-table-column
                                    header-align="center"
                                    align="center"
                                    title="规格型号"
                                    field="specifications"
                                    :show-overflow-tooltip="true">
                            </vxe-table-column>
                            <vxe-table-column
                                    field="isSelfmade"
                                    header-align="center"
                                    align="center"
                                    title="是否自制">
                                <template slot-scope="scope">
                                    <p v-if="scope.row.isSelfmade === '0'" style="color: red">✘</p>
                                    <p v-else-if="scope.row.isSelfmade === '1'" style="color: blue">✔
                                    </p>
                                </template>
                            </vxe-table-column>
                            <vxe-table-column
                                    v-if="editFlag"
                                    fixed="right"
                                    header-align="center"
                                    align="center"
                                    width="300"
                                    title="操作">
                                <template slot-scope="scope">
                                    <el-button
                                            :disabled="scope.row.parentId==='0'"
                                            size="mini"
                                            type="primary"
                                            title="修改"
                                            icon="el-icon-edit"
                                            @click="addOrUpdateHandle(scope.row.id,scope.row.isSelfmade,scope.row.name,'','',scope.row.inventoryId,scope.row.num)">
                                    </el-button>
                                    <el-button
                                            :disabled="scope.row.parentId==='0'"
                                            type="success"
                                            size="mini"
                                            icon="el-icon-plus"
                                            @click="addOrUpdateHandle('','-1','',scope.row.parentId,scope.row.versionId,'','')"
                                            title="新增同级节点">
                                    </el-button>
                                    <el-button
                                            :disabled="scope.row.isSelfmade == 0"
                                            type="success"
                                            size="mini"
                                            icon="el-icon-bottom-left"
                                            @click="addOrUpdateHandle('','-1','',scope.row.id,scope.row.versionId,'','')"
                                            title="新增下级节点">
                                    </el-button>
                                    <el-button
                                            :disabled="scope.row.parentId==''||scope.row.parentId==null"
                                            title="移动"
                                            size="mini"
                                            icon="el-icon-sort"
                                            type="info"
                                            @click="mvBOMShow(scope.row.id,scope.row.name,scope.row.inventoryName,scope.row.parentId,scope.row.parentName,scope.row.versionId)">
                                    </el-button>
                                    <el-button
                                            :disabled="scope.row.parentId==='0'"
                                            size="mini"
                                            type="danger"
                                            title="删除"
                                            icon="el-icon-delete"
                                            @click="deleteHandle(true,scope.row.id,scope.row.inventoryName)">
                                    </el-button>
                                    <p></p>
                                </template>
                            </vxe-table-column>
                        </vxe-table>
                        <AddBOM ref="AddBOM" @refreshDataList="getBomTree"></AddBOM>
                        <BOMMove ref="BOMMove" @refreshDataList="getBomTree"></BOMMove>
                    </el-main>
                </el-container>
            </el-card>
        </el-col>
    </article>
</template>

<script>
    import AddBOM from '../components/AddBOM'
    import BOMMove from '../components/BOMMove'

    export default {
        name: "BOMEditRouter",
        data() {
            return {
                editFlag: '',
                bomTree: [],
                dataListSelectionsId: [],
                dataListSelectionsName: [],

                elCardStyle: {
                    height: "100%",
                },

                rightHeaderStyle: {
                    padding: "5px 10px",
                    lineHeight: "40px",
                },
                rightHeaderHeight: 50,
            }
        },

        created() {
            this.versionId = this.$router.currentRoute.query.versionId
            this.editFlag = this.$router.currentRoute.query.editFlag
            this.getBomTree()
        },

        components:{
            AddBOM,
            BOMMove,
        },

        methods: {

            // 表格checkBox多选
            selectionChangeHandle(val) {
                this.dataListSelectionsId = []
                this.dataListSelectionsName = []
                for (let i = 0; i < val.records.length; i++) {
                    this.dataListSelectionsId.push(val.records[i].id)
                    this.dataListSelectionsName.push(val.records[i].inventoryName)
                    this.dataListSelectionsParentId.push(val.records[i].parentId)
                }
            },

            //获取bom树形数据
            getBomTree() {
                this.bomTree = []
                this.appHttp({
                    url: this.appHttp.adornAppUrl('/bom/queryBOMTreeList'),
                    method: 'get',
                    params: this.appHttp.adornParams({
                        'versionId': this.versionId
                    })
                }).then(({data}) => {
                    if (data && data.code === 40000) {
                        this.bomTree = data.list
                    } else {
                        this.bomTree = []
                    }
                })
            }
            ,

            // 新增 / 修改
            addOrUpdateHandle(id, isSelfmade, name, parentId, tecVersionId, inventoryId, num) {
                this.$nextTick(() => {
                    this.$refs.AddBOM.init(id, isSelfmade, name, parentId, tecVersionId, inventoryId, num)
                })
            }
            ,
            //BOM 移动界面打开
            mvBOMShow(id, name, inventoryName, parentId, parentName, versionId) {
                this.$refs.BOMMove.init(id, name, inventoryName, parentId, parentName, versionId);
            }
            ,
            /**
             * 删除方法
             * @param {Boolean} isAloneDelete 删除类型: 是否是单条删除
             * @param {String} id isAloneDelete为true的情况下使用
             * @param {Boolean} userName isAloneDelete为true的情况下使用
             * */
            deleteHandle(isAloneDelete, id, name) {
                let ids = ''
                for (var i = 0; i < this.dataListSelectionsId.length; i++) {
                    ids += this.dataListSelectionsId[i] + ",";
                }
                ids = isAloneDelete ? id : ids
                let names = isAloneDelete ? [name] : this.dataListSelectionsName
                if (isAloneDelete === false) {
                    this.dataListSelectionsParentId.forEach(item => {
                        if (item === "0") {
                            this.isRoot = true
                        }
                    });
                    if (this.isRoot) {
                        this.$message.error("根节点不能删除，请重新选择！")
                        this.isRoot = false
                        return
                    }
                }
                this.$confirm('p', '提示', {
                    message: `
                        <p style="word-wrap:break-word">
                        您确定要对名为&nbsp ${names.join(', ')} &nbsp的节点(包括子节点)进行删除操作?

                        </p>
                    `,
                    dangerouslyUseHTMLString: true,
                    confirmButtonText: '确定',
                    cancelButtonText: '取消',
                    type: 'warning'
                }).then(() => {
                    this.appHttp({
                        url: this.appHttp.adornAppUrl('/bom'),
                        method: 'delete',
                        data: this.appHttp.adornParams({ids: ids, versionId: this.versionId})
                    }).then(result => {
                        let data = result.data
                        if (data && data.code === 40000) {
                            this.messageBox && this.messageBox.close()
                            this.messageBox = this.$message({
                                message: '操作成功',
                                type: 'success',
                                //duration: 1500,
                                onClose: () => {
                                }
                            })
                            this.getBomTree()
                        } else {
                            this.messageBox && this.messageBox.close()
                            this.messageBox = this.$message.error(data.msg)
                        }
                    })
                }).catch(() => {
                });
            }
            ,
        }
    }
</script>

<style scoped>

</style>