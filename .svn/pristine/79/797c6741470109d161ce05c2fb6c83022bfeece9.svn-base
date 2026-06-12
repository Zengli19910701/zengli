<template>
  <el-dialog
    :title="isInserting ? '新增' : '修改'"
    :close-on-click-modal="false"
    :visible.sync="visible"
    width="800px"
    append-to-body
  >
    <el-form
      :model="dataForm"
      :rules="dataRule"
      ref="dataForm"
      @keyup.enter.native="dataFormSubmit()"
      label-width="150px"
    >
          <el-row>
        <el-col :span="11">
          <el-form-item label="模式编码" prop="shiftNo">
            <el-input
              v-model="dataForm.shiftNo"
              placeholder="出勤模式编码"
            ></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="11">
          <el-form-item label="模式名称" prop="shiftName">
            <el-input
              v-model="dataForm.shiftName"
              placeholder="出勤模式名称"
            ></el-input>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-form-item label="出勤区间1" prop="daterange1">
        <el-time-picker v-model="daterange1"
                        is-range
                        format="HH:mm"
                        start-placeholde="开始时间"
                        range-separator="至"
                        end-placeholde="结束时间"
                        placeholder="选择时间范围">
        </el-time-picker>
        </el-form-item>
      </el-row>
      <el-row>
        <el-form-item label="出勤区间2" prop="daterange2">
        <el-time-picker v-model="daterange2"
                        is-range
                        format="HH:mm"
                        start-placeholde="开始时间"
                        range-separator="至"
                        end-placeholde="结束时间"
                        placeholder="选择时间范围">
        </el-time-picker>
        </el-form-item>
      </el-row>
      <el-row>
        <el-form-item label="出勤区间3" prop="daterange3">
        <el-time-picker v-model="daterange3"
                        is-range
                        format="HH:mm"
                        start-placeholde="开始时间"
                        range-separator="至"
                        end-placeholde="结束时间"
                        placeholder="选择时间范围"
                        @change="changeTime"
                        >
        </el-time-picker>
        </el-form-item>
      </el-row>
      <el-row>
        <el-col :span="11">
          <el-form-item label="时长(h)" prop="during">
            <el-input
              v-model="dataForm.during"
              placeholder="时长(h)"
            ></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="11">
          <el-form-item label="数据状态" prop="datastatus">
            <el-radio-group v-model="dataForm.datastatus">
              <el-radio-button :label="1">使用</el-radio-button>
              <el-radio-button :label="0">禁用</el-radio-button>
            </el-radio-group>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="11">
          <el-form-item label="创建人" prop="createUserName">
            <el-input
              v-model="dataForm.createUserName"
              :disabled="true"
              placeholder="创建人"
            ></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="11">
          <el-form-item label="创建时间" prop="createTime">
            <el-date-picker v-model="dataForm.createTime"
                                  type="date"
                                  format="yyyy-MM-dd HH:mm:ss"
                                  value-format="yyyy-MM-dd HH:mm:ss"
                                  :disabled="true">
            </el-date-picker>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="22">
          <el-form-item label="备注">
            <el-input
              type="textarea"
              :autosize="{ minRows: 3, maxRows: 5 }"
              v-model="dataForm.remark"
              placeholder="备注"
            ></el-input> </el-form-item
        ></el-col>
      </el-row>
    </el-form>
    <span slot="footer" class="dialog-footer">
      <el-button @click="visible = false">取消</el-button>
      <el-button
        type="primary"
        @click="dataFormSubmit()"
        :disabled="isSubmitDisable"
        >确定</el-button
      >
    </span>
  </el-dialog>
