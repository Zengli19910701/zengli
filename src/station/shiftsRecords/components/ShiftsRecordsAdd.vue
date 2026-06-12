<template>
  <div class="bac">
    <br />
    <br />
    <h2>&nbsp;&nbsp;关重设备岗位交接记录表</h2>
    <br />
    <el-form
      :model="dataForm"
      ref="dataForm"
      @keyup.enter.native="saveadd()"
      style="padding-left: 10px"
    >
      <el-row>
        <el-col :span="22">
          <el-form-item
            label="班次"
            prop="resource"
            label-width="80"
            style="font-weight: bold"
          >
            <el-radio-group v-model="radio" size="small">
              <el-radio :label="0">白班</el-radio>
              <el-radio :label="1">中班</el-radio>
              <el-radio :label="2">夜班</el-radio>
            </el-radio-group>
          </el-form-item>
        </el-col>
        <el-col :span="2"
          ><el-form-item>
            <template>
              <el-button
                type="primary"
                class="button"
                :disabled="tinbao"
                round
                size="mini"
                @click="saveadd()"
                >保存
              </el-button>
            </template>
          </el-form-item></el-col
        >
      </el-row>
      <el-row class="boxzsy">
        <!-- :gutter="23" -->
        <el-col :span="2"
          ><el-form-item
            label="设备"
            label-width="90"
            style="padding-left: 45px; padding-top: 8px; font-weight: bold"
          ></el-form-item
        ></el-col>
        <el-col :span="4" class="box1y">
          <el-form-item
            label-width="80"
            style="padding-left: 10px; padding-top: 8px"
            prop="MACODICID"
          >
            <template>
              <el-select
                v-model="dataForm.MACODICID"
                placeholder="设备"
                clearable
                filterable
                default-first-option
                size="small"
                @change="selectChangemacodic"
                style="width: 90%"
              >
                <el-option
                  v-for="item in macodiceData"
                  :disabled="shebei"
                  :key="item.MACODICID"
                  :label="item.MACODICNEWNAME"
                  :value="item.MACODICID"
                >
                </el-option>
              </el-select> </template
          ></el-form-item>
        </el-col>

        <el-col :span="2"
          ><el-form-item label-width="90" prop="isqq"></el-form-item
        ></el-col>
        <el-col :span="7" class="box1y"
          ><el-form-item
            label="跟道卡、工票、确认表、记录表是否齐全："
            label-width="310"
            style="padding-left: 30px; padding-top: 8px"
            ><el-radio-group v-model="dataForm.isqq" size="small">
              <el-radio :label="1">是</el-radio>
              <el-radio :label="0">否</el-radio>
            </el-radio-group></el-form-item
          ></el-col
        >
        <el-col :span="2"
          ><el-form-item label-width="90" prop="isgvhl"></el-form-item
        ></el-col>
        <el-col :span="7"
          ><el-form-item
            label="工序内容是否合理："
            style="padding-left: 30px; padding-top: 8px"
            label-width="310"
            ><el-radio-group v-model="dataForm.isgvhl" size="small">
              <el-radio :label="1">&nbsp;&nbsp;是</el-radio>
              <el-radio :label="0">否</el-radio>
            </el-radio-group></el-form-item
          ></el-col
        ></el-row
      >
      <el-row class="boxzy">
        <el-col :span="2" class="box1s"
          ><el-form-item
            label-width="90"
            style="padding-left: 35px; padding-top: 8px; font-weight: bold"
          ></el-form-item>
          <el-form-item
            label="加工进度"
            label-width="90"
            style="padding-left: 45px; padding-top: 8px; font-weight: bold"
          ></el-form-item
        ></el-col>
        <el-col :span="4" class="box2sy">
          <el-form-item
            label-width="80"
            style="padding-left: 10px; padding-top: 8px"
            prop="type"
          >
            <el-checkbox-group
              v-model="dataForm.type"
              style="width: 90%"
              size="small"
            >
              <el-checkbox :label="0" style="display: block" :key="0"
                >加工准备确认</el-checkbox
              >
              <el-checkbox :label="1" style="display: block" :key="1"
                >技术状态确认</el-checkbox
              >
              <el-checkbox :label="2" :key="2">半加工</el-checkbox>
            </el-checkbox-group></el-form-item
          >
        </el-col>
        <el-col :span="2"
          ><el-form-item
            label-width="90"
            style="padding-left: 25px; padding-bottom: 1px; font-weight: bold"
          ></el-form-item
          ><el-form-item
            label-width="90"
            style="padding-left: 25px; padding-bottom: 1px; font-weight: bold"
          ></el-form-item>
          <el-form-item
            label-width="90"
            style="padding-left: 25px; padding-bottom: 1px; font-weight: bold"
          ></el-form-item>
          <el-form-item
            label="加工准备状态"
            label-width="90"
            style="padding-left: 30px; padding-bottom: 1px; font-weight: bold"
          ></el-form-item
        ></el-col>
        <el-col :span="7" class="box1yw2"
          ><el-form-item
            label="工艺文件是否齐全："
            label-width="310"
            style="padding-left: 30px; padding-top: 8px"
            prop="isgyqy"
            ><el-radio-group v-model="dataForm.isgyqy" size="small">
              <el-radio :label="1">是</el-radio>
              <el-radio :label="0">否</el-radio>
            </el-radio-group></el-form-item
          >
          <el-form-item
            prop="iszblqqq"
            label="工艺装备、专用刃量具是否齐全："
            label-width="310"
            style="padding-left: 30px; padding-top: 8px"
            ><el-radio-group v-model="dataForm.iszblqqq" size="small">
              <el-radio :label="1">是</el-radio>
              <el-radio :label="0">否</el-radio>
            </el-radio-group></el-form-item
          >
        </el-col>
        <el-col :span="2"
          ><el-form-item
            label-width="90"
            style="padding-left: 25px; padding-bottom: 1px; font-weight: bold"
          ></el-form-item
          ><el-form-item
            label-width="90"
            style="padding-left: 25px; padding-bottom: 1px; font-weight: bold"
          ></el-form-item>
          <el-form-item
            label-width="90"
            style="padding-left: 25px; padding-bottom: 1px; font-weight: bold"
          ></el-form-item>
          <el-form-item
            label="加工技术状态"
            label-width="90"
            style="padding-left: 30px; padding-bottom: 1px; font-weight: bold"
          ></el-form-item
        ></el-col>
        <el-col :span="7"
          ><el-form-item
            label="工艺装备、专用刃量具是否符合要求："
            style="padding-left: 30px; padding-top: 8px"
            label-width="310"
            prop="isfhyq"
            ><el-radio-group v-model="dataForm.isfhyq" size="small">
              <el-radio :label="1">&nbsp;&nbsp;是</el-radio>
              <el-radio :label="0">否</el-radio>
            </el-radio-group></el-form-item
          ><el-form-item
            label="通用刃量具是否符合要求："
            style="padding-left: 30px; padding-top: 8px"
            label-width="310"
            prop="isrjfhyq"
            ><el-radio-group v-model="dataForm.isrjfhyq" size="small">
              <el-radio :label="1">&nbsp;&nbsp;是</el-radio>
              <el-radio :label="0">否</el-radio>
            </el-radio-group></el-form-item
          ></el-col
        ></el-row
      >
      <el-row class="boxzsx">
        <el-col :span="2" class="box1s"
          ><el-form-item
            label-width="90"
            style="padding-left: 35px; padding-top: 8px; font-weight: bold"
          ></el-form-item
          ><el-form-item
            label="设备状态"
            label-width="90"
            style="padding-left: 45px; padding-top: 8px; font-weight: bold"
          ></el-form-item>
        </el-col>
        <el-col :span="4" class="box2syw"
          ><el-form-item
            label-width="90"
            style="padding-left: 35px; padding-top: 8px; font-weight: bold"
          ></el-form-item>
          <el-form-item
            label="设备是否正常："
            label-width="80"
            style="padding-left: 10px; padding-top: 8px"
            prop="issbzc"
          >
            <el-radio-group v-model="dataForm.issbzc" size="small">
              <el-radio :label="1">是</el-radio>
              <el-radio :label="0">否</el-radio>
            </el-radio-group></el-form-item
          >
        </el-col>

        <el-col :span="2"
          ><el-form-item
            label-width="90"
            style="padding-left: 25px; padding-bottom: 1px; font-weight: bold"
          ></el-form-item
        ></el-col>
        <el-col :span="7" class="box1yw"
          ><el-form-item
            label="通用刃具、量具是否齐全："
            label-width="310"
            style="padding-left: 30px; padding-top: 8px"
            prop="isdjqq"
            ><el-radio-group v-model="dataForm.isdjqq" size="small">
              <el-radio :label="1">是</el-radio>
              <el-radio :label="0">否</el-radio>
            </el-radio-group></el-form-item
          >
        </el-col>
        <el-col :span="2"
          ><el-form-item
            label-width="90"
            style="padding-left: 25px; padding-bottom: 1px; font-weight: bold"
          ></el-form-item>
        </el-col>
        <el-col :span="7"
          ><el-form-item
            label="上道工序复检内容是否合格："
            style="padding-left: 30px; padding-top: 8px"
            label-width="310"
            prop="issfhg"
            ><el-radio-group v-model="dataForm.issfhg" size="small">
              <el-radio :label="1">&nbsp;&nbsp;是</el-radio>
              <el-radio :label="0">否</el-radio>
            </el-radio-group></el-form-item
          ><el-form-item
            label="是否已装夹校正好："
            style="padding-left: 30px; padding-top: 8px"
            label-width="310"
            prop="issfjz"
            ><el-radio-group v-model="dataForm.issfjz" size="small">
              <el-radio :label="1">&nbsp;&nbsp;是</el-radio>
              <el-radio :label="0">否</el-radio>
            </el-radio-group></el-form-item
          ></el-col
        ></el-row
      >
      <el-row><el-form-item></el-form-item></el-row>

      <el-row class="box">
        <el-col :span="2"
          ><el-form-item></el-form-item><el-form-item></el-form-item
          ><el-form-item></el-form-item><el-form-item></el-form-item
          ><el-form-item></el-form-item><el-form-item></el-form-item
          ><el-form-item></el-form-item
          ><el-form-item
            label="半加工"
            label-width="70"
            style="padding-left: 50px; padding-top: 8px; font-weight: bold"
          ></el-form-item
        ></el-col>
        <el-col :span="4" class="box1yw3">
          <el-form-item
            label="已完成的加工内容(或工步)"
            label-width="210"
            style="padding-left: 10px; padding-top: 30px"
            prop="finiLaContent"
          >
            <el-input
              v-model="dataForm.finiLaContent"
              placeholder="已完成的加工内容(或工步)"
              type="textarea"
              style="width: 95%"
            ></el-input>
          </el-form-item>
          <el-form-item
            label="报检情况"
            label-width="210"
            style="padding-left: 10px"
            prop="ckSitu"
          >
            <el-input
              v-model="dataForm.ckSitu"
              placeholder="报检情况"
              type="textarea"
              style="width: 95%"
            ></el-input>
          </el-form-item>
          <el-form-item
            label="正在加工部位的当前尺寸"
            label-width="210"
            style="padding-left: 10px"
            prop="procMeasure"
          >
            <el-input
              v-model="dataForm.procMeasure"
              placeholder="正在加工部位的当前尺寸"
              type="textarea"
              style="width: 95%"
            ></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="3"
          ><el-form-item
            label="不合格内容描述"
            label-width="150"
            style="padding-left: 30px; padding-top: 45px; font-weight: bold"
          ></el-form-item>
          <el-form-item
            label="异常情况的具体描述"
            label-width="150"
            style="padding-left: 30px; padding-top: 20px; font-weight: bold"
          ></el-form-item>
          <el-form-item
            label="对确认为“否”的情况说明"
            label-width="150"
            style="padding-left: 25px; padding-top: 25px; font-weight: bold"
          ></el-form-item>
          <el-form-item
            label="其他需要交代的内容"
            label-width="150"
            style="padding-left: 30px; padding-top: 25px; font-weight: bold"
          ></el-form-item
        ></el-col>
        <el-col :span="4" class="box1yw3">
          <el-form-item prop="diDisQU"
            ><el-input
              v-model="dataForm.diDisQU"
              placeholder="不合格内容描述"
              type="textarea"
              style="padding-top: 35px; width: 95%"
            >
            </el-input
          ></el-form-item>
          <el-form-item prop="dAbnor"
            ><el-input
              v-model="dataForm.dAbnor"
              placeholder="异常情况的具体描述"
              type="textarea"
              style="padding-top: 5px; width: 95%"
            ></el-input
          ></el-form-item>
          <el-form-item prop="dNo"
            ><el-input
              v-model="dataForm.dNo"
              placeholder="对确认为“否”的情况说明"
              type="textarea"
              style="padding-top: 5px; width: 95%"
            ></el-input
          ></el-form-item>
          <el-form-item prop="dOther"
            ><el-input
              v-model="dataForm.dOther"
              placeholder="其他需要交代的内容"
              type="textarea"
              style="padding-top: 5px; width: 95%"
            ></el-input
          ></el-form-item>
        </el-col>
        <el-col :span="2"
          ><el-form-item
            label="本班操作者"
            label-width="100"
            style="padding-left: 40px; padding-top: 80px; font-weight: bold"
          >
          </el-form-item>
          <el-form-item
            label="下班操作者"
            label-width="100"
            style="padding-left: 40px; padding-top: 90px; font-weight: bold"
          ></el-form-item>
        </el-col>
        <el-col :span="1"
          ><el-form-item
            label="主岗"
            label-width="50"
            style="padding-left: 20px; padding-top: 60px"
          >
          </el-form-item>
          <el-form-item
            label="副岗"
            label-width="50"
            style="padding-left: 20px; padding-top: 10px"
          ></el-form-item>
          <el-form-item
            label="主岗"
            label-width="50"
            style="padding-left: 20px; padding-top: 30px"
          >
          </el-form-item>
          <el-form-item
            label="副岗"
            label-width="50"
            style="padding-left: 20px; padding-top: 10px"
          ></el-form-item>
        </el-col>
        <el-col :span="4">
          <el-form-item label-width="80" prop="useridbz">
            <template>
              <el-select
                v-model="dataForm.useridbz"
                clearable
                filterable
                default-first-option
                placeholder="主岗"
                size="small"
                @change="selectChangeuserbz"
                style="width: 90%; padding-top: 60px"
              >
                <el-option
                  v-for="item in userDatabz"
                  :key="item.USERID"
                  :label="item.USERNEWNAME"
                  :value="item.USERID"
                >
                </el-option>
              </el-select> </template
          ></el-form-item>
          <el-form-item label-width="80" prop="useridbf">
            <template>
              <el-select
                v-model="dataForm.useridbf"
                clearable
                filterable
                default-first-option
                placeholder="副岗"
                size="small"
                @change="selectChangeuserbf"
                style="width: 90%; padding-top: 30px"
              >
                <el-option
                  v-for="item in userDatabf"
                  :key="item.USERID"
                  :label="item.USERNEWNAME"
                  :value="item.USERID"
                >
                </el-option>
              </el-select> </template
          ></el-form-item>
          <el-form-item label-width="80" prop="useridxz">
            <template>
              <el-select
                v-model="dataForm.useridxz"
                clearable
                filterable
                default-first-option
                placeholder="主岗"
                size="small"
                @change="selectChangeuserxz"
                style="width: 90%; padding-top: 30px"
              >
                <el-option
                  v-for="item in userDataxz"
                  :key="item.USERID"
                  :label="item.USERNEWNAME"
                  :value="item.USERID"
                >
                </el-option>
              </el-select> </template
          ></el-form-item>
          <el-form-item label-width="80" prop="useridxf">
            <template>
              <el-select
                v-model="dataForm.useridxf"
                clearable
                filterable
                default-first-option
                placeholder="副岗"
                size="small"
                @change="selectChangeuserxf"
                style="width: 90%; padding-top: 25px"
              >
                <el-option
                  v-for="item in userDataxf"
                  :key="item.USERID"
                  :label="item.USERNEWNAME"
                  :value="item.USERID"
                >
                </el-option>
              </el-select> </template
          ></el-form-item>
        </el-col>
      </el-row>
    </el-form>
  </div>
