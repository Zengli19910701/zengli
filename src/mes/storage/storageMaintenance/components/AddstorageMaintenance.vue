<template>
  <el-dialog
    :title="isInserting ? '新增' : '修改'"
    :close-on-click-modal="false"
    :visible.sync="visible"
    width="750px"
    append-to-body
  >
    <el-form
      :model="dataForm"
      :rules="dataRule"
      ref="dataForm"
      @keyup.enter.native="dataFormSubmit()"
      label-width="100px"
    >
      <el-row>
        <el-col :span="12">
          <el-form-item label="库房" prop="whid">
            <el-select
              v-model="dataForm.whid"
              clearable
              filterable
              default-first-option
              placeholder="请选择物料类别"
              size="small"
              @change="selectwllb"
            >
              <el-option label="材料库" value="4"></el-option>
              <el-option label="成品/配套库" value="6"></el-option>
              <el-option label="成品库" value="7"></el-option>
              <el-option label="刀具工装库" value="8"></el-option>
              <el-option label="设备备件库" value="9"></el-option>
              <el-option label="半成品库" value="11"></el-option>
              <el-option label="废品库" value="14"></el-option>
              <el-option label="售后备件库" value="17"></el-option>
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="库位类别" prop="ktype">
            <el-select
              v-model="dataForm.ktype"
              clearable
              filterable
              default-first-option
              placeholder="请选择库位类别"
              size="small"
              @change="selectktype"
            >
              <el-option label="普通库位" value="1"></el-option>
              <el-option label="机床库位" value="0"></el-option>
            </el-select>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="12">
          <el-form-item label="库位编码" prop="psname">
            <el-input
              class="input"
              style="font-color: red"
              placeholder="请输入库位编码"
              v-model="dataForm.psname"
            >
            </el-input>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="库位名称" prop="psdesc">
            <el-input
              class="input"
              placeholder="请输入库位名称"
              style="font-color: red"
              v-model="dataForm.psdesc"
            >
            </el-input>
          </el-form-item>
          <!-- <el-form-item label="库位备注" prop="psnote">
            <el-input
              class="input"
              style="font-color: red"
              placeholder="请输入库位备注"
              v-model="dataForm.psnote"
            >
            </el-input>
          </el-form-item> -->
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="12">
          <el-form-item label="存放地点" prop="psnote">
            <el-select
              clearable
              v-model="dataForm.psnote"
              filterable
              default-first-option
              placeholder="选择存放地点"
              size="small"
            >
              <el-option
                v-for="item in psNoteData"
                :key="item.PSNOTE"
                :label="item.PS_NOTE"
                :value="item.PSNOTE"
              >
              </el-option>
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item
            label="最大允许存放数量/批次"
            prop="maxQty"
            label-width="170px"
          >
            <el-input
              class="input"
              placeholder="请输入最大数量"
              style="font-color: red"
              v-model="dataForm.maxqty"
            >
            </el-input>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="12">
          <el-form-item label="创建人" prop="createman">
            <el-input
              class="input"
              disabled
              style="font-color: red"
              v-model="dataForm.createman"
            >
            </el-input>
          </el-form-item>
          <!-- <el-form-item label="库位类别" prop="ktype">
            <el-select
              v-model="dataForm.ktype"
              clearable
              filterable
              default-first-option
              placeholder="请选择库位类别"
              size="small"
            >
              <el-option label="普通库位" value="1"></el-option>
              <el-option label="机床库位" value="0"></el-option>
            </el-select>
          </el-form-item> -->
        </el-col>
        <el-col :span="12">
          <el-form-item label="AGV位置">
            <el-input
              class="input"
              style="font-color: red"
              placeholder="请输入AGV位置"
              v-model="dataForm.agvlocation"
            >
            </el-input>
          </el-form-item>
        </el-col>
      </el-row>
    </el-form>
    <span slot="footer" class="dialog-footer">
      <el-button @click="visible = false" style="width: 70px">取消</el-button>
      <el-button
        class="button2"
        type="primary"
        @click="dataFormSubmit()"
        :disabled="isSubmitDisable"
        >确定</el-button
      >
    </span>
  </el-dialog>
</template>