</template>
​
<script>
export default {
  name: "add-or-update",
  data() {
    return {
      sectionList: "",
      //表单重复提交
      isSubmitDisable: false,
      isInserting: false,
      visible: false,
      //message实例容器  用于关闭上一个message
      messageBox: null,
      daterange1: [],
      daterange2: [],
      daterange3: [],
      userInfo: '',
      dataForm: {
        id: "",
        shiftNo: "",
        shiftName: "",
        shiftBlock: "",
        during: "",
        createUserName: "",
        createUserId: "",
        createTime:'',
        remark: "",
      },
      dataRule: {
        shiftNo: [
          { required: true, message: "编码不能为空", trigger: "blur" },
        ],
      },
    };
  },
    created() {
    this.userInfo = JSON.parse(sessionStorage.getItem('userInfo'))
  },
  methods: {
    init(id) {
      if (this.$refs["dataForm"] !== undefined) {
        this.$refs["dataForm"].resetFields();
      }
      this.isInserting = id === "" || id === undefined;
      this.dataForm.id = id;
      this.visible = true;

      // 新增
      if (this.isInserting) {
        this.dataForm.shiftNo = "";
        this.dataForm.shiftName = "";
        this.dataForm.shiftBlock = "";
        this.dataForm.during = "";
        this.dataForm.remark = "";
        this.dataForm.datastatus = "";
        this.dataForm.createUserId=this.userInfo.user.id;
        this.dataForm.createUserName=this.userInfo.user.realName;
        this.dataForm.createTime = this.dateFormat()
       
      } else {
        // 修改
        this.appHttp({
          url: this.appHttp.adornAppUrl("/apsBasShift/" + this.dataForm.id),
          methods: "get",
        }).then(({ data }) => {
          if (data && data.code === 40000) {
            // console.log('data.instance:'+JSON.stringify(data))
            this.dataForm = data.instance;
            // this.dataForm.projectNo = data.instance.projectNo;
            // this.dataForm.projectName = data.instance.projectName;
            // this.dataForm.projectState = data.instance.projectState;
            // this.dataForm.dhkh = data.instance.dhkh;
            // this.dataForm.jhsl= data.instance.jhsl;
            // this.dataForm.jldw= data.instance.jldw;
            // this.dataForm.jhkgsj= data.instance.jhkgsj;
            // this.dataForm.jhwgsj= data.instance.jhwgsj;

            // // this.dataForm.qwjfq = data.instance.qwjfq;
            // // this.dataForm.protype = data.instance.protype;
            // this.dataForm.productNo = data.instance.productNo;
            // this.dataForm.productName = data.instance.productName;

            // this.dataForm.shipNo = data.instance.shipNo;
            // this.dataForm.shipOwner = data.instance.shipOwner;
            // this.dataForm.timeLimit = data.instance.timeLimit;
            // this.dataForm.mainDept = data.instance.mainDept;

            // this.dataForm.isOnMes = data.instance.isOnMes;
            // this.dataForm.isOnErp = data.instance.isOnErp;
            // this.dataForm.isgz=data.instance.isgz;
          }
        });
      }
    },
    dateFormat() {
          let date = new Date();
          let year = date.getFullYear();
          let month = date.getMonth() + 1 < 10 ? "0" + (date.getMonth() + 1) : date.getMonth() + 1;
          let day = date.getDate() < 10 ? "0" + date.getDate() : date.getDate();
          let hours = date.getHours() < 10 ? "0" + date.getHours() : date.getHours();
          let minutes = date.getMinutes() < 10 ? "0" + date.getMinutes() : date.getMinutes();
          let seconds = date.getSeconds() < 10 ? "0" + date.getSeconds() : date.getSeconds();
          return year + "-" + month + "-" + day + " " + hours + ":" + minutes + ":" + seconds
      },
// 表单提交
    dataFormSubmit() {
      this.isSubmitDisable = true;
      this.$refs["dataForm"].validate((valid) => {
        if (valid) {
          this.appHttp({
            url: this.appHttp.adornAppUrl("/apsBasShift"),
            method: this.isInserting ? "post" : "put",
            data: this.appHttp.adornParams({
              shiftNo: this.dataForm.shiftNo,
              shiftName: this.dataForm.shiftName,
              shiftBlock: this.dataForm.shiftBlock,
              during: this.dataForm.during,
              createUserId: this.dataForm.createUserId,
              createUserName: this.dataForm.createUserName,
              createTime: this.dataForm.createTime,
              datastatus: this.dataForm.datastatus,
              remark: this.dataForm.remark,
            }),
          }).then(({ data }) => {
            if (data && data.code === 40000) {
              this.messageBox && this.messageBox.close();
              this.messageBox = this.$message({
                message: data.msg,
                type: "success",
                duration: 1500,
              });
              this.visible = false;
              this.$emit("refreshDataList");
            } else {
              this.messageBox && this.messageBox.close();
              this.messageBox = this.$message.error(data.msg);
            }
          });
        }
      });
      setTimeout(() => {
        this.isSubmitDisable = false;
      }, 500);
    },
  },
};
</script>