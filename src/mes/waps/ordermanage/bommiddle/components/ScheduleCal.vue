<template>
  <el-dialog
      :title="'排程参数设置'"
      :close-on-click-modal="false"
      :visible.sync="visible"
      width="70%"
      append-to-body>
    <el-form :model="dataForm" :rules="dataRule" ref="dataForm"
             @keyup.enter.native="dataFormSubmit()" label-width="80px" :loading="isLoading">
      <!-- <el-form-item label="交货期" prop="planStartTime">
        <el-date-picker v-model="dataForm.planStartTime" format="yyyy-MM-dd" value-format="yyyy-MM-dd" placeholder="交货期"></el-date-picker>
      </el-form-item> -->
      <el-row>
        <el-col :span="12">
          <el-form-item label="开始时间" prop="startDate">
            <el-date-picker 
              v-model="dataForm.startDate"
              type="datetime"
              value-format="yyyy-MM-dd HH:mm"
              format="yyyy-MM-dd HH:mm"
              placeholder="请选择排产开始时间">
            </el-date-picker>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="结束时间" prop="endDate">
            <el-date-picker 
              v-model="dataForm.endDate"
              type="datetime"
              value-format="yyyy-MM-dd HH:mm"
              format="yyyy-MM-dd HH:mm"
              placeholder="请选择排产结束日期">
            </el-date-picker>
          </el-form-item>
        </el-col>
      </el-row>
        <el-row>
        <el-col :span="12">
          <el-form-item label="算法选择" prop="algorithm">
            <el-select v-model="dataForm.algorithm" placeholder="请选择排程算法">
              <el-option
              v-for="dict in algorithm_method"
              :key="dict.value"
              :label="dict.label"
              :value="dict.value"
            ></el-option>
            </el-select>
          </el-form-item>
        </el-col>
        <el-col v-if="dataForm.algorithm ==1" :span="12">
          <el-form-item label="目标函数" prop="goalfunction">
            <el-select v-model="dataForm.goalfunction" placeholder="请选择目标函数">
              <el-option
              v-for="re in goalfunction_method"
              :key="re.value"
              :label="re.label"
              :value="re.value"
            ></el-option>
            </el-select>
          </el-form-item>
        </el-col>
      </el-row>
       <el-row v-if="dataForm.algorithm ==1">
        <el-col :span="12">
          <el-form-item label="产能" prop="capacity">
            <el-select v-model="dataForm.capacity" placeholder="请选择产能模式">
              <el-option
              v-for="re in capacity_select"
              :key="re.value"
              :label="re.label"
              :value="re.value"
            ></el-option>
            </el-select>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="8">
          <el-switch v-model="isSwitchOn" @change="toggleSwitch"></el-switch>
          <span>{{ isSwitchOn ? '折叠参数设置' : '展开参数设置' }}</span>
        </el-col>
      </el-row>
      <el-row v-if="dataForm.algorithm ==0">
        <el-col :span="8">
          <el-form-item label-width="20" label="交货期权重" prop="DeliverDateWeight">
            <el-input-number :min="1"  :max="100-dataForm.MainPartWeight-dataForm.PrioritaWeight"   v-model="dataForm.DeliverDateWeight" >
            </el-input-number>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label-width="20" label="主零标识权重" prop="MainPartWeight">
            <el-input-number :min="1"  :max="100-dataForm.DeliverDateWeight-dataForm.PrioritaWeight"   v-model="dataForm.MainPartWeight" >
            </el-input-number>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label-width="20" label="订单优先级权重" prop="PrioritaWeight">
            <el-input-number :min="1"  :max="100-dataForm.DeliverDateWeight-dataForm.MainPartWeight"    v-model="dataForm.PrioritaWeight" >
            </el-input-number>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row v-if="dataForm.algorithm ==1 && this.isSwitchOn">
        <el-col :span="8">
          <el-form-item label-width="20" label="最大完工时间最小权重" prop="CjFitness">
            <el-input-number :min="1"  :max="100-dataForm.DelayCountFitness-dataForm.TotalBurdenUniformityFitness"  v-model="dataForm.CjFitness" >
            </el-input-number>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label-width="20" label="延迟订单数最小权重" prop="DelayCountFitness">
            <el-input-number :min="1"  :max="100-dataForm.CjFitness-dataForm.TotalBurdenUniformityFitness"   v-model="dataForm.DelayCountFitness" >
            </el-input-number>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label-width="20" label="月负荷均衡系数最小权重" prop="TotalBurdenUniformityFitness">
            <el-input-number :min="1"  :max="100-dataForm.CjFitness-dataForm.DelayCountFitness"   v-model="dataForm.TotalBurdenUniformityFitness" >
            </el-input-number>
          </el-form-item>
        </el-col>
      </el-row>
    <el-row v-if="dataForm.algorithm ==1 && this.isSwitchOn " >
      <el-col :span="8">
        <el-form-item label-width="20" label="种群大小" prop="populationCount">
          <el-input-number  v-model="dataForm.populationCount" >
          </el-input-number>
        </el-form-item>
      </el-col>
      <el-col :span="8">
        <el-form-item label-width="20" label="交叉概率" prop="crossoverRate">
          <el-input-number   v-model="dataForm.crossoverRate" >
          </el-input-number>
        </el-form-item>
      </el-col>
      <el-col :span="8">
        <el-form-item label-width="20" label="变异概率" prop="mutationRate">
          <el-input-number   v-model="dataForm.mutationRate" >
          </el-input-number>
        </el-form-item>
    </el-col>
  </el-row>
   <el-row v-if="dataForm.algorithm ==1 && this.isSwitchOn">
    <el-col :span="8">
      <el-form-item label-width="20" label="精英选择概率" prop="eliteRate">
        <el-input-number   v-model="dataForm.eliteRate" >
        </el-input-number>
      </el-form-item>
    </el-col>
    <el-col :span="8">
      <el-form-item label-width="20" label="陷入局部最优时扰动概率" prop="perturbationRate">
        <el-input-number  v-model="dataForm.perturbationRate" >
        </el-input-number>
      </el-form-item>
    </el-col>
    <el-col :span="8">
      <el-form-item label-width="20" label="重复求解次数" prop="loopCount">
        <el-input-number  v-model="dataForm.loopCount" >
        </el-input-number>
      </el-form-item>
    </el-col>
  </el-row>
  <el-row v-if="dataForm.algorithm ==1 && this.isSwitchOn">
  <el-col :span="8">
    <el-form-item label-width="20" label="迭代次数" prop="iteratorCount">
      <el-input-number  v-model="dataForm.iteratorCount" >
      </el-input-number>
    </el-form-item>
  </el-col>
  <el-col :span="8">
    <el-form-item label-width="20" label="最大允许迭代次数" prop="maxNoImprove">
      <el-input-number   v-model="dataForm.maxNoImprove" >
      </el-input-number>
    </el-form-item>
  </el-col>
  <el-col :span="8">
    <el-form-item label-width="20" label="MS编码全局选择比例" prop="gsRate">
      <el-input-number   v-model="dataForm.gsRate" >
      </el-input-number>
    </el-form-item>
  </el-col>