<script>
//import { get } from "xe-utils";

export default {
  name: "addOrUpdate",
  data() {
    return {
      //登录人
      userInfo: "",
      psNoteData: [],
      //表单重复提交
      isSubmitDisable: false,
      isInserting: true,
      id: "",
      visible: false,
      //message实例容器  用于关闭上一个message
      messageBox: null,
      dataForm: {
        whid: "",
        psname: "",
        psdesc: "",
        psnote: "",
        maxqty: "",
        createman: "",
        ktype: "",
        agvlocation: "",
      },
      dataRule: {
        whid: [{ required: true, message: "库房不能为空", trigger: "blur" }],
        psname: [
          { required: true, message: "库位编码不能为空", trigger: "blur" },
        ],
        psdesc: [
          { required: true, message: "库位名称不能为空", trigger: "blur" },
        ],
        maxqty: [
          { required: true, message: "最大存放量不能为空", trigger: "blur" },
        ],
        ktype: [
          { required: true, message: "库位类别不能为空", trigger: "blur" },
        ],
        psnote: [
          { required: true, message: "存放地点不能为空", trigger: "blur" },
        ],
      },
    };
  },
  methods: {
    init(flag, row) {
      this.isInserting = flag === "0" || flag === undefined;
      this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
      this.visible = true;
      // 新增
      if (this.isInserting) {
        this.dataForm.createman = this.userInfo.user.userName;
        this.dataForm.id = "";
        this.dataForm.whid = "";
        this.dataForm.psname = "";
        this.dataForm.psdesc = "";
        this.dataForm.psnote = "";
        this.dataForm.maxqty = "";
        this.dataForm.ktype = "";
        this.dataForm.agvlocation = "";
      } else {
        this.id = row.id;
        this.dataForm = row;
        console.log("this.dataForm:" + JSON.stringify(this.dataForm));
      }
    },

    selectwllb(val) {
      this.whid = val;
      this.dataForm.psname = "";
      this.dataForm.psdesc = "";
      this.dataForm.psnote = "";
      this.dataForm.ktype = "";
      this.psNoteData = [];
      // this.getpsNoteData();
    },

    selectktype(val) {
      this.ktype = val;
      this.dataForm.psname = "";
      this.dataForm.psdesc = "";
      this.dataForm.psnote = "";
      this.psNoteData = [];
      this.getpsNoteData();
    },

    getpsNoteData() {
      this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
      this.appHttp({
        url: this.appHttp.adornAppUrl("/materialIn/getNoteData1"),
        method: "get",
        params: this.appHttp.adornParams({
          userId: this.userInfo.user.userName,
          wllb: this.dataForm.whid,
          ktype: this.dataForm.ktype,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          if (data.map !== undefined) {
            this.psNoteData = data.map.psNotelist;
            console.log("22222222222:" + JSON.stringify(this.psNoteData));
          } else {
            this.psNoteData = [];
          }
        } else {
          this.psNoteData = [];
        }
      });
    },

    // 表单提交
    dataFormSubmit() {
      this.isSubmitDisable = true;
      if (this.dataForm.agvlocation == null) {
        this.dataForm.agvlocation = "";
      }
      if (this.dataForm.psnote == null) {
        this.dataForm.psnote = "";
      }
      this.$refs["dataForm"].validate((valid) => {
        if (valid) {
          console.log("dataForm:" + JSON.stringify(this.dataForm));
          this.appHttp({
            url: this.appHttp.adornAppUrl("/storageMaintenance"),
            method: "post",
            data: this.appHttp.adornParams({
              id: this.dataForm.id,
              whId: this.dataForm.whid,
              psName: this.dataForm.psname,
              psDesc: this.dataForm.psdesc,
              psNote: this.dataForm.psnote,
              maxQty: this.dataForm.maxqty,
              createman: this.dataForm.createman,
              ktype: this.dataForm.ktype,
              agvLocation: this.dataForm.agvlocation,
            }),
          }).then(({ data }) => {
            if (data && data.code === 40000) {
              this.messageBox && this.messageBox.close();
              this.messageBox = this.$message({
                message: data.msg,
                type: "success",
                onClose: () => {},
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