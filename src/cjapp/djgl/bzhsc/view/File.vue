<template>
  <article>
    <single-page>
      <div slot="header">
        <div style="height: 15px;"></div>
        <div style="width: 500px;">
            <el-form
                :model="dataForm"
                ref="dataForm"
                label-position="right"
                label-width="120px"
                status-icon>
                <el-row>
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
                        <el-button size="small" slot="trigger" type="primary">选择文件</el-button>
                        当前文件类别:<el-button size="small" type="primary" @click="dialogVisible = true">{{fileAaa}}</el-button>
                        <el-button style="margin-left: 10px;" type="success" @click="submitUpload">上传</el-button>
                        <!-- <el-button :disabled="fileList.length === 0"
                                style="margin-left: 10px;"
                                size="small"
                                type="warning"
                                @click="uploadRemoveCallback">撤回上传</el-button> -->

                    </el-upload>
                    <!-- <el-form-item style="margin-top: 10px;margin-left: -20px;" label="当前文件类别" prop="fileAaa">
                        <el-tag>{{fileAaa}}</el-tag>
                    </el-form-item> -->
                </el-row>
            </el-form>

            <el-dialog
                title="选择文件类别"
                :visible.sync="dialogVisible"
                width="30%">
                <el-select v-model="fileAaa" placeholder="请选择">
                    <el-option
                        v-for="item in fileoptions"
                        :key="item.value"
                        :label="item.label"
                        :value="item.value">
                    </el-option>
                </el-select>
                <span slot="footer" class="dialog-footer">
                    <el-button @click="dialogVisible = false">取 消</el-button>
                    <el-button type="primary" @click="dialogVisible = false">确 定</el-button>
                </span>
            </el-dialog>
        </div>
        <el-form :inline="true" :model="formInline">
            <div style="height: 13px;"></div>
            <el-form-item label="文件名称：">
                <el-input clearable v-model="formInline.fileName" placeholder="请输入文件名称"></el-input>
            </el-form-item>
            <el-button size="mini" type="primary" @click="onSubmit">查询</el-button>
            <el-button size="mini" type="primary" @click="refresh()">重置</el-button>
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
        <vxe-table-column title="序号" type="seq" fixed="left"></vxe-table-column>
        <vxe-table-column title="ID" field="id" :show-overflow-tooltip="true" v-if="false"></vxe-table-column>
        <vxe-table-column title="类别" field="fileAaa" :show-overflow-tooltip="true"></vxe-table-column>
        <vxe-table-column title="名称" field="fileName" :show-overflow-tooltip="true"></vxe-table-column>
        <vxe-table-column title="类型" field="fileType" :show-overflow-tooltip="true"></vxe-table-column>
        <vxe-table-column title="路径" field="filePath" :show-overflow-tooltip="true"></vxe-table-column>
        <vxe-table-column title="日期" field="fileDate" :show-overflow-tooltip="true"></vxe-table-column>
        <vxe-table-column title="文件大小" field="fileSize" :show-overflow-tooltip="true"></vxe-table-column>
        <vxe-table-column title="上传者" field="userName" :show-overflow-tooltip="true"></vxe-table-column>
        <vxe-table-column title="下载" fixed="right" header-align="center" align="center" width="150px">
            <template slot-scope="scope">
                <el-button size="mini" type="primary" @click="downloadHandle(scope.row.filePath)">下载</el-button>
                <el-button size="mini" type="primary" @click="deleteHandle(true,scope.row.id,scope.row.fileName)">删除</el-button>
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
export default {
  name: 'File',//标准化手册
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
        ]
    }
  },
  created () {
    (this.uploadUrl = this.appHttp.adornAppUrl("/file/b")),
    this.getDataList();
  },
  methods: {
    refresh(){},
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
    onSubmit(){
        this.getDataList();
    },
    getDataList(){
        var json = JSON.stringify(this.formInline);
        this.dataList = []
        this.dataListLoading = true
        this.appHttp({
            url: this.appHttp.adornAppUrl('/file/getFileList'),
            method: 'get',
            params: this.appHttp.adornParams({
                current: this.current,
                size: this.size,
                searchModel: json
            })
        }).then(({data}) => {
            console.log("文件：",data);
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
            url: this.appHttp.adornAppUrl('/file/update'),
            method: 'post',
            data: formDate
        }).then(({data}) => {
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
            url: this.appHttp.adornAppUrl('/file/download'),
            method: 'get',
            responseType: "blob",
            params: this.appHttp.adornParams({
                filePath: f,
            })
        // }).then(({res}) => {
        }).then(res => {
            console.log(res);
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
              URL.revokeObjectURL(elink);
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
            url: this.appHttp.adornAppUrl('/file/delete'),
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