</el-row>
<el-row v-if="dataForm.algorithm ==1 && this.isSwitchOn">
  <el-col :span="8">
    <el-form-item label-width="20" label="MS编码局部选择比例" prop="lsRate">
      <el-input-number    v-model="dataForm.lsRate" >
      </el-input-number>
    </el-form-item>
  </el-col>
<el-col :span="8">
  <el-form-item label-width="20" label="MS编码随机选择比例" prop="rsRate">
    <el-input-number   v-model="dataForm.rsRate" >
    </el-input-number>
  </el-form-item>
</el-col>
<el-col :span="8">
  <el-form-item label-width="20" label="更新空闲时段的阈值" prop="idleThreshold">
    <el-input-number  v-model="dataForm.idleThreshold" >
    </el-input-number>
  </el-form-item>
</el-col>
<!-- <el-col :span="8">
  <el-form-item label-width="20" label="时间限制条件" prop="timeLimit">
    <el-input-number   v-model="dataForm.timeLimit" >
    </el-input-number>
  </el-form-item>
</el-col> -->
</el-row>
  </el-form>
    <span slot="footer" class="dialog-footer">
        <el-button @click="visible = false">取消</el-button>
        <el-button type="primary" @click="dataFormSubmit()" :disabled="isSubmitDisable" :loading="isLoading">确定</el-button>
      </span>
  </el-dialog>