</template>

<script>
import Utils from "@/utils.js";

export default {
  name: "addShifts",
  inject: ["reload", "closeCurrentTab"],
  data() {
    return {
      hidGfid: 0,
      radio: 0,
      dataForm: {
        //单选
        issbzc: 1,
        isdjqq: 1,
        issfhg: 1,
        issfjz: 1,
        isgyqy: 1,
        iszblqqq: 1,
        isfhyq: 1,
        isrjfhyq: 1,
        isqq: 1,
        isgvhl: 1,
        //下拉
        MACODICID: "",
        USERID: "",
        useridbz: "",
        useridxz: "",
        useridxf: "",
        useridbf: "",
        //复选
        type: [],
        //填写
        finiLaContent: "",
        ckSitu: "",
        procMeasure: "",
        diDisQU: "",
        dAbnor: "",
        dNo: "",
        dOther: "",
      },
      userDatabz: [],
      userDatabf: [],
      userDataxz: [],
      userDataxf: [],
      macodiceData: [],
      dataList1: [],
      maCodice: "",
      tinbao: true,
      shebei: true,
      bzhu: "",
      bfu: "",
      xzhu: "",
      xfu: "",
    };
  },
  mounted() {
    this.maCodice = this.$route.query.id;
    this.radio = this.$route.query.radio;
    this.tinbao = this.$route.query.tinbao;
    console.log(
      "1111:maCodice:" +
        this.maCodice +
        "2222radio:" +
        this.radio +
        "3333tinbao:" +
        this.tinbao
    );
    this.getDataList();
  },
  methods: {
    getDataList() {
      this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
      this.appHttp({
        url: this.appHttp.adornAppUrl("/ShiftsRecords/getaddShifts"),
        method: "get",
        params: this.appHttp.adornParams({
          userName: this.userInfo.user.userName,
          maCodice: this.maCodice,
          //tinbao: this.tinbao,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          if (data.map !== undefined) {
            this.macodiceData = data.map.macodic;
            this.dataForm.MACODICID = this.macodiceData[0].MACODICID;
            this.shebei = data.map.shebei;
            this.userDatabz = data.map.userlist1;
            this.dataForm.useridbz = this.userDatabz[0].USERID;
            this.userDatabf = data.map.userlist;
            this.userDataxz = data.map.userlist1;
            this.dataForm.useridxz = this.userDataxz[0].USERID;
            this.userDataxf = data.map.userlist;
            this.hidGfid = data.map.gfId;
            this.tinbao = this.tinbao;
            if (this.hidGfid != 0) {
              this.dataForm.MACODICID = data.map.macodicid;
              this.radio = data.map.radio;
              this.dataForm.useridbz = data.map.useridbz;
              this.dataForm.useridxz = data.map.useridxz;
              this.dataForm.type = JSON.parse(data.map.type);
              this.dataForm.issbzc = data.map.issbzc;
              this.dataForm.isgvhl = data.map.isgvhl;
              this.dataForm.isqq = data.map.isqq;
              this.dataForm.isfhyq = data.map.isfhyq;
              this.dataForm.isgyqy = data.map.isgyqy;
              this.dataForm.isrjfhyq = data.map.isrjfhyq;
              this.dataForm.iszblqqq = data.map.iszblqqq;
              this.dataForm.issfhg = data.map.issfhg;
              this.dataForm.isdjqq = data.map.isdjqq;
              this.dataForm.issfjz = data.map.issfjz;
              this.dataForm.finiLaContent = data.map.finiLaContent;
              this.dataForm.procMeasure = data.map.procMeasure;
              this.dataForm.ckSitu = data.map.ckSitu;
              this.dataForm.diDisQU = data.map.diDisQU;
              this.dataForm.dAbnor = data.map.dAbnor;
              this.dataForm.dNo = data.map.dNo;
              this.dataForm.dOther = data.map.dOther;
            }
            // console.log("!!2222233333333333:" + JSON.parse(data.map.type));
            // console.log("!!!!!!!!!this.macodiceData:" + this.macodiceData);
            // console.log("!!!!!!!this.shebei:" + this.shebei);
            // console.log("!!!!!!!!this.shebei:" + this.hidGfid);
          } else {
            this.macodiceData = [];
            this.userDatabz = [];
            this.userDatabf = [];
            this.userDataxz = [];
            this.userDataxf = [];
          }
        } else {
          this.macodiceData = [];
          this.userDatabz = [];
          this.userDatabf = [];
          this.userDataxz = [];
          this.userDataxf = [];
        }
      });
    },

    saveadd() {
      console.log("123456paramss" + JSON.stringify(this.dataForm));
      this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
      this.appHttp({
        url: this.appHttp.adornAppUrl("/ShiftsRecords/addsave"),
        method: "get",
        params: this.appHttp.adornParams({
          paramss: JSON.stringify(this.dataForm),
          maCodice: this.maCodice,
          userName: this.userInfo.user.userName,
          radio: this.radio,
          hidGfid: this.hidGfid,
          bzhu: this.bzhu,
          bfu: this.bfu,
          xzhu: this.xzhu,
          xfu: this.xfu,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          this.getDataList();
          alert(data.info);
          Utils.$emit("ShiftsRecords");
          this.closeCurrentTab();
        }
      });
    },

    getuserlistBymaCodice() {
      //console.log("123456paramss" + JSON.stringify(this.paramss));
      this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
      this.appHttp({
        url: this.appHttp.adornAppUrl("/ShiftsRecords/getuserlist"),
        method: "get",
        params: this.appHttp.adornParams({
          userName: this.userInfo.user.userName,
          maCodice: this.maCodice,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          if (data.map !== undefined) {
            this.userDatabz = data.map.userlist1;
            this.dataForm.useridbz = this.userlist1[0].USERID;
            this.userDataxz = data.map.userlist1;
            this.dataForm.useridxz = this.userlist1[0].USERID;
            this.userDatabf = data.map.userlist;
            this.userDataxf = data.map.userlist;
          } else {
            this.userDatabz = "";
            this.userDatabf = "";
            this.userDataxz = "";
            this.userDataxf = "";
          }
        } else {
          this.userDatabz = "";
          this.userDatabf = "";
          this.userDataxz = "";
          this.userDataxf = "";
        }
      });
    },

    selectChangemacodic(val) {
      this.maCodice = val;
      console.log("this.maCodice:" + val);
      this.getuserlistBymaCodice();
    },
    selectChangeuserbz(val) {
      this.dataForm.useridbz = val;
      this.bzhu = val;
      console.log("this.bzhu:" + val);
      // this.getuserlistBymaCodice();
    },
    selectChangeuserbf(val) {
      this.bfu = val;
      this.dataForm.useridbf = val;
      console.log("this.bfu:" + val);
      // this.getuserlistBymaCodice();
    },
    selectChangeuserxz(val) {
      this.xzhu = val;
      this.dataForm.useridxz = val;
      console.log("this.xzhu:" + val);
      // this.getuserlistBymaCodice();
    },
    selectChangeuserxf(val) {
      this.xfu = val;
      this.dataForm.useridxf = val;
      console.log("this.xfu:" + val);
      // this.getuserlistBymaCodice();
    },
  },
};
</script>

<style scoped>
.box {
  /* ←↑↓ */
  border: 0.5px solid rgb(179, 176, 176);
  margin-right: 2%;
}
.boxzsy {
  /* ←↑→ */
  border: 0.5px solid rgb(179, 176, 176);
  border-bottom: 0;
  margin-right: 2%;
}
.boxzsx {
  /* ←→↓ */
  border: 0.5px solid rgb(179, 176, 176);
  border-top: 0;
  margin-right: 2%;
}
.boxzy {
  /* ←→ */
  border: 0.5px solid rgb(179, 176, 176);
  border-bottom: 0;
  border-top: 0;
  margin-right: 2%;
}
.box3zsy {
  /* ←↑→ */
  border: 0.5px solid rgb(179, 176, 176);
  border-bottom: 0;
  /* border-left: 0; 
   padding-top: 2px; 
   margin-left: 0.5%; 
   padding-left: 5px;
  padding-bottom: 2px;
  padding-right: 5px; */
}
.box3zsx {
  /* ←↑↓ */
  border: 0.5px solid rgb(179, 176, 176);
  border-right: 0;
}
.box2sy {
  /* ↑→ */
  border: 0.5px solid rgb(179, 176, 176);
  border-left: 0;
  border-bottom: 0;
}
.box2syw {
  /* ↑→ */
  border: 0.5px solid rgb(179, 176, 176);
  border-left: 0;
  border-bottom: 0;
  height: 115px;
}
.box2zy {
  /* ←→ */
  border: 0.5px solid rgb(179, 176, 176);
  border-top: 0;
  border-bottom: 0;
}

.box2zs {
  /* ←↑ */
  border: 0.5px solid rgb(179, 176, 176);
  border-right: 0;
  border-bottom: 0;
}
.box2sx {
  /* ←↓ */
  border: 0.5px solid rgb(179, 176, 176);
  border-right: 0;
  border-left: 0;
}
.box1s {
  /* ↑ */
  border-top: 0.5px solid rgb(179, 176, 176);
}
.box1y {
  /* → */
  border-right: 0.5px solid rgb(179, 176, 176);
}
.box1yw {
  /* → */
  border-right: 0.5px solid rgb(179, 176, 176);
  height: 115px;
}
.box1yw2 {
  /* → */
  border-right: 0.5px solid rgb(179, 176, 176);
  height: 127px;
}
.box1yw3 {
  /* → */
  border-right: 0.5px solid rgb(179, 176, 176);
  width: 395px;
  height: 330px;
}
.box1z {
  /* ↑ */
  border-left: 0.5px solid rgb(179, 176, 176);
}
.bac {
  background-color: white;
  width: 1630px;
  height: 95%;
  margin-left: 1%;
  margin-top: 1%;
}
.button {
  color: #fff;
  background-color: #2d6be9;
  width: 90px;
}
</style>