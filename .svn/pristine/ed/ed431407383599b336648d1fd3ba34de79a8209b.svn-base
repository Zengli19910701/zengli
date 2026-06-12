<template>
  <article>
     <!-- 弹窗，学习资料-->
     <FileChildren ref="FileChildren" @refreshDataList="getDataList"></FileChildren>

    <single-page>
      <div slot="header">
        <el-dialog
            title="上传文件"
            :visible.sync="dialogVisible"
            width="30%">
            <el-form
            :model="dataForm"
            ref="dataForm"
            label-position="right"
            label-width="120px"
            status-icon>
                <el-row>
                    <el-form-item label="选择文件:">
                        <el-upload
                            name="file"
                            :action="uploadUrl"
                            :file-list="fileList"
                            :on-change="handleChange"
                            :on-remove="handleRemove"
                            :on-exceed="handleExceed"
                            multiple
                            :limit="3"
                            :auto-upload="false">
                            <el-button size="small" slot="trigger" type="primary">点击选择上传文件</el-button>
                            <!-- <el-button :disabled="fileList.length === 0"
                                    style="margin-left: 10px;"
                                    size="small"
                                    type="warning"
                                    @click="uploadRemoveCallback">撤回上传</el-button> -->

                        </el-upload>
                    </el-form-item>
                    <el-form-item label="选择文件类别:">
                        <el-select v-model="fileAaa" placeholder="请选择文件类别">
                            <el-option
                                v-for="item in fileoptions"
                                :key="item.value"
                                :label="item.label"
                                :value="item.value">
                            </el-option>
                        </el-select>
                    </el-form-item>
                </el-row>
            </el-form>

            <span slot="footer" class="dialog-footer">
                <el-button @click="dialogVisible = false">取 消</el-button>
                <el-button type="primary" @click="submitUpload">上 传</el-button>
            </span>
        </el-dialog>
        <el-form :inline="true" :model="formInline">
            <div style="height: 13px;"></div>
            <el-form-item label="文件名称：">
                <el-input clearable v-model="formInline.fileName" placeholder="请输入文件名称"></el-input>
            </el-form-item>
            <el-button size="mini" type="primary" @click="getDataList">查询</el-button>
            <el-button size="mini" type="primary" @click="refresh()">刷新</el-button>
            <el-button size="mini" type="success" @click="dialogVisible = true">上传</el-button>
        </el-form>
      </div>
      <vxe-table
        slot="body"
        align="center"
        size="mini"
        show-overflow
        :print-config="{}"
        :export-config="{}"
        highlight-current-row
        highlight-current-column
        resizable
        row-key
        :loading="dataListLoading"
        :data="dataList" 
      >
        <vxe-table-column title="ID" field="fileId" :show-overflow-tooltip="true"></vxe-table-column>
        <vxe-table-column title="类别" field="fileAaa" :show-overflow-tooltip="true">
            <template slot-scope="scope">
                <el-tag v-if="scope.row.fileAaa === 'GRASSROOTS'" type="primary" effect="dark">基层党委标准化手册</el-tag>
                <el-tag v-if="scope.row.fileAaa === 'PARTYBRANCH'" type="primary" effect="dark">党支部标准化手册</el-tag>
                <el-tag v-if="scope.row.fileAaa === 'GENERAL'" type="primary" effect="dark">党总支标准化手册</el-tag>
                <el-tag v-if="scope.row.fileAaa === 'TEMPPARTYBRANCH'" type="primary" effect="dark">临时党支部准化手册</el-tag>
            </template>
        </vxe-table-column>
        <vxe-table-column title="名称" field="fileName" :show-overflow-tooltip="true"></vxe-table-column>
        <vxe-table-column title="类型" field="fileType" :show-overflow-tooltip="true"></vxe-table-column>
        <vxe-table-column title="路径" field="fileUrl" :show-overflow-tooltip="true"></vxe-table-column>
        <vxe-table-column title="日期" field="createTime" :show-overflow-tooltip="true"></vxe-table-column>
        <vxe-table-column title="文件大小" field="fileSize" :show-overflow-tooltip="true"></vxe-table-column>
        <!-- <vxe-table-column title="上传者" field="userName" :show-overflow-tooltip="true"></vxe-table-column> -->
        <vxe-table-column title="下载" fixed="right" header-align="center" align="center" width="250px">
            <template slot-scope="scope">
                <el-button size="mini" type="primary" @click="downloadHandle(scope.row.fileUrl)">下载</el-button>
                <el-button size="mini" type="primary" @click="xxzl(scope.row.fileId)">章节目录</el-button>
                <el-button size="mini" type="primary" @click="deleteHandle(true,scope.row.fileId,scope.row.fileName)">删除</el-button>
            </template>
        </vxe-table-column>

      </vxe-table>
      <vxe-pager
        slot="footer"
        perfect
        size="small"
        :current-page="current"
        :page-size="size"
        :total="total"
        :layouts="['PrevPage','JumpNumber','NextPage','FullJump','Sizes','Total',]"
        @page-change="currentChangeHandle"
      ></vxe-pager>
    </single-page>
  </article>