</template>
​
<script>
export default {
  name: "add-or-update",
  data() {
    // var validateDate1 = (rule, value, callback) => {
    //   if (value === '') {
    //     callback(new Error('请输入计划开始时间'));
    //   }
    // };
    return {
      isLoading:false,
      isSwitchOn: false, // 默认关闭状态
      capacity_select: [{value: 0,label: '无限产能'}, {value: 1,label: '有限产能'}],
      algorithm_method: [{value: 0,label: '正式排产'}, {value: 1,label: '预排产'}],
      goalfunction_method:[{value: 0,label: '尽早完工'},
      {value: 1,label: '最大按期履约率'}, 
      {value: 2,label: '最大重要订单按期履约率'},
      {value: 3,label: '月负荷均衡'},
      {value: 4,label: '尽早完工与负荷均衡'},
      {value: 5,label: '设备负荷均衡'}
    ],
    //   CjFitness("最大完工时间最小为评价指标"),
    // DelayCountFitness("延迟订单数最小为评价指标"),
    // DelayMajorCountFitness("重要订单延迟数最小为评价指标"),
    // JobDelayTimeFitness("最大延期时间最小为评价指标"),
    // BurdenFitness("机器最大负荷最小为评价指标"),
    // TotalBurdenUniformityFitness("月负荷均衡系数(基尼系数）最小为评价指标"),
    // MachineBurdenUniformityFitness("设备中最大负荷均衡系数（基尼系数）最小为评价指标"),
    // UtilizationRateFitness("机器最小月利用率最大为评价指标(已转换为求最小值问题)"),
    // MultiObjectiveFitness("加权工件完工时间、订单延迟数、月负荷系数最小为评价指标");
      //表单重复提交
      isSubmitDisable: false,
      visible: false,
      //message实例容器  用于关闭上一个message
      messageBox: null,
      dataForm: {
        id: '',
        startDate: '',
        endDate:'',
        algorithm:1,
        algorithmName:'',
        goalfunction:4,
        goalfunctionName:'',
        DeliverDateWeight:20,
        MainPartWeight:40,
        PrioritaWeight:40,
        CjFitness:10,
        DelayCountFitness:80,
        TotalBurdenUniformityFitness:10,  
        populationCount: 50,
        crossoverRate: 0.8,
        mutationRate: 0.05,
        eliteRate: 0.1,
        perturbationRate: 0.3,
        loopCount: 1,
        iteratorCount: 10,
        maxNoImprove: 20,
        gsRate:0.6,
        lsRate: 0.3,
        rsRate: 0.1,
        timeLimit:-1,
        idleThreshold:1,
        capacity:0  
      },
      selectRecordIds: '',
      planStartTime: '',
      dataRule: {
        startDate: [
          { required: true, message: "开始日期不能为空", trigger: "blur" }
        ],
        endDate: [
          { required: true, message: "结束日期不能为空", trigger: "blur" }
        ],
        algorithm: [
          { required: true, message: "请选择排产算法", trigger: "blur" },
        ],
          goalfunction: [
          { required: true, message: "请选择目标函数", trigger: "blur" }
        ],
      }
    }
  },
  methods: {
    init() {
      this.visible = true
      if (this.$refs['dataForm'] !== undefined) {
        this.$refs['dataForm'].resetFields()
      }
    },
    toggleSwitch() {
      // 在这里可以处理开关切换时的逻辑
      // 比如发送请求、触发事件等
      console.log('开关状态:', this.isSwitchOn);
    },
    // 表单提交
    dataFormSubmit() {
      this.isLoading = true;
      this.isSubmitDisable = true
      this.$refs['dataForm'].validate((valid) => {
        if (valid) {
          this.dataForm.algorithmName=this.algorithm_method[this.dataForm.algorithm].label
          this.dataForm.goalfunctionName=this.goalfunction_method[this.dataForm.goalfunction].label
          this.appHttp({
            url: this.appHttp.adornAppUrl('ApsBom/setParameter'),
            method: 'get',
            params: this.appHttp.adornParams({
              // 'selectRecordIds': JSON.stringify(this.selectRecordIds),
              'params': this.dataForm,
              // 'planEndTime': this.dataForm.planEndTime,
            })
          }).then(({data}) => {
            this.isLoading = false;
            if (data && data.code === 40000) {
              this.passDataToParent();
              this.messageBox && this.messageBox.close();
              this.messageBox = this.$message({
                message: data.msg,
                type: 'success',
                duration: 1500
              });
              this.visible = false;
              this.$emit('refreshDataList')
            } else {
              this.messageBox && this.messageBox.close();
              this.messageBox = this.$message.error(data.msg)
            }
          })
        }
      });
      setTimeout(() => {
        this.isSubmitDisable = false
      }, 1000)

    },
    passDataToParent() {
      if(this.dataForm.algorithm ==0){
        const data = 'order';
        this.$emit('data-updated', data);
      }else if(this.dataForm.algorithm ==1)
      {
        const data = 'GA';
        this.$emit('data-updated', data);
      }
    }
  }
}
</script>