</template>
<script>
import FileChildren from '../components/FileChildren'

export default {
  name: 'File',
  data () {
    return {
        //message实例容器  用于关闭上一个message
        messageBox: null,
        dataForm: {
            file: '',
        },
        formInline:{
            fileName: "",
        },
        uploadUrl: '',
        fileList: [],
        currentFile: [],
        dataList:[{fileName:"222",fileType:"333",filePath:"111"}],
        current: 1,
        size: 10,
        total: 0,
        dataListLoading: false,

        //选择文件类型弹窗
        dialogVisible: false,
        //文件类别
        fileAaa:'党支部标准化手册',
        fileoptions: [
            {value: '党支部标准化手册',label: '党支部标准化手册'},
            {value: '基层党委标准化手册',label: '基层党委标准化手册'},
            {value: '党总支标准化手册',label: '党总支标准化手册'},
            {value: '临时党支部准化手册',label: '临时党支部准化手册'},
        ]
    }
  },
  components: {
    FileChildren
  },
  created () {
    (this.uploadUrl = this.appHttp.adornAppUrl("/Standardmanual/b")),
    this.getDataList();
  },
  methods: {
    refresh(){
        this.formInline.fileName=''
        this.getDataList();
    },
    //每页数
    sizeChangeHandle(val) {
        this.size = val
        this.current = 1
        this.getDataList()
    },
    //分页改变
    currentChangeHandle({type, currentPage, pageSize}) {
        if (type === "current") {
            this.current = currentPage;
            this.getDataList();
        } else {
            this.sizeChangeHandle(pageSize);
        }
    },
    getDataList(){
        var json = JSON.stringify(this.formInline);
        this.dataList = []
        this.dataListLoading = true
        this.appHttp({
            url: this.appHttp.adornAppUrl('/Standardmanual/getFileList'),
            method: 'get',
            params: this.appHttp.adornParams({
                current: this.current,
                size: this.size,
                searchModel: json
            })
        }).then(({data}) => {
            console.log("标准化手册：",data);
            if (data && data.code === 40000) {
                if (data.page !== undefined) {
                    this.dataList = data.page.records
                    this.total = data.page.total
                } else {
                    this.dataList = []
                    this.total = 0
                }
            } else {
            this.dataList = []
            }
            this.dataListLoading = false
        })
    },

    handleChange(file,fileList){
        this.currentFile.push(file);
    },
    handleRemove(file,fileList){
        this.currentFile = this.currentFile.filter(function (item) {
            return item.name != file.name;
        });
    },
    handleExceed(file,fileList){
        this.$message.warning(
            `当前限制选择3个文件、本次选择了${file.length}个文件、共选择了${fileList.length+1}个文件`
        );
    },
    xxzl(fileId){
        this.$nextTick(() => {
            this.$refs.FileChildren.init(fileId)
        })
    },
      
    //上传
    submitUpload(){
        if(this.currentFile.length === 0){
            this.$message.warning(`当前选择了0个文件`);
            return;
        }
        this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
        let formDate = new FormData();
        formDate.append("userId",this.userInfo.user.userName);
        formDate.append("fjmainid",'');
        formDate.append("fileAaa",this.fileAaa);
        // formDate.append("userId",this.userInfo.user.userName);
        let key;
        for (key in this.currentFile){
            formDate.append("currentFile",this.currentFile[key].raw);
        }
        console.log(formDate);
        this.appHttp({
            url: this.appHttp.adornAppUrl('/Standardmanual/update'),
            method: 'post',
            data: formDate
        }).then(({data}) => {
            this.dialogVisible = false
            console.log(data);
            if (data && data.code === 40000) {
                this.messageBox && this.messageBox.close()
                this.messageBox = this.$message({
                message: '文件上传成功',
                type: 'success',
                //duration: 1500,
                onClose: () => {
                }
                })
                this.getDataList()
            } else {
                this.messageBox && this.messageBox.close()
                this.messageBox = this.$message.error(data.msg)
            }
            this.fileList = [];
            this.currentFile = [];
            this.getDataList();
        });
    },
    //下载
    downloadHandle(filePath){
        const f = filePath.replaceAll(/\+/g,"%20");
        this.appHttp({
            url: this.appHttp.adornAppUrl('/Standardmanual/download'),
            method: 'get',
            responseType: "blob",
            params: this.appHttp.adornParams({
                filePath: f,
            })
        }).then((res) => {
            const content = res.data;
            const blob = new Blob ([content], {type:"application/octet-stream"});
            console.log("blob：",blob);
            const fileName = filePath.slice(
              filePath.lastIndexOf("\\")+1,
              filePath.length
            );

            if("download" in document.createElement("a")){
              const elink = document.createElement("a");
              elink.download = fileName;
              elink.style.display = "none";
              elink.href = URL.createObjectURL(blob);
              document.body.appendChild(elink);
              elink.click();
              URL.revokeObjectURL(elink.href);
              document.body.removeChild(elink);
            }else{
              alert("下载异常！请联系管理员")
            }

            
        })
    },
    /**
     * 删除方法
     * @param {Boolean} isAloneDelete 删除类型: 是否是单条删除
     * @param {String} id isAloneDelete为true的情况下使用
     * @param {Boolean} userName isAloneDelete为true的情况下使用
     * */
    deleteHandle(isAloneDelete, id, name) {
        let ids = isAloneDelete ? [id] : this.dataListSelectionsId
        let names = isAloneDelete ? [name] : this.dataListSelectionsName
        this.$confirm('p', '提示', {
            message: `
                            <p style="word-wrap:break-word">
                            您确定要对文件名称为&nbsp ${names.join(', ')} &nbsp的文件进行删除操作?
                            </p>
                        `,
            dangerouslyUseHTMLString: true,
            confirmButtonText: '确定',
            cancelButtonText: '取消',
            type: 'warning'
        }).then(() => {
            this.appHttp({
            url: this.appHttp.adornAppUrl('/Standardmanual/delete'),
            method: 'delete',
            data: this.appHttp.adornParams(ids)
            }).then(result => {
            let data = result.data
            console.log(data);
            if (data && data.code === 40000) {
                this.messageBox && this.messageBox.close()
                this.messageBox = this.$message({
                message: '操作成功',
                type: 'success',
                //duration: 1500,
                onClose: () => {
                }
                })
                this.getDataList()
            } else {
                this.messageBox && this.messageBox.close()
                this.messageBox = this.$message.error(data.msg)
            }
            })
        }).catch(() => {
        })
    }    
  }
}
</script>