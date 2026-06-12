<template>
    <section class="process-shell sidebar-tabs" v-loading="!nodeInfo">
        <header v-if="nodeInfo">
            <el-row>
                <el-col :span="12" class="text-align-left processShell__header-title">
                    <h4>
                        {{isCreateMode?nodeInfo.flow.name:nodeInfo.flow.flowNo}}
                    </h4>
                </el-col>
                <el-col :span="12" class="process-shell__btnBox">
                    <el-button v-if="upDateBtnVisible"
                               type="primary"
                               plain
                               @click="updateHandler()">保存
                    </el-button>
                    <el-divider v-if="upDateBtnVisible" direction="vertical"></el-divider>
                    <!--                    v-if="taskState.cancelReceive"-->
                    <el-button v-if="taskState.cancelReceive"
                               @click="cancelAcceptHandler()">取消接收
                    </el-button>
                    <!--                    v-if="taskState.receive"-->
                    <el-button v-if="taskState.receive"
                               type="primary"
                               @click="acceptHandler()">接收
                    </el-button>
                    <!--                    v-if="taskState.completed"-->
                    <el-button v-if="taskState.completed"
                               type="success"
                               @click="completedHandler()">办理完毕
                    </el-button>
                    <!--                    v-if="taskState.reject"-->
                    <el-button v-if="taskState.reject"
                               type="danger"
                               @click="rejectClickHandler">驳回
                    </el-button>
                    <!--                    v-if="taskState.handOver"-->
                    <el-button v-if="taskState.handOver"
                               type="success"
                               @click="transferHandler()">转交
                    </el-button>
                    <el-button v-if="saveBtnVisible"
                               type="primary"
                               @click="saveHandler()">保存
                    </el-button>
                    <el-divider direction="vertical"></el-divider>
                    <el-popover placement="bottom"
                                width="350"
                                trigger="click">
                        <el-form label-width="132px" class="process-shell-option-box">
                            <el-form-item label="关注工作">
                                <el-switch style="margin-left: 10px"
                                        v-model="focusWork"
                                        active-color="#13ce66"
                                        @change="focusWorkChangeHandler">
                                </el-switch>
                                <span style="margin-left: 10px;font-size: 12px;" :style="{color:focusWork?'#13ce66':'#9b9b9b'}">{{focusWorkStr}}</span>
                            </el-form-item>
                            <el-divider></el-divider>
                            <el-form-item label="流程页面默认显示设置">
                                <el-select @change="userPageChange"
                                           style="margin-left: 8px;width: 160px"
                                           size="mini"
                                           v-model="userPage.pageCode" placeholder="请选择">
                                    <el-option
                                            v-for="item in pages"
                                            :key="item.value"
                                            :label="item.label"
                                            :value="item.value">
                                        <span style="float: left">{{ item.label }}</span>
                                    </el-option>
                                </el-select>
                            </el-form-item>
                            <el-form-item label="流程列表默认每页数量">
                                <el-select @change="userPageChange"
                                           size="mini"
                                           style="margin-left: 8px;width: 160px"
                                           v-model="userPage.pageSize" placeholder="请选择">
                                    <el-option
                                            v-for="item in userSizes"
                                            :key="item"
                                            :label="item"
                                            :value="item">
                                        <span style="float: left">{{ item }}</span>
                                    </el-option>
                                </el-select>
                            </el-form-item>
                        </el-form>
                        <el-button slot="reference" type="info" plain style="margin-right: 10px" icon="el-icon-more"></el-button>
                    </el-popover>
                </el-col>
            </el-row>
        </header>
        <main v-if="nodeInfo">
            <ul class="tabs-title">
                <li :class="currentMenuIndex===1?'active':''" @click="menuSelectHandle(1)">业务表单</li>
                <!--<li :class="currentMenuIndex===2?'active':''" @click="menuSelectHandle(2)">意见及附言</li>-->
                <li :class="currentMenuIndex===3?'active':''" @click="menuSelectHandle(3)">办理过程</li>
            </ul>
            <el-card class="tabs-content">
                <div v-show="currentMenuIndex===1">
                    <el-scrollbar class="default-scrollbar"
                                  wrap-class="default-scrollbar__wrap"
                                  view-class="scrollbar__view">
                        <div style="padding: 10px">
                            <component :is="fromUrl" v-if="formExists"></component>
                            <!--             <div v-else class="process-component-not-find">
                                             <h4>暂无页面，请点击右侧办理过程查看流程信息。</h4>
                                         </div>-->
                        </div>
                    </el-scrollbar>
                </div>
                <!--意见及附言-->
                <!--<div v-show="currentMenuIndex===2">
                    <div v-if="handingProcesses" class="deliver-message-box">
                        <el-timeline>
                            <el-timeline-item v-for="item in handingProcesses.nodes" icon="el-icon-time" color="#4a8aff"
                                              size="large" placement="top">
                                <div class="deliver-message-box__content">
                                    <span class="flow-name">{{item.name}}</span>
                                    <span v-if="item.completed" class="ok">（已完成）</span>
                                    <span v-if="item.completed" class="time">完成时间：{{ item.endTime }}</span>
                                    <span v-if="!item.completed" class="ing">（进行中）</span>
                                    <ul class="content-box">
                                        <li v-for="(itemA,indexA) in item.delivers">
                                            <p class="person-name">{{itemA.realName}}<span>{{itemA.endTime}}</span></p>
                                            <p class="person-opinion">{{itemA.deliverInfo.opinion}}</p>
                                        </li>
                                    </ul>
                                </div>
                            </el-timeline-item>
                        </el-timeline>
                    </div>
                </div>-->
                <div v-show="currentMenuIndex===3"
                     class="handle-process"
                     v-loading="chartOnload">
                    <el-tabs v-model="activeTab" @tab-click="processTabsClickHandler">
                        <!--                       v-model="activeName" @tab-click="handleClick"-->
                        <el-tab-pane label="流程图" name="tab1">
                            <div ref="nodeInfoBox" class="node-info-box" v-show="chartNodeInfoIsShow">
                                <ul id="nodeInfoBoxContent">
                                    <li>
                                        <span class="label">节点名称</span>
                                        <span class="text">{{currentNodeInfo.name}}</span>
                                    </li>
                                    <li>
                                        <span class="label">节点类型</span>
                                        <span class="text">
                                    {{getCurrentNodeType()}}
                                </span>
                                    </li>
                                    <li v-if="currentNodeInfo.claimTime">
                                        <span class="label">开始时间</span>
                                        <span class="text">{{currentNodeInfo.endTime}}</span>
                                    </li>
                                    <li v-if="currentNodeInfo.endTime">
                                        <span class="label">办结时间</span>
                                        <span class="text">{{currentNodeInfo.endTime}}</span>
                                    </li>
                                    <li>
                                        <span class="label">进度</span>
                                        <span v-if="currentNodeInfo.progress==='completedAndRelevant'"
                                              class="text state-01">已办结（当前任务流程）</span>
                                        <span v-if="currentNodeInfo.progress==='completed'"
                                              class="text state-02">已办结</span>
                                        <span v-if="currentNodeInfo.progress==='reject'"
                                              class="text state-03">已驳回</span>
                                        <span v-if="currentNodeInfo.progress==='underway'"
                                              class="text state-02">当前任务</span>
                                        <span v-if="currentNodeInfo.progress==='unexecuted'" class="text">未办理</span>
                                    </li>
                                </ul>
                            </div>
                            <div id="deliverInfoBox" class="deliver-info-box" v-if="chartDeliverInfoIsShow">
                                <ul id="deliverInfoBoxContent" class="deliver-info-box-content">
                                    <li class="header">
                                        <i class="iconfont"
                                           style="color: #ff2a44;padding-right: 8px;font-size: 16px">&#xe866;</i>
                                        {{chartClickNodeName}}
                                    </li>
                                    <!--{{# layui.each(d.delivers,function(index,item){ }}-->
                                    <li v-for="item in deliversInfo.tasks">
                                        <div class="title">
                                            <i class="iconfont" style="padding-right: 8px;">&#xf12b;</i>
                                            {{item.hostRealName}}<span class="datetime">{{item.endTime}}</span>
                                        </div>
                                        <div class="text">
                                            <i class="iconfont"
                                               style="padding-right: 6px;font-size: 14px;color: #4a8aff">&#xe85f;</i>
                                            <template v-if="item.deliver&&item.deliver.deliverInfo.opinion">
                                                <span style="color: #f9f9f9"> {{item.deliver.deliverInfo.opinion}}</span>
                                            </template>
                                        </div>
                                    </li>
                                    <!-- {{# }) }}-->
                                </ul>
                                <div class="deliver-info-box-pagination">
                                    <el-pagination
                                            small
                                            @current-change="deliverInfoPagingChange"
                                            layout="prev, pager, next"
                                            :current-page="deliverInfoPagingCurrent"
                                            :total="deliversInfo.total">
                                    </el-pagination>
                                </div>
                            </div>
                            <div id="handleProcessChart"></div>
                        </el-tab-pane>
                        <el-tab-pane class="process-list" label="流程列表" name="tab2">
                            <div class="process-list__table-box">
                                <el-table default-expand-all
                                          v-loading="deliversLoading"
                                          stripe
                                          :data="processAllList"
                                          style="width: 100%"
                                          :span-method="objectSpanMethod"
                                          row-key="id">
                                    <el-table-column
                                            label="步骤名称"
                                            default-expand-all
                                            header-align="left"
                                            prop="nodeName"
                                            width="200"
                                            fixed="left"
                                            align="left"
                                            show-overflow-tooltip>
                                    </el-table-column>
                                    <el-table-column
                                            label="办理人"
                                            default-expand-all
                                            header-align="left"
                                            fixed="left"
                                            align="left"
                                            show-overflow-tooltip>
                                        <template slot-scope="slot">
                                            {{slot.row.hostRealName}}
                                            <span v-if="slot.row.deliverNodeNames"
                                                  style="color: #0eb182;font-weight: bold">
                                                （主办人）
                                            </span>
                                        </template>
                                    </el-table-column>
                                    <el-table-column
                                            label="办理状态"
                                            prop="endTime"
                                            default-expand-all
                                            header-align="left"
                                            fixed="left"
                                            align="left"
                                            show-overflow-tooltip>
                                        <template slot-scope="slot">
                                                <span v-if="slot.row.endTime">
                                                    已办结
                                                </span>
                                            <span v-else-if="slot.row.state === 'WORKING'" style="color:#4a8aff">
                                                    办理中
                                                </span>
                                            <span v-else-if="slot.row.state === 'UN_CLAIM'" style="color:orange">
                                                    未接收
                                                </span>
                                            <span v-else style="color:red">
                                                    未阅读
                                                </span>
                                        </template>
                                    </el-table-column>
                                    <el-table-column
                                            label="办结时间"
                                            prop="endTime"
                                            default-expand-all
                                            header-align="left"
                                            fixed="left"
                                            align="left"
                                            show-overflow-tooltip>
                                        <template slot-scope="slot">
                                                <span v-if="slot.row.endTime">
                                                    {{slot.row.endTime}}
                                                </span>
                                        </template>
                                    </el-table-column>
                                    <el-table-column
                                            label="办理意见"
                                            default-expand-all
                                            header-align="left"
                                            fixed="left"
                                            align="left"
                                            show-overflow-tooltip>
                                        <template slot-scope="slot" v-if="slot.row.endTime">
                                            <span v-if="slot.row.deliver&&slot.row.deliver.deliverInfo.opinion">
                                                {{slot.row.deliver.deliverInfo.opinion}}
                                            </span>
                                        </template>
                                    </el-table-column>
                                    <el-table-column
                                            label="转向步骤"
                                            default-expand-all
                                            header-align="left"
                                            fixed="left"
                                            align="left"
                                            show-overflow-tooltip>
                                        <template slot-scope="slot">
                                            <span v-if="slot.row.deliverNodeNames">
                                                {{slot.row.deliverNodeNames}}
                                            </span>
                                            <span v-if="!slot.row.deliverNodeNames&&slot.row.endTime">
                                                非主办人
                                            </span>
                                        </template>
                                    </el-table-column>
                                </el-table>
                            </div>
                            <div class="footer">
                                <el-pagination
                                        @size-change="getAllDelivers"
                                        @current-change="getAllDelivers"
                                        background
                                        :current-page.sync="processAllListCurrent"
                                        :page-size.sync="processAllListSize"
                                        layout="prev, pager, next,sizes"
                                        :total="processAllListTotal">
                                </el-pagination>
                            </div>
                        </el-tab-pane>
                        <!--<el-tab-pane label="流程设置" name="tab100">
                            <el-card style="width: 50%;margin-left: 20px;margin-top: 20px;"
                                     shadow="never">
                                <span>流程页面默认显示设置: </span>
                                <el-select @change="userPageChange"
                                           style="margin-left: 10px;"
                                           size="small"
                                           v-model="userPage.pageCode" placeholder="请选择">
                                    <el-option
                                            v-for="item in pages"
                                            :key="item.value"
                                            :label="item.label"
                                            :value="item.value">
                                        <span style="float: left">{{ item.label }}</span>
                                    </el-option>
                                </el-select>
                                <span>流程列表默认每页数量: </span>
                                <el-select @change="userPageChange"
                                           size="small"
                                           style="margin-left: 10px;"
                                           v-model="userPage.pageSize" placeholder="请选择">
                                    <el-option
                                            v-for="item in userSizes"
                                            :key="item"
                                            :label="item"
                                            :value="item">
                                        <span style="float: left">{{ item }}</span>
                                    </el-option>
                                </el-select>
                            </el-card>
                        </el-tab-pane>-->
                    </el-tabs>

                </div>
            </el-card>
            <!--   转交Dialog显示 -->
            <el-dialog
                    title="转交"
                    v-loading="handOverLoad"
                    :close-on-click-modal="false"
                    @close="handOverCloseHandler"
                    :visible.sync="transferShowFlag"
                    custom-class="custom-form-dialog process-shell-handover-dialog"
                    width="700px"
                    append-to-body>
                <el-form size="medium" ref="handOverForm" label-width="85px">
                    <el-row>
                        <el-col :span="24">
                            <!--                                    v-if="nodeInfo.allowMultipleSelection === 1"-->
                            <el-form-item label="选择步骤" prop="stepIds" class="hand-over-form-item">
                                <template v-if="nodeInfo.flowOutMode===1||nodeInfo.flowOutMode===0">
                                    <p v-for="(item,index) in nextSteps" class="deliver-step-item">
                                        <span class="next-step">下一步：</span>{{item.name}}
                                    </p>
                                </template>
                                <template v-else>
                                    <el-checkbox-group v-model="checkboxGroup" size="small">
                                        <el-checkbox
                                                v-for="(item,index) in nextSteps"
                                                :key="'stepCheck'+index"
                                                border
                                                :disabled="item.mandatoryLink===1"
                                                style="margin:0 15px 5px 0"
                                                :label="item.nodeId"
                                                @change="selectStepHandler(item)">
                                            {{item.name}}
                                        </el-checkbox>
                                    </el-checkbox-group>
                                </template>
                            </el-form-item>
                        </el-col>
                        <el-col :span="24">
                            <el-card v-for="(item, index) in deliverInfo.deliverNodes"
                                     shadow="never"
                                     style="margin-bottom: 10px"
                                     :body-style="{padding:'0!important'}"
                                     :key="item.nodeId">
                                <span class="hand-over-step-header" style="margin-bottom: 15px">步骤：{{item.name}}</span>
                                <p v-if="!item.operation.isSelectHost && !item.operation.isSelectCo && !item.operation.isSelectHandle && !item.operation.isSelectHandleSingle"
                                   class="process-shell__users-name-box"
                                   style="padding: 0 10px 10px 10px"><span style="font-weight: bold;color:#545866">已指定转交人员：</span>{{item.operation.promptInfo}}
                                </p>
                                <!--主办人-->
                                <el-form-item v-if="item.operation.isSelectHost" label="主办人">
                                    <el-input size="small" readonly :value="getUserName(item.deliverUsers,0)"
                                              style="width: 400px">
                                        <el-button slot="append" @click="selectHandler(item.nodeId,true,index,0)"
                                                   size="small">选择
                                        </el-button>
                                    </el-input>
                                </el-form-item>
                                <!--协办人-->
                                <el-form-item label="协办人" v-if="item.operation.isSelectCo">
                                    <el-input size="small" readonly :value="getUserName(item.deliverUsers,1)"
                                              style="width: 400px">
                                        <el-button slot="append" @click="selectHandler(item.nodeId,false,index,1)"
                                                   size="small">选择
                                        </el-button>
                                    </el-input>
                                </el-form-item>
                                <!--经办人多选-->
                                <el-form-item label="经办人" v-if="item.operation.isSelectHandle">
                                    <el-input size="small" readonly :value="getUserName(item.deliverUsers,1)"
                                              style="width: 400px">
                                        <el-button slot="append" @click="selectHandler(item.nodeId,false,index,1)"
                                                   size="small">选择
                                        </el-button>
                                    </el-input>
                                </el-form-item>
                                <!--经办人单选-->
                                <el-form-item label="经办人" v-if="item.operation.isSelectHandleSingle">
                                    <el-input size="small" readonly :value="getUserName(item.deliverUsers,1)"
                                              style="width:400px">
                                        <el-button slot="append" @click="selectHandler(item.nodeId,true,index,1)"
                                                   size="small">选择
                                        </el-button>
                                    </el-input>
                                </el-form-item>
                            </el-card>
                        </el-col>
                        <el-col :span="24"
                                v-if="nodeInfo.workResultOptions!=undefined && nodeInfo.workResultOptions.length>0">
                            <el-form-item label="办理结果" prop="workResultOptions">
                                <el-checkbox-group
                                        v-model="deliverInfo.workResultOptions"
                                        placeholder="">
                                    <el-checkbox
                                            v-for="item in nodeInfo.workResultOptions"
                                            :label="item"
                                            :value="item">
                                    </el-checkbox>
                                </el-checkbox-group>
                            </el-form-item>
                        </el-col>
                        <el-col :span="24">
                            <el-card shadow="never"
                                     style="margin-bottom: 10px"
                                     :body-style="{padding:'0!important'}">
                                <span class="hand-over-step-header" style="margin-bottom: 0">办理意见</span>
                                <el-input type="textarea"
                                          class="custom-input-textarea"
                                          v-model="deliverInfo.opinion"
                                          placeholder="请填写办理意见"
                                          :rows="4"></el-input>
                            </el-card>
                            <!-- <el-form-item label="办理意见">
                                 <el-input type="textarea"
                                           v-model="deliverInfo.opinion"
                                           placeholder="办理意见"
                                           :rows="4"></el-input>
                             </el-form-item>-->
                        </el-col>
                    </el-row>
                </el-form>
                <!--选择人员-->
                <select-user-for-all ref="selectUserForAll" :title="'选择人员'"
                                     :sourceData="currentIsAll"
                                     :importData="currentImportData"
                                     :isSingle="isSingle"
                                     :isDataFromApi="false"
                                     :disabledData="selectUserDisabledData"
                                     @submit="selectResultHandler">
                </select-user-for-all>
                <span slot="footer" class="dialog-footer">
                        <el-button @click="transferShowFlag=false">取消</el-button>
                        <el-button type="primary" @click="handOverHandler">确定</el-button>
                    </span>
            </el-dialog>
            <!--   转交Dialog显示 END -->

            <!--   驳回Dialog显示 -->
            <el-dialog
                    title="驳回"
                    :close-on-click-modal="false"
                    :visible.sync="rejectShowFlag"
                    @close="rejectCloseHandler"
                    v-loading="rejectLoading"
                    custom-class="custom-form-dialog"
                    width="700px"
                    append-to-body>
                <el-form size="medium" ref="rejectForm" label-width="85px">
                    <el-row>
                        <el-col :span="24">
                            <!--                                    v-if="nodeInfo.allowMultipleSelection === 1"-->
                            <el-form-item label="驳回步骤" prop="stepIds" class="hand-over-form-item">
                                <!-- 驳回类型为0:驳回到第一步 -->
                                <template v-if="rejectToType===0">
                                    <span>驳回到第一步:</span>
                                    <p class="step-item reject-step" style="padding:0 10px">
                                        <el-tag>
                                            {{rejectStepList.nodeName}}
                                        </el-tag>
                                    </p>
                                </template>
                                <template v-if="rejectToType===1">
                                    <p style="font-size: 12px;">驳回到上一步:</p>
                                    <el-checkbox-group v-if="nodeInfo.allowConfigReject" v-model="rejectSteps"
                                                       size="small">
                                        <el-checkbox
                                                v-for="(rejectStep,index) in rejectStepList"
                                                rejectListData
                                                :key="'stepCheck'+rejectStep.taskId"
                                                border
                                                style="margin:0 15px 5px 0"
                                                :label="rejectStep.taskId"
                                                @change="rejectStepSelectHandler(rejectStep,index)">
                                            {{rejectStep.nodeName||'无名称'}}
                                        </el-checkbox>
                                    </el-checkbox-group>
                                    <p v-else v-for="rejectStep in rejectStepList" class="deliver-step-item">
                                        <span style="color: #0eb182;font-weight: bold">{{rejectStep.nodeName||'无名称'}}</span>
                                    </p>
                                </template>
                                <!--{{# if(d.rejectToType===2){ }}
                                {{# layui.each(d.rejectListData,function(index, item){ }}
                                <h3 style="padding:6px 0 0 10px;font-size:14px;color: #353535">驳回分支{{index+1}}：</h3>
                                {{# layui.each(item,function(indexA,itemA){ }}
                                <p class="step-item reject-step" style="padding:0 16px">{{itemA.nodeName}}</p>
                                {{# }) }}
                                {{# }) }}
                                {{# } }}-->
                                <template v-if="rejectToType===2" v-for="(rejectBranch,index) in rejectStepList">
                                    <p style="font-size: 12px;">驳回到任务分支 {{index+1}}：</p>
                                    <el-radio-group  v-model="rejectSteps[index]"
                                                     size="small">
                                        <el-radio
                                                v-for="rejectStep in rejectBranch"
                                                rejectListData
                                                :key="'stepCheck'+rejectStep.taskId"
                                                border
                                                style="margin:0 15px 5px 0"
                                                :label="rejectStep.taskId"
                                                @change="rejectStepSingleHandler(rejectStep,index)">
                                            {{rejectStep.nodeName||'无名称'}}
                                        </el-radio>
                                    </el-radio-group>
                                </template>
                            </el-form-item>
                        </el-col>
                        <el-col :span="24">
                            <el-card shadow="never"
                                     style="margin-bottom: 10px"
                                     :body-style="{padding:'0!important'}">
                                <span class="hand-over-step-header" style="margin-bottom: 0">驳回意见</span>
                                <el-input type="textarea"
                                          class="custom-input-textarea"
                                          v-model="rejectData.rejectReason"
                                          placeholder="请填写驳回意见"
                                          :rows="4"></el-input>
                            </el-card>
                            <!-- <el-form-item label="办理意见">
                                 <el-input type="textarea"
                                           v-model="deliverInfo.opinion"
                                           placeholder="办理意见"
                                           :rows="4"></el-input>
                             </el-form-item>-->
                        </el-col>
                    </el-row>
                </el-form>
                <!--选择人员-->
                <span slot="footer" class="dialog-footer">
                        <el-button @click="rejectShowFlag=false">取消</el-button>
                        <el-button type="primary" @click="rejectHandler">确定</el-button>
                    </span>
            </el-dialog>
            <!--   驳回Dialog显示 END -->

            <!--   办理完毕Dialog显示   -->
            <el-dialog
                    title="办理完毕"
                    :close-on-click-modal="false"
                    :visible.sync="completedShowFlag"
                    width="400px"
                    append-to-body>
                <el-form :model="completedDataForm" ref="completedDataForm" label-width="70px">
                    <el-row>
                        <el-col :span="24">
                            <el-form-item label="办理意见" prop="opinion">
                                <el-input type="textarea" v-model="completedDataForm.opinion" placeholder="办理意见"
                                          :rows="4"></el-input>
                            </el-form-item>
                        </el-col>
                    </el-row>
                </el-form>
                <span slot="footer" class="dialog-footer">
                <el-button @click="completedShowFlag=false">取消</el-button>
                <el-button type="primary" @click="beforeCompleted">确定</el-button>
            </span>
            </el-dialog>
            <!--   办理完毕Dialog显示 END -->

            <select-user-for-all ref="selectUserForAll" :title="'选择人员'"
                                 :sourceData="currentIsAll"
                                 :importData="currentImportData"
                                 :isSingle="isSingle"
                                 :isDataFromApi="false"
                                 @submit="selectResultHandler">
            </select-user-for-all>
        </main>

    </section>
</template>
<script>

    import selectUserForAll from '@/platform/common/components/select/SelectUserForAll'
    //   reqAllHandingProcessByTaskId  reqListProcessTasksByBusinessKey  reqListProcessTasksByTaskId   reqTaskProcesses  reqRejectWork  reqListTasksRejectTo
    import {
        reqAllHandingProcessByTaskId,
        reqClaimTask,
        reqDeliverWork,
        reqListProcessTasksByBusinessKey,
        reqListProcessTasksByTaskId,
        reqListTasksRejectTo,
        reqNextStepsByNodeId,
        reqNextStepsByTaskId,
        reqNodeInfoByFlowCode,
        reqNodeInfoByFormId,
        reqNodeInfoByTaskId,
        reqRejectWork,
        reqRevokeClaimTask,
        reqTaskProcessByBusinessKey,
        reqTaskProcessByTaskId
    } from '@/platform/api/bpm'
    //let go = require('@/platform/assets/js/go.js');

    import {isObjectValueEqual} from "@/platform/utils";
    export default {
        name: "ProcessShell",
        data() {
            return {
                //关注工作
                focusWork:true,
                //任务发起后 保存按钮是否可见
                upDateBtnVisible:false,
                //全局加载层
                globalLoading: null,
                //保存按钮是否可见
                saveBtnVisible: false,
                cascaderTitle: "",
                currentFormId: "",
                fromUrl: "",
                formExists: false,
                renderForm: null,
                taskId: "",
                formId: "",
                flowCode: "",
                userSizes: [10, 20, 30, 40, 50, 100],
                userPage: {
                    id: '',
                    userId: '',
                    wfdId: '',
                    pageCode: '',
                    pageSize: 10
                },
                defaultPageLabel: '',
                pages: [
                    {value: 'tab1', label: '流程图'},
                    {value: 'tab2', label: '流程列表'}
                ],
                posCount: 0,
                spanArr: [],
                //图表初始化loading层
                chartOnload: false,
                checkboxGroup: [],
                currentTaskId: ''
                //驳回步骤的双向绑定数据
                , rejectSteps: []
                //转交步骤数据
                , nextSteps: [],
                //当前tab页索引
                currentMenuIndex: 1,
                disabledOperations: [],
                currentIsAll: [],
                //人员选择是否是单选
                isSingle: false,
                currentNodeId: '',
                currentImportData: [],
                // 转交
                radio: null,
                //转交弹窗显示
                transferShowFlag: false,
                //驳回弹窗显示
                rejectShowFlag: false,
                // 取消接收
                cancelAcceptShowFlag: false,
                cancelAcceptDataForm: {
                    opinion: ''
                },
                currentNodeInfo: {
                    code: '',
                    completed: 0,
                    endTime: "",
                    flowId: '',
                    id: '',
                    name: '',
                    nodeType: '',
                    relevant: 0
                },
                //图表节点鼠标进入显示
                chartNodeInfoIsShow: false,
                //图表节点鼠标点击显示
                chartDeliverInfoIsShow: false,
                // 办理完毕
                completedShowFlag: false,
                // 成员意见列表
                completedDataForm: {
                    opinion: ''
                },
                //转交步骤
                deliversInfo: null,
                // 我的附言
                postComment: '',
                // 提醒查看人数:
                reminderNum: 0
                , reminderList: []
                //当前任务详情
                , nodeInfo: null
                //是否是失败状态
                , nodeInfoInitError: false
                , deliverNodeIndex: 0
                //转交数据
                , deliverInfo: {
                    taskId: '',
                    opinion: '',
                    workResultOptions: [],
                    operationType: 0,
                    deliverNodes: []
                }
                //驳回数据
                , rejectData: {
                    //驳回原因
                    rejectReason: '',
                    //当前任务ID
                    taskId: '',
                    //驳回到的步骤
                    taskRejectTos: []
                }
                //加载中
                , pageLoad: false
                //转交窗口加载
                , handOverLoad: false
                //任务状态
                , taskState: {
                    //接受
                    receive: false,
                    //取消接收
                    cancelReceive: false,
                    //办理完毕
                    completed: false,
                    //转交
                    handOver: false
                },
                //是否是创建人模式  默认为false  传入了 formId flowCode
                isCreatorMode: false,
                //是创建模式   默认为false  传入了flowCode
                isCreateMode: false,
                //是否是办理模式  默认false  传入了taskId
                isManagementMode: false,
                handOverCallback: null
                , handingProcesses: null
                , delivers: null
                //图表实例对象
                , myDiagram: null
                //驳回步骤列表
                , rejectStepList: []
                //驳回类型
                , rejectToType: 0
                //驳回线路对象
                , rejectObj: []
                //办理过程tabs 的当前tab
                , activeTab: 'tab1'
                //当前正在执行步骤索引
                , underwayStepIndex: null
                //图表节点点击事件 节点ID nodeId
                , chartClickNodeId: ''
                //图表节点点击事件 节点名称 NodeName
                , chartClickNodeName: ''
                //指定节点的转交信息列表  分页当前页
                , deliverInfoPagingCurrent: 1
                //选择人员，当前选定的人员类型
                , currentSelectedUserType: 0
                //已选的主办人数据
                , selectUserDisabledData: []
                //流程列表
                , processAllList: []
                //流程列表分页大小
                , processAllListSize: 10
                //流程列表当前页
                , processAllListCurrent: 1
                //流程列表总页数
                , processAllListTotal: 0
                //指定步骤的转交信息模块 加载
                , stepDeliversLoading: false
                , deliversLoading: false
                , rejectLoading: false
            }
        },
        provide() {
            return {
                processShell: this,
            }
        },
        inject: ["reload", "closeCurrentTab"],
        computed: {
            focusWorkStr(){
                return this.focusWork?"已关注":"未关注"
            }
        },
        props: {
            /* taskId: {
                 type: String,
                 default: ''
             },
             formId: {
                 type: String,
                 default: ''
             },
             flowCode: {
                 type: String,
                 default: ''
             }*/
        },
        mounted() {
        },
        updated() {
        },
        created() {
            //页面初始化
            this.init();
            //获取任务进度列表
            this.isFocusWork()

        },
        beforeRouteUpdate(to, from, next) {
            next();
            this.reload()
        },
        methods: {
            // 关注 或 取消关注
            // 关注 isFocus=yes
            setFocusWork(taskId, flowInstanceId, formId, flowCode, nodeId, isFocus) {
                this.$http({
                    url: this.$http.adornWorkFlowUrl("bpm/focusWork"),
                    method: "post",
                    data: this.$http.adornData({
                        'taskId': taskId,
                        'flowInstanceId': flowInstanceId,
                        'formId': formId,
                        'flowCode': flowCode,
                        'nodeId': nodeId,
                        'isFocus': isFocus // 关注 isFocus=yes 取消关注 为空
                    })
                }).then(({data}) => {
                    if (data && data.code === 40000) {
                        this.$message({
                            type: "success",
                            message: data.msg
                        });
                    } else {
                        this.messageBox && this.messageBox.close();
                        this.messageBox = this.$message.error(data.msg);
                    }
                });
            },
            // 判断是否关注此流程
            // 返回 data.isFocus
            isFocusWork() {
                let formId = this.formId? this.formId: this.currentFormId
                if (((this.flowCode == null || this.flowCode === '')
                    && (formId == null || formId === '')) || (this.currentTaskId == null || this.currentTaskId === '')) {
                    return
                }
                this.$http({
                    url: this.$http.adornWorkFlowUrl("bpm/isFocusWork"),
                    method: "get",
                    params: this.$http.adornParams({
                        'flowCode': this.flowCode,
                        'formId': formId,
                        'taskId': this.currentTaskId
                    })
                }).then(({data}) => {
                    if (data && data.code === 40000) {
                        this.focusWork = data.isFocus
                    } else {
                        this.messageBox && this.messageBox.close();
                        this.messageBox = this.$message.error(data.msg);
                    }
                });
            },
            //关注工作变更处理
            focusWorkChangeHandler(val){
                if (val) {
                    this.setFocusWork(this.currentTaskId,"", this.formId? this.formId: this.currentFormId, this.flowCode, this.nodeInfo.id, "yes")
                } else {
                    this.setFocusWork(this.currentTaskId,"", this.formId? this.formId: this.currentFormId, this.flowCode, this.nodeInfo.id, "no")
                }
            },
            updateHandler(){
                this.$emit("beforeUpdate",this.nodeInfo.availableOperations)
            },
            //保存按钮触发事件
            saveHandler() {
                //触发保存事件
                this.$emit('beforeSave', this.reloadPage);
            },
            //驳回窗口关闭回调方法
            rejectCloseHandler() {
                this.rejectData = {
                    //驳回原因
                    rejectReason: '',
                    //当前任务ID
                    taskId: '',
                    //驳回到的步骤
                    taskRejectTos: []
                }
            },
            //转交窗口关闭回调方法
            handOverCloseHandler() {
                this.deliverInfo = {
                    taskId: '',
                    opinion: '',
                    workResultOptions: [],
                    operationType: 0,
                    deliverNodes: []
                };
            },
            //获取已注册组件
            loadedComponents() {
                var loaded = [];
                var components = this.$options.components;
                for (var key in components) {
                    loaded.push(key);
                }
                return loaded;
            },
            //判断组件是否存在
            componentExists(component) {
                let components = this.loadedComponents();
                let str = component;
                str = str.replace(str[0],str[0]?str[0].toUpperCase():'');
                if(components.indexOf(str) !== -1) {
                    return true;
                }
                return false;
            },
            //关闭当前Tab页面
            configChangeHandler(val) {

            },
            closePage() {
                this.closeCurrentTab()
            },
            userPageChange() {
                this.$http({
                    url: this.$http.adornWorkFlowUrl('bpm/wfdUserPage/' + this.flowCode),
                    method: 'put',
                    data: this.$http.adornData(this.userPage)
                }).then(({data}) => {
                    if (data && data.code === 40000) {
                        this.messageBox && this.messageBox.close()
                        this.messageBox = this.$message({
                            message: '操作成功',
                            type: 'success',
                            duration: 1500
                        })
                    } else {
                        this.messageBox && this.messageBox.close()
                        this.messageBox = this.$message.error(data.msg)
                    }
                })
            },
            getUserPage(flowCode) {
                this.$http({
                    url: this.$http.adornWorkFlowUrl('bpm/wfdUserPage/' + flowCode),
                    method: 'get'
                }).then(({data}) => {
                    this.userPage = data.userPage;
                    this.activeTab = this.userPage.pageCode;
                    this.processAllListSize = this.userPage.pageSize;
                    if (this.activeTab === 'tab2') {
                        //请求数据
                        this.getAllDelivers()
                    }
                })
            },
            getSpanArr(data) {
                this.spanArr = []
                for (var i = 0; i < data.length; i++) {
                    if (i === 0) {
                        this.spanArr.push(1);
                        this.posCount = 0
                    } else {
                        // 判断当前元素与上一个元素是否相同
                        if (data[i].nodeName === data[i - 1].nodeName) {
                            this.spanArr[this.posCount] += 1;
                            this.spanArr.push(0);
                        } else {
                            this.spanArr.push(1);
                            this.posCount = i;
                        }
                    }
                }
            },
            objectSpanMethod({row, column, rowIndex, columnIndex}) {
                if (columnIndex === 0) {
                    const _row = this.spanArr[rowIndex];
                    const _col = _row > 0 ? 1 : 0;
                    return {
                        rowspan: _row,
                        colspan: _col
                    }
                }
            },
            //办理过程内容选项卡单击处理程序
            processTabsClickHandler(data) {
                let tabName = data.paneName;
                //如果是tab2 流程列表
                if (tabName === 'tab2') {
                    //请求数据
                    this.getAllDelivers()
                }
            },
            getDisabled(operationName) {
                // 根据办理人、禁用操作资源判断是否操作资源是否被禁用
                if (this.nodeInfo.availableOperations) {
                    let isD = this.nodeInfo.availableOperations.indexOf(operationName) === -1;
                    return isD
                }
            },
            getStepByArr(arr) {
                var str = '';
                for (var i = 0; i < arr.length; i++) {
                    str += (arr[i].name + '、');
                }
                return str
            },
            getCurrentNodeType() {
                switch (this.currentNodeInfo.nodeType) {
                    case 'manual':
                        return "人工节点";
                    case 'end':
                        return "结束节点";
                    case 'start':
                        return "开始节点";
                    default:
                        return "子节点"
                }
            },

            getNodeInfoByParams() {
                if (this.taskId) {
                    //判断是否传入taskId
                    this.isManagementMode = true;
                    this.currentTaskId = this.taskId;
                    //使用taskId请求nodeInfo
                    this.getNodeInfoByTaskId(() => {
                        this.setTaskState();
                        this.getUserPage(this.flowCode);
                        //获取是否已经关注
                        this.isFocusWork()

                    });
                } else if (this.flowCode && !this.formId) {
                    //判断是否传入流程标识 并且 formId为空，来判断当前是否是创建模式。
                    //创建模式下，没有真实创建任务实例，用于编辑展示表单。
                    this.isCreateMode = true;
                    //使用flowCode 请求 nodeInfo
                    this.getNodeInfoByFlowCode(() => {
                        this.setTaskState();
                        this.getUserPage(this.flowCode);
                    });


                } else if (this.flowCode && this.formId) {
                    //判断是否传入流程标识和formId ，来判断当前是否是创建人模式
                    //创建人进入模式  用于办理和查看任务的进度，与传入taskId相同。
                    this.isCreatorMode = true;
                    this.getNodeInfoByFormId(() => {
                        this.setTaskState();
                        this.getUserPage(this.flowCode);
                    });
                }
            },
            //重新加载
            reloadPage(query) {
                //比对参数,如果都一样直接执行this.reload方法
                let oldQuery = this.$route.query;
                let isChange = isObjectValueEqual(oldQuery,query);
                //如果值没有变动
                if(isChange){
                    this.reload()
                }else{
                    this.$router.push({path: this.$route.path, query: query});
                }
            },
            //初始化
            init() {
                //从路径中获取参数
                this.taskId = this.$route.query.taskId ? this.$route.query.taskId : "";
                this.formId = this.$route.query.formId ? this.$route.query.formId : "";
                this.flowCode = this.$route.query.flowCode ? this.$route.query.flowCode : "";
                this.currentFormId = this.formId;
                this.pageLoad = true;
                this.getNodeInfoByParams()
            },
            /**
             * 根据formId和flowCode请求当前任务信息nodeInfo信息 （只读模式）
             * 根据 flowCode 获取第一步 nodeInfo信息
             * **/
            getNodeInfoByFlowCode(callback) {
                let result = {
                    type: true,
                    message: '步骤信息请求成功！'
                };
                //回调函数调用 并传入参数
                reqNodeInfoByFlowCode({flowCode: this.flowCode}).then(({data}) => {
                    if (data.code === 40000) {
                        //获取步骤信息
                        //请求成功
                        this.nodeInfo = data.nodeInfo;
                        this.fromUrl = data.nodeInfo.flow.formUrl;
                        this.formExists = this.componentExists(this.fromUrl);
                        callback && callback(result);
                        if (this._events['initReturn']) {
                            this.$emit('initReturn', this.nodeInfo);
                        }
                        //判断是否注册了保存事件，如果注册了此事件则显示保存按钮
                        this.$nextTick(() => {
                            if (this._events['beforeSave']) {
                                this.saveBtnVisible = true;
                            }
                        });
                        this.pageLoad = false;
                    } else {
                        //请求成功，但是服务端发生错误
                        result.type = false;
                        result.message = "错误信息：" + data.msg;
                        this.$alert(result.message, '错误提示', {
                            confirmButtonText: '确定',
                            callback: action => {
                                this.closePage();
                            }
                        });
                    }
                }).catch(() => {
                    result.type = false;
                    result.message = 'HTTP请求失败!';
                    this.$alert(result.message, '错误提示', {
                        confirmButtonText: '确定',
                        callback: action => {
                            this.closePage();
                        }
                    });
                })
            },

            /**根据任务ID请求nodeInfo
             *
             * **/
            getNodeInfoByTaskId(callback) {
                let result = {
                    type: true,
                    message: '步骤信息请求成功！'
                };
                reqNodeInfoByTaskId(this.taskId).then(({data}) => {
                    if (data.code === 40000) {
                        this.nodeInfo = data.nodeInfo;

                        this.flowCode = data.nodeInfo.flow.id;
                        this.fromUrl = data.nodeInfo.flow.formUrl;
                        this.formExists = this.componentExists(this.fromUrl);
                        callback && callback(this.nodeInfo);
                        //判断此步骤信息里是否有保存操作
                        let allowSaveEvent = false;
                        this.nodeInfo.availableOperations.forEach((item) => {
                            if (item === this.nodeInfo.flow.formSaveOperate) {
                                allowSaveEvent = true;
                            }
                        });
                        this.$nextTick(()=>{
                            //判断表单页是否注册了beforeUpdate事件
                            if (this._events['beforeUpdate'] && allowSaveEvent) {
                                this.upDateBtnVisible = true;
                            }
                        });

                        this.$emit('initReturn', this.nodeInfo);
                        this.pageLoad = false;
                        this.currentFormId = this.nodeInfo.flow.businessKey;
                    } else {
                        result.type = false;
                        result.message = "错误信息：" + data.msg;
                        this.$alert(result.message, '错误提示', {
                            confirmButtonText: '确定',
                            callback: action => {
                                this.closePage();
                            }
                        });
                    }
                }).catch(() => {
                    result.type = false;
                    result.message = 'HTTP请求失败!';
                    this.$alert(result.message, '错误提示', {
                        confirmButtonText: '确定',
                        callback: action => {
                            this.closePage();
                        }
                    });

                });
            },
            /**
             * 使用 formId & flowCode 获取步骤信息
             * */
            getNodeInfoByFormId(callback) {
                let result = {
                    type: true,
                    message: '步骤信息请求成功！'
                };
                reqNodeInfoByFormId({businessKey: this.formId, code: this.flowCode}).then(({data}) => {
                    if (data.code === 40000) {
                        this.nodeInfo = data.nodeInfo;
                        this.fromUrl = data.nodeInfo.flow.formUrl;
                        this.currentTaskId = this.nodeInfo.taskId;
                        this.formExists = this.componentExists(this.fromUrl);
                        this.$emit('initReturn', this.nodeInfo);
                        this.pageLoad = false;
                        callback && callback(result);
                        //判断此步骤信息里是否有保存操作
                        let allowSaveEvent = false;
                        this.nodeInfo.availableOperations.forEach((item) => {
                            if (item === this.nodeInfo.flow.formSaveOperate) {
                                allowSaveEvent = true;
                            }
                        });
                        this.$nextTick(()=>{
                            //判断表单页是否注册了beforeUpdate事件
                            if (this._events['beforeUpdate'] && allowSaveEvent) {
                                this.upDateBtnVisible = true;
                            }
                        });
                    } else {
                        result.type = false;
                        result.message = "错误信息：" + data.msg;
                        this.$alert(result.message, '错误提示', {
                            confirmButtonText: '确定',
                            callback: action => {
                                this.closePage();
                            }
                        });
                    }
                }).catch(() => {
                    result.type = false;
                    result.message = 'HTTP请求失败。';
                    this.$alert(result.message, '错误提示', {
                        confirmButtonText: '确定',
                        callback: action => {
                            this.closePage();
                        }
                    });
                });
            },
            //转交请求方法
            beginHandOver(callback) {
                /*deliverInfo: {
                    taskId: '',
                        opinion: '',
                        workResultOptions: [],
                        operationType: 0,
                        deliverNodes: []
                },*/
                if (callback) this.handOverCallback = callback;
                this.transferShowFlag = true;
                this.$nextTick(() => {
                    this.$refs.handOverForm.resetFields();
                });
                if (this.isCreatorMode) {
                    this.getNextStepsByNodeId()
                } else if (this.isManagementMode) {
                    this.getNextStepsByTaskId()
                }
                // 重置表单
                this.checkboxGroup = [];
                this.deliverInfo = {
                    taskId: '',
                    opinion: '',
                    workResultOptions: [],
                    operationType: 0,
                    deliverNodes: []
                }
            },
            /**
             * 只传flowCoede 的查看模式 转 办理模式
             * */
            beginTask(data) {
                var result = {
                    type: true,
                    message: '请求成功！'
                };
                reqNodeInfoByFormId({businessKey: data.formId, code: data.flowCode}).then(({data}) => {
                    if (data.code === 40000) {
                        this.nodeInfo = data.nodeInfo;
                        data.callback && data.callback(result);
                        this.$emit('initReturn', this.nodeInfo);
                        //是否是创建人模式  默认为false  传入了 formId flowCode
                        this.isCreatorMode = true;
                        //是创建模式   默认为false  传入了flowCode
                        this.isCreateMode = false;
                        //是否是办理模式  默认false  传入了taskId
                        this.isManagementMode = false;
                        this.pageLoad = false;
                    } else {
                        result.type = false;
                        result.message = "错误信息：" + data.msg;
                        data.callback && data.callback(result);
                        this.$alert(result.message, '提示', {
                            confirmButtonText: '确定',
                        });
                    }
                }).catch(() => {
                    result.type = false;
                    result.message = 'HTTP请求失败。';
                    data.callback && data.callback(result);
                    this.$alert(result.message, '请求步骤信息', {
                        confirmButtonText: '确定',
                    });
                });
            },
            //办理完毕请求方法
            beginCompleted(callback) {
                this.deliverInfo.taskId = this.currentTaskId;
                //回调函数调用 并传入参数
                var result = {
                    type: true,
                    message: '办理完毕！'
                };
                reqDeliverWork(this.deliverInfo).then(({data}) => {
                    if (data.code === 40000) {
                        //请求成功
                        this.completedShowFlag = false;
                        this.$message({
                            type: "success",
                            message: result.message
                        });
                        callback && callback(result);
                        this.closePage()
                    } else {
                        //请求成功，但是服务端发生错误
                        result.type = false;
                        result.message =  "错误信息：" + data.msg;
                        this.$alert(result.message, "办理任务", {
                            type: 'error',
                        });
                        callback && callback(result);
                    }
                }).catch(() => {
                    result.type = false;
                    result.message = 'HTTP请求失败';
                    this.$alert(result.message, "办理任务", {
                        type: 'error',
                    });
                    callback && callback(result);
                });
            },
            //接收请求方法
            beginReceive(callback) {
                var result = {
                    type: true,
                    message: '已成功接收任务'
                };
                reqClaimTask(this.currentTaskId).then(({data}) => {
                    if (data.code === 40000) {
                        //请求成功
                        callback && callback(result);
                        this.$message({
                            type: "success",
                            message: result.message
                        });
                        //重新加载任务
                        this.reload()
                    } else {
                        //请求成功，但是服务端发生错误
                        result.type = false;
                        result.message = "错误信息：" + data.msg;
                        this.$alert(result.message, "接受任务", {
                            type: 'error',
                        });
                        callback && callback(result);
                    }
                }).catch(() => {
                    result.type = false;
                    result.message = 'HTTP请求失败';
                    this.$alert(result.message, "接受任务", {
                        type: 'error',
                    });
                    callback && callback(result);
                });
            },
            //取消接受请求方法
            beginCancelReceive(callback) {
                let result = {
                    type: true,
                    message: '已取消接受任务！'
                };
                //回调函数调用 并传入参数
                ///bpm-demo/bpm/claimTask/任务ID
                reqRevokeClaimTask(this.currentTaskId).then(({data}) => {
                    //.log(data);
                    if (data.code === 40000) {
                        //请求成功
                        callback && callback(result);
                        this.$message({
                            type: "success",
                            message: result.message
                        });
                        this.closePage()
                    } else {
                        //请求成功，但是服务端发生错误
                        result.type = false;
                        result.message ="错误信息：" + data.msg;
                        callback && callback(result);
                        this.$alert(result.message, "取消接受任务", {
                            type: "error"
                        })
                    }
                }).catch(() => {
                    result.type = false;
                    result.message = 'HTTP请求失败。';
                    callback && callback(result);
                    this.$alert(result.message, "取消接受任务", {
                        type: "error"
                    })
                });
            },
            //根据当前的任务状态判断界面的显示
            setTaskState() {
                this.taskState = {
                    //接受
                    receive: false,
                    //取消接收
                    cancelReceive: false,
                    //办理完毕
                    completed: false,
                    //转交
                    handOver: false,
                    //驳回
                    reject: false
                };

                //userType= 0  state=1  hostMode=0
                //  d.nodeInfo.state===1&&d.nodeInfo.userType===0
                if (!this.isCreateMode && this.nodeInfo.allowClaim) {
                    //接受
                    this.taskState.receive = true;
                }
                if (!this.isCreateMode && this.nodeInfo.state === 1 && this.nodeInfo.userType === 0 && this.nodeInfo.operationType === 0) {
                    //转交
                    this.taskState.handOver = true;
                }
                if (!this.isCreateMode && this.nodeInfo.allowRevokeClaim) {
                    //取消接收
                    this.taskState.cancelReceive = true;
                }
                if (!this.isCreateMode && this.nodeInfo.state === 1 && this.nodeInfo.userType === 1 && !this.nodeInfo.allowClaim) {
                    //办理完毕
                    this.taskState.completed = true;
                }
                if (!this.isCreateMode && this.nodeInfo.allowReject) {
                    this.taskState.reject = true;
                }
            },
            //选项卡点击
            menuSelectHandle(index) {
                this.currentMenuIndex = index;
                if (index === 3 && !this.myDiagram) {
                    this.$nextTick(() => {
                        this.chartOnload = true;
                        if (this.isCreateMode) {
                            this.creatorModeChartLoad()
                        } else {
                            !this.handingProcesses && this.getTaskProcess();
                        }
                    });
                }
            },

            //根据传入的步骤数据判断此步骤可能存在的操作交互
            stepOperationHandler(item) {
                let operation = {
                    //主办人  否
                    isSelectHost: false,
                    //协办人  否
                    isSelectCo: false,
                    //单选经办人 单选
                    isSelectHandleSingle: false,
                    //多选经办人
                    isSelectHandle: false,
                    promptInfo: ''
                };
                let deliverUsers = [];

                if (item.nodeType === "end") {
                    operation.promptInfo = "此步骤为结束步骤，转交后此流程将会结束。";
                } else {
                    if (!item.enableManualSelParticipant) {
                        //主办模式：0 、 启用手动选人（）
                        // 遍历获取所有的人员名称，并且展示到界面
                        let users = [];
                        item.nextStepUsers.forEach((itemA, index) => {
                            users.push(itemA.realName);
                        });
                        operation.promptInfo = users.join("，");
                        //如果主办模式为 1 指定主办人
                        //找到人员里的默认主办人
                        //将其存到转交人员数组里
                        if (item.hostMode === 1) {
                            item.nextStepUsers.forEach((user, userIndex) => {
                                //将默认主办人设为主办人
                                if (user.userType === 0) {
                                    operation.promptInfo = "指定主办人：" + user.realName;
                                    deliverUsers.push(user);
                                }
                            })
                        } else {
                            //其他模式选中所有人员
                            deliverUsers = JSON.parse(JSON.stringify(item.nextStepUsers));
                        }
                    } else {
                        //启用了手动选择
                        if (item.hostMode === 0) {
                            //主办模式：最先接收工作的办理人主办
                            //判断是否启用了单人办理模式
                            if (item.enableHostOnly) {
                                //单选经办人
                                operation.isSelectHandleSingle = true;
                            } else {
                                //多选经办人
                                operation.isSelectHandle = true;
                            }
                        } else if (item.hostMode === 1) {
                            //主办模式：指定主办人
                            //判断是否启用了单人办理模式
                            if (item.enableHostOnly) {
                                //主办人
                                operation.isSelectHost = true;
                            } else {
                                //主办人
                                operation.isSelectHost = true;
                                //多选经办人
                                operation.isSelectHandle = true;
                            }
                        } else if (item.hostMode === 2) {
                            //主办模式：在允许结转之后办理的办理人主办
                            //判断是否启用了单人办理模式
                            if (item.enableHostOnly) {
                                //单选经办人
                                operation.isSelectHandleSingle = true;
                            } else {
                                //多选经办人
                                operation.isSelectHandle = true;
                            }
                        } else if (item.hostMode === 3) {
                            //主办模式：任何参与人都可主办
                            //判断是否启用了单人办理模式
                            if (item.enableHostOnly) {
                                //单选经办人
                                operation.isSelectHandleSingle = true;
                            } else {
                                //多选经办人
                                operation.isSelectHandle = true;
                            }
                        }
                    }
                }
                return {
                    nodeId: item.nodeId,
                    deliverUsers: deliverUsers,
                    name: item.name,
                    operation: operation
                };
            },
            //转交步骤选择结果处理
            selectStepHandler(data) {
                //默认操作是选择
                let isChecked = true;
                let isSelectManyNextStep = false;
                if (this.nodeInfo.flowOutMode === 2 && this.nodeInfo.allowMultipleSelection === 1) {
                    isSelectManyNextStep = true
                }
                //判断当前操作是选择还是取消选择
                this.deliverInfo.deliverNodes.forEach((item, index) => {
                    //如果存在
                    if (item.nodeId === data.nodeId) {
                        this.deliverInfo.deliverNodes.splice(index, 1);
                        //当前操作为取消选择
                        isChecked = false;
                    }
                });
                //当前操作是选择
                if (isChecked) {
                    //判断是否可以多选
                    //不可多选的情况下先清空选择
                    if (!isSelectManyNextStep) {
                        //取消所有已选
                        this.$set(this.deliverInfo, 'deliverNodes', []);
                        this.checkboxGroup = [];
                        //再将数据抛入
                        this.checkboxGroup.push(data.nodeId);
                    }
                    //获取选择步骤的操作
                    let nextStepData = this.stepOperationHandler(data);
                    //添加转交步骤结果
                    //存储转交步骤详情
                    this.deliverInfo.deliverNodes.push(nextStepData);
                } else {
                    //当前操作为取消选择
                    //删除已选转交步骤结果
                    this.deliverInfo.deliverNodes.forEach((item, index) => {
                        if (item.nodeId === data.nodeId) {
                            this.deliverInfo.deliverNodes.splice(index, 1)
                        }
                    });
                }
            },
            // 接收 按钮按下
            acceptHandler() {
                this.$confirm('您确定要接收此项任务？', '提示', {
                    confirmButtonText: '确定',
                    cancelButtonText: '取消',
                    type: 'info'
                }).then(() => {
                    if (this._events['beforeReceive']) {
                        this.$emit('beforeReceive', this.beginReceive)
                    } else {
                        this.beginReceive((result) => {
                        })
                    }
                }).catch(() => {

                });
            },
            // 取消接收 按钮按下
            cancelAcceptHandler() {
                this.$confirm(`您确定要取消接受此任务?`, {
                    confirmButtonText: '确定',
                    cancelButtonText: '取消',
                    type: 'warning'
                }).then(() => {
                    if (this._events['beforeCancelReceive']) {
                        this.$emit('beforeCancelReceive', this.beginCancelReceive)
                    } else {
                        this.beginCancelReceive((result) => {
                        })
                    }
                }).catch()
            },
            // 办结完毕 按钮
            completedHandler() {
                this.completedShowFlag = true;
                // 重置表单
                if (this.$refs['completedDataForm'] !== undefined) {
                    this.$refs['completedDataForm'].resetFields()
                }
                this.completedDataForm.opinion = ''
            },
            // 办结完毕 确定按钮
            beforeCompleted() {
                if (this._events['beforeCompleted']) {
                    this.$emit('beforeCompleted', this.beginCompleted)
                } else {
                    this.beginCompleted((result) => {
                    })
                }
            },
            // 转交按钮点击事件
            transferHandler() {
                // let allowSaveEvent = false;
                // this.nodeInfo.availableOperations.forEach((item) => {
                //     if (item === this.nodeInfo.flow.formSaveOperate) {
                //         allowSaveEvent = true;
                //     }
                // });
                // if (this._events['beforeUpdate'] && allowSaveEvent ) {
                //
                // }
                if (this._events['beforeHandOver']) {
                    this.$emit('beforeHandOver', this.beginHandOver,this.nodeInfo.flow.formSaveOperate);
                } else {
                    this.beginHandOver((result) => {
                    })
                }
            },
            // 转交确定按钮点击事件
            handOverHandler() {
                let validationResult = this.handOverValidation();
                if (validationResult.type) {
                    this.handOverLoad = true;
                    this.deliverInfo.taskId = this.currentTaskId;
                    let result = {
                        type: true,
                        message: '转交成功！'
                    };
                    reqDeliverWork(this.deliverInfo).then(({data}) => {
                        this.handOverLoad = false;
                        if (data.code === 40000) {
                            //请求成功
                            this.handOverCallback && this.handOverCallback(result);
                            this.$message({
                                type: 'success',
                                message: result.message
                            });
                            this.closePage();
                            this.transferShowFlag = false;
                        } else {
                            //请求成功，但是服务端发生错误
                            result.type = false;
                            result.message = "错误信息：" + data.msg;
                            this.$alert(result.message, "转交任务", {
                                type: 'error',
                            });

                            this.handOverCallback && this.handOverCallback(result);
                        }
                    }).catch(() => {
                        result.type = false;
                        result.message = 'HTTP请求失败';
                        this.$alert(result.message, "转交任务", {
                            type: 'error',
                        });
                        this.handOverCallback && this.handOverCallback(result);
                    });
                } else {
                    this.$message.error(validationResult.message);
                }
            },
            //人员选择按钮点击事件
            selectHandler(nodeId, isSingle, index, userType) {
                //传入当前数据
                let importUsers = [];
                //当前所选用户类型
                this.currentSelectedUserType = userType;
                this.deliverNodeIndex = index;
                let users = this.deliverInfo.deliverNodes[index].deliverUsers;
                if (users.length > 0) {
                    users.forEach((item, index) => {
                        if (userType === item.userType) {
                            importUsers.push({
                                name: item.realName,
                                id: item.userId
                            })
                        }
                    })
                }
                this.currentImportData = importUsers;
                this.isSingle = isSingle;
                this.currentNodeId = nodeId;
                this.nextSteps.forEach(item => {
                    if (item.nodeId === nodeId) {
                        this.currentIsAll = [];
                        item.nextStepUsers.forEach((user) => {
                            this.currentIsAll.push({
                                name: user.realName,
                                id: user.userId
                            })
                        });
                    }
                });
                this.$nextTick(() => {
                    this.$refs.selectUserForAll.init()
                })
            },
            //获取已选用户的数据
            getUserName(data, userType) {
                let str = '';
                data.forEach((item, index) => {
                    if (userType === item.userType) {
                        str += item.realName;
                        str += "，";
                    }
                });
                return str
            },
            //人员选择结果
            selectResultHandler(selectionResult) {
                //currentSelectedUserType
                //当前选人所选的用户类型
                //是单选模式 为主办人
                if (this.isSingle) {
                    //清空用户
                    this.$set(this.deliverInfo.deliverNodes[this.deliverNodeIndex], 'deliverUsers', []);
                } else {
                    //如果为协办人
                    this.deliverInfo.deliverNodes[this.deliverNodeIndex].deliverUsers.forEach((userData, index) => {
                        if (userData.userType === 1) {
                            //删除所有已选主办人
                            this.deliverInfo.deliverNodes[this.deliverNodeIndex].deliverUsers.splice(index, 1)
                        }
                    });
                }
                //如果选择类型为主办人选择   则将ID 存放到禁用选择数据里
                if (this.currentSelectedUserType === 0) {
                    //清空历史数据
                    this.selectUserDisabledData = [];
                    selectionResult.forEach(item => {
                        this.selectUserDisabledData.push(item.id);
                    })
                }
                if (selectionResult.length > 0) {
                    //判断当前所选步骤的nodeId  当前的是否单选  单选为主办人  非单选为协办人
                    this.deliverInfo.deliverNodes.forEach((itemA, indexA) => {
                        //找到当前步骤的结果数据
                        if (itemA.nodeId === this.currentNodeId) {

                            //将选择出来的数据推入
                            selectionResult.forEach((item, index) => {
                                this.deliverInfo.deliverNodes[indexA].deliverUsers.push({
                                    userId: item.id,
                                    realName: item.name,
                                    //如果是单选模式选出的结果 为主办人 否则就是协办人
                                    userType: this.currentSelectedUserType
                                })
                            });
                        }
                    })
                }
            },
            // 回复
            replyHandler(id) {

            },
            // 保存附言
            commitHandler() {

            },
            // 提醒查看
            reminderViewHandler() {
                this.$nextTick(() => {
                    this.$refs.selectUserForAll2.init()
                })
            },
            selectResult2Handler(data) {
                this.reminderList = data;
                this.reminderNum = data.length
            },

            /**  获取到转交步骤后的处理程序
             *
             * */
            nextStepsHandler() {
                if (this.nodeInfo.flowOutMode !== 2) {
                    //重置选择结果合集
                    this.checkboxGroup = [];
                    //如果不为手动选择
                    this.nextSteps.forEach((step, index) => {
                        //将转交数据直接放到转交信息里 initData.handOverData.deliverNodes
                        let nextStepData = this.stepOperationHandler(step);
                        this.deliverInfo.deliverNodes.push(nextStepData);
                    });
                } else {
                    this.nextSteps.forEach((step, index) => {
                        //判断转交步骤是否可以选择  是否有默认路径  是否有必选路径
                        if (step.defaultLink || step.mandatoryLink) {
                            this.checkboxGroup.push(step.nodeId);
                            let nextStepData = this.stepOperationHandler(step);
                            this.deliverInfo.deliverNodes.push(nextStepData);
                        }
                    })
                }

                /* this.nextSteps*/
            },
            /**
             * 按 nodeId flowCode formId 获取转交步骤
             * reqNextStepsByNodeId({formId,flowCode,nodeId})
             * */
            getNextStepsByNodeId() {
                reqNextStepsByNodeId({
                    formId: this.formId,
                    flowCode: this.flowCode,
                    nodeId: this.nodeInfo.id
                }).then(({data}) => {
                    if (data.code === 40000) {
                        this.nextSteps = data.nextSteps;
                        this.nextStepsHandler()
                    } else {
                        this.$alert("错误信息：" + data.msg, '错误提示', {
                            confirmButtonText: '确定',
                            type:'error'
                        });
                    }
                }).catch(() => {
                    this.$alert('HTTP请求失败！', '错误提示',{
                        confirmButtonText: '确定',
                        type:'error'
                    });
                })
            },
            /**s
             * 按 taskId formId 获取转交步骤
             * reqNextStepsByNodeId
             * */
            getNextStepsByTaskId() {
                reqNextStepsByTaskId(this.taskId).then(({data}) => {
                    if (data.code === 40000) {
                        this.nextSteps = data.nextSteps;
                        this.nextStepsHandler()
                    } else {
                        this.$alert("错误信息：" + data.msg, '错误提示', {
                            confirmButtonText: '确定',
                            type:'error'
                        });
                    }
                }).catch(() => {
                    this.$alert('HTTP请求失败。','错误提示', {
                        confirmButtonText: '确定',
                        type:'error'
                    });
                })
            },

            /**  转交验证
             *
             * */
            handOverValidation() {
                var nodeInfo = this.nodeInfo;
                var handOverInfo = this.deliverInfo;
                var result = {
                    type: true,
                    message: '验证成功!'
                };
                //this.transferDataForm
                //结果长度小于最小结果长度
                if (handOverInfo.workResultOptions.length < nodeInfo.minSelResult) {
                    result = {
                        type: false,
                        message: '办理结果至少需要选择' + nodeInfo.minSelResult + '个！'
                    }
                } else if (nodeInfo.flowOutMode === 2) {
                    //判断步骤选择
                    if (handOverInfo.deliverNodes.length < 1) {
                        result = {
                            type: false,
                            message: '至少选择一个转交步骤！'
                        }
                    } else {
                        //有了下一步骤的选择结果
                        //遍历选择结果
                        handOverInfo.deliverNodes.forEach((itemA, i) => {
                            //遍历步骤规则数据
                            this.nextSteps.forEach((itemB, j) => {
                                //找到nodeId对应规则
                                if (itemA.nodeId === itemB.nodeId) {
                                    //判断下一步骤类型不是结束节点  执行以下验证
                                    if (itemB.nodeType !== 'end') {
                                        var num = 0;
                                        itemA.deliverUsers.forEach((itemD, s) => {
                                            if (itemD.userType == 0) {
                                                num++;
                                            }
                                        });
                                        if (!itemA.operation.isSelectHost && !itemA.operation.isSelectHandle && !itemA.operation.isSelectHandleSingle && !itemA.operation.isSelectCo) {
                                            return result;
                                        }
                                        //验证规则
                                        //主办人选择  并且人员长度为0
                                        if (itemA.operation.isSelectHost && itemA.deliverUsers.length < 1) {
                                            result = {
                                                type: false,
                                                message: '转交步骤【' + itemA.name + '】至少选择一位主办人！'
                                            }
                                        } else if ((itemA.operation.isSelectHandle || itemA.operation.isSelectHandleSingle) && itemA.deliverUsers.length < 1) {
                                            result = {
                                                type: false,
                                                message: '转交步骤【' + itemA.name + '】请选择至少一位经办人！'
                                            }
                                        } else if (itemA.operation.isSelectCo && itemA.deliverUsers.length < 1) {
                                            result = {
                                                type: false,
                                                message: '转交步骤【' + itemA.name + '】请选择至少一位协办人！'
                                            }
                                        }
                                    }
                                }
                            })
                        })
                    }
                }
                return result;
            },

            /** 获取任务进程
             *
             * */
            getTaskProcess() {
                //获取任务进程 在创建模式下不用获取
                if (this.isCreateMode) return;
                //判断是否有taskId
                if (this.isManagementMode && this.currentTaskId) {
                    //使用taskId请求
                    reqTaskProcessByTaskId(this.currentTaskId).then(({data}) => {
                        if (data.code === 40000) {
                            this.handingProcesses = data.flow;
                            this.chartLoad();
                        } else {
                            this.$alert(data.msg, "错误提示", {
                                type: "error"
                            })
                        }
                    }).catch((e) => {
                        this.$alert("HTTP请求失败。", "错误提示", {
                            type: "error"
                        })
                    });
                } else {
                    reqTaskProcessByBusinessKey({formId: this.formId, flowCode: this.flowCode}).then(({data}) => {
                        if (data.code === 40000) {
                            this.handingProcesses = data.flow;
                            this.chartLoad();
                        } else {
                            this.$alert("错误信息：" + data.msg, "错误提示", {
                                type: "error"
                            })
                        }
                    }).catch(() => {
                        this.$alert("HTTP请求失败。", "错误提示", {
                            type: "error"
                        })
                    })
                }
            },
            /** 获取当前流程所有的办理步骤信息
             *
             * */
            getAllDelivers() {
                //获取任务进程 在创建模式下不用获取
                if (this.isCreateMode) return;
                this.deliversLoading = true;
                //进入流程需要获取
                if (this.currentTaskId) {
                    reqAllHandingProcessByTaskId({
                        taskId: this.currentTaskId,
                        current: this.processAllListCurrent,
                        size: this.processAllListSize,
                    }).then(({data}) => {
                        this.deliversLoading = false;
                        if (data.code === 40000) {

                            this.processAllListTotal = data.total;
                            this.getSpanArr(data.tasks);
                            this.processAllList = data.tasks;


                        } else {
                            this.$message({
                                showClose: true,
                                message: '错误信息：'+ data.msg,
                                type: 'error'
                            });
                        }
                    }).catch(() => {
                        this.$message({
                            showClose: true,
                            message: 'HTTP请求失败！',
                            type: 'error'
                        });
                    })
                }
            },
            //指定节点转交信息 分页变化事件
            deliverInfoPagingChange(current) {
                this.deliverInfoPagingCurrent = current;
                this.getStepDelivers()
            },
            /** 获取指定步骤 指定节点的办理意见
             *
             * */
            getStepDelivers(callBack) {
                this.stepDeliversLoading = true;
                if (this.isCreateMode) return;
                let deliverInfoParams = {};
                if (this.isManagementMode && this.currentTaskId) {
                    deliverInfoParams = {
                        taskId: this.currentTaskId,
                        nodeId: this.chartClickNodeId,
                        size: 10,
                        current: this.deliverInfoPagingCurrent,
                    }
                } else {
                    deliverInfoParams = {
                        flowCode: this.flowCode,
                        businessKey: this.formId,
                        nodeId: this.chartClickNodeId,
                        size: 10,
                        current: this.deliverInfoPagingCurrent,
                    }
                }
                if (this.isManagementMode && this.currentTaskId) {
                    reqListProcessTasksByTaskId(deliverInfoParams).then(({data}) => {
                        if (data.code === 40000) {
                            this.deliversInfo = data;
                            this.stepDeliversLoading = false;
                            callBack && callBack(data)
                        }
                    }).catch(() => {
                    })
                } else {
                    reqListProcessTasksByBusinessKey(deliverInfoParams).then(({data}) => {
                        if (data.code === 40000) {
                            this.deliversInfo = data;
                            callBack && callBack(data)
                        }
                    }).catch(() => {
                    });
                }
            },
            /** 获取驳回步骤列表
             *
             * */
            getRejectList(callback) {
                reqListTasksRejectTo(this.currentTaskId).then(({data}) => {
                    if (data.code === 40000) {
                        this.rejectToType = data.rejectTo;
                        this.rejectStepList = data.switchTasks;
                        //如果驳回类型为第一步
                        if (this.rejectToType === 0) {
                            this.rejectData.taskRejectTos.push({
                                taskId: data.switchTasks.taskId,
                                nodeName: data.switchTasks.nodeName
                            })
                        }
                        //如果驳回类型为上一步
                        else if (this.rejectToType === 1) {
                            //不可选择步骤
                            if (!this.nodeInfo.allowConfigReject) {
                                this.rejectStepList.forEach((rejectStep, rejectIndex) => {
                                    this.rejectData.taskRejectTos.push({
                                        taskId: rejectStep.taskId,
                                        nodeName: rejectStep.nodeName
                                    })
                                })
                            }
                        }
                        //如果驳回类型为指定步骤
                        else if (this.rejectToType === 2) {
                            //是否有多个分支
                            this.rejectStepList.forEach((itemA,indexA)=>{
                                //动态设置双向绑定数据
                                this.rejectSteps[indexA] = '';
                            });
                        }
                        callback && callback()
                    }
                }).catch(() => {
                    this.$message.error(data.msg)
                })
            },
            //驳回按钮点击事件
            rejectClickHandler() {
                this.getRejectList(() => {
                    //获取驳回列表成功后回调
                    //驳回类型为第一步
                    this.rejectData.taskId = this.nodeInfo.taskId;
                    if (this.rejectToType === 0) {
                        this.rejectData.taskRejectTos.push({
                            taskId: this.rejectStepList.taskId,
                            nodeName: this.rejectStepList.nodeName
                        })
                    }
                    //驳回类型为上一步
                    //并且不可配置选择
                    if (this.rejectToType === 1 && !this.nodeInfo.allowConfigReject) {
                        this.rejectStepList.forEach((rejectStep, rejectIndex) => {
                            this.rejectData.taskRejectTos.push({
                                taskId: rejectStep.taskId,
                                nodeName: rejectStep.nodeName
                            })
                        })
                    }
                });
                this.rejectShowFlag = true;
            },

            //上一部 驳回步骤 checkbox 选择事件处理
            rejectStepSelectHandler(step, index) {
                //是否允许修改驳回步骤
                //如果允许则可变更
                //判断当前是选择还是取消选择
                let isChecked = true;
                this.rejectData.taskRejectTos.forEach((rejectStep, rejectStepIndex) => {
                    if (step.taskId === rejectStep.taskId) {
                        isChecked = false;
                    }
                });
                if (isChecked) {
                    this.rejectData.taskRejectTos.push(step);
                } else {
                    //如果是取消选择
                    //删除原有驳回数据里已选的数据
                    this.rejectData.taskRejectTos = this.rejectData.taskRejectTos.filter((taskReject) => {
                        return taskReject.taskId !== step.taskId;
                    });
                }
            },
            //驳回步骤 radio 选择事件处理
            rejectStepSingleHandler(step, index) {
                let msg = '';
                let branch = index;
                let isHas = false;
                //判断当前是否已经选择
                this.rejectData.taskRejectTos.forEach((item, rejectIndex) => {
                    if (step.taskId === item.taskId && branch === item.branch) {
                        isHas = true;
                    }
                });
                //如果不存在,清空当前分支下的所有数据   并将数据存入
                if (!isHas) {
                    //清空当前分支的数据
                    this.rejectData.taskRejectTos = this.rejectData.taskRejectTos.filter((item) => {
                        return item.branch !== branch;
                    });
                    //将数据存入
                    this.rejectData.taskRejectTos.push({
                        branch: branch,
                        taskId: step.taskId,
                        nodeName: step.nodeName
                    })
                }
            },
            //驳回 确定按钮 提交驳回数据
            rejectHandler() {
                if (this._events['beforeReject']) {
                    this.$emit("beforeReject", this.beginReject);
                } else {
                    this.beginReject((result) => {
                    })
                }
            },
            beginReject(callback) {
                this.deliverInfo.taskId = this.currentTaskId;
                let result = {
                    type: true,
                    message: '驳回成功！'
                };
                this.rejectLoading = true;
                reqRejectWork(this.rejectData).then(({data}) => {
                    if (data.code === 40000) {
                        //请求成功
                        this.$message({
                            type: "success",
                            message: result.message
                        });
                        this.rejectLoading = false;
                        callback(result);
                        this.closePage();
                    } else {
                        result.type = false;
                        result.message = "错误信息：" + data.msg;
                        this.$alert(result.message, "错误提示", {
                            type: 'error',
                        });
                        callback(result)
                    }
                }).catch(() => {
                    result.type = false;
                    result.message = 'HTTP请求失败。';
                    this.$alert(result.message, "错误提示", {
                        type: 'error',
                    });
                    callback(result)
                });
            },
            /** 图表初始化
             *
             * */
            chartInit() {
                let _this = this;
                if (window.goSamples) goSamples();  // init for these samples -- you don't need to call this
                let $MAKE = go.GraphObject.make;  // for conciseness in defining templates
                let icons = {
                    user: "M967.86963 773.575111l-71.755852-71.604148 35.877926-35.764148c11.908741-11.870815 83.626667 59.733333 71.717926 71.604148l-35.877926 35.764148z m-208.402963 207.985778l-71.755852-71.604148 195.015111-193.080889 71.755852 71.566222-195.015111 193.118815zM646.371556 1024l27.382518-100.124444 71.111111 71.035259-98.493629 29.089185z m-34.247112-125.003852l-16.952888 56.471704c-45.397333 2.389333-104.903111 3.413333-160.919704 3.413333-265.367704 0-415.288889-20.555852-415.288889-119.845926 0-80.668444 61.288296-183.637333 272.042667-242.30874 50.479407-11.681185 75.548444-61.591704 30.53037-108.088889h0.379259c-58.785185-56.699259-97.848889-153.069037-97.848889-248.907852C224.06637 90.642963 318.122667 0 434.213926 0c116.091259 0 210.185481 90.718815 210.185481 239.691852 0 96.180148-39.367111 192.853333-98.455703 249.438815-44.145778 46.383407-19.418074 95.383704 30.492444 107.406222 151.021037 52.717037 215.684741 118.139259 215.684741 118.139259l-179.996445 184.32z",
                    none: "",
                    subFlow: "M391.716612 464.665471a171.551311 171.551311 0 0 1 0 85.207605l294.250262 170.41521a170.41521 170.41521 0 1 1-60.213374 96.568618l-293.114161-170.415209a170.41521 170.41521 0 1 1-6.816608-273.800437L625.7535 197.681643A170.41521 170.41521 0 1 1 796.168709 340.830419a169.279108 169.279108 0 0 1-113.610139-44.307954z",
                    close: "M31.708 25.708c-0-0-0-0-0-0l-9.708-9.708 9.708-9.708c0-0 0-0 0-0 0.105-0.105 0.18-0.227 0.229-0.357 0.133-0.356 0.057-0.771-0.229-1.057l-4.586-4.586c-0.286-0.286-0.702-0.361-1.057-0.229-0.13 0.048-0.252 0.124-0.357 0.228 0 0-0 0-0 0l-9.708 9.708-9.708-9.708c-0-0-0-0-0-0-0.105-0.104-0.227-0.18-0.357-0.228-0.356-0.133-0.771-0.057-1.057 0.229l-4.586 4.586c-0.286 0.286-0.361 0.702-0.229 1.057 0.049 0.13 0.124 0.252 0.229 0.357 0 0 0 0 0 0l9.708 9.708-9.708 9.708c-0 0-0 0-0 0-0.104 0.105-0.18 0.227-0.229 0.357-0.133 0.355-0.057 0.771 0.229 1.057l4.586 4.586c0.286 0.286 0.702 0.361 1.057 0.229 0.13-0.049 0.252-0.124 0.357-0.229 0-0 0-0 0-0l9.708-9.708 9.708 9.708c0 0 0 0 0 0 0.105 0.105 0.227 0.18 0.357 0.229 0.356 0.133 0.771 0.057 1.057-0.229l4.586-4.586c0.286-0.286 0.362-0.702 0.229-1.057-0.049-0.13-0.124-0.252-0.229-0.357z"
                };

                function getAttrByState(type, progress) {
                    if (type === 0) {
                        if (progress === 'unexecuted') {
                            //进行中
                            return 'rgba(0,0,0,0.4)'
                        } else if (progress === 'completed') {
                            //完成
                            return '#4a8aff'
                        } else if (progress === 'reject') {
                            //驳回
                            return '#ff2a44'
                        } else if (progress === 'completedAndRelevant') {
                            //驳回
                            return '#1a9d00'
                        }
                    } else if (type === 1) {
                        if (progress === 'unexecuted') {
                            //进行中
                            return 1
                        } else if (progress === 'completed') {
                            //完成
                            return 1
                        } else if (progress === 'reject') {
                            //驳回
                            return 2
                        } else if (progress === 'completedAndRelevant') {
                            //驳回
                            return 1
                        }
                    }

                }

                _this.myDiagram =
                    $MAKE(go.Diagram, "handleProcessChart",  // must name or refer to the DIV HTML element
                        {
                            "toolManager.mouseWheelBehavior": go.ToolManager.WheelZoom,
                            //拖动工具#是否能拖动链接
                            "draggingTool.dragsLink": true,
                            //拖动工具#是否启用网格对齐
                            "draggingTool.isGridSnapEnabled": true,
                            //链接工具#未链接的连接线是否有效
                            //"linkingTool.isUnconnectedLinkValid": false,
                            //链接工具#节点上的链接接口热区范围
                            // "linkingTool.portGravity": 0,
                            //再链接工具(换衬工具)#未链接的连接线是否有效
                            "relinkingTool.isUnconnectedLinkValid": false,
                            //再链接工具(换衬工具)#节点上的链接接口热区范围
                            "relinkingTool.portGravity": 20,
                            //再链接工具(换衬工具)#手动转移连接线端点：起点
                            "LinkDrawn": showLinkLabel,  // this DiagramEvent listener is defined below
                            "LinkRelinked": showLinkLabel,
                            //旋转工具#手柄定位
                            /* "rotatingTool.handleAngle": 270,
                             //旋转工具#手柄距离
                             "rotatingTool.handleDistance": 30,
                             //旋转工具#最小旋转角度
                             "rotatingTool.snapAngleMultiple": 15,
                             //旋转工具#捕捉角度
                             "rotatingTool.snapAngleEpsilon": 15,*/
                            //撤销工具#启用否
                            "undoManager.isEnabled": false,
                            "isReadOnly": true
                        }, {
                            click: function () {
                                _this.chartDeliverInfoIsShow = false
                            }
                        }
                    );

                //用来生成图标处理
                function geoFunc(geoname) {
                    if (!geoname) return null;
                    var geo = icons[geoname];
                    if (geo === undefined) geo = icons["heart"];  // use this for an unknown icon name
                    if (typeof geo === "string") {
                        geo = icons[geoname] = go.Geometry.parse(geo, true);  // 填充每个几何图形
                    }
                    return geo;
                }

                //节点连接端口生成方法
                function makePort(name, align, spot, output, input) {
                    var horizontal = align.equals(go.Spot.Top) || align.equals(go.Spot.Bottom);
                    // the port is basically just a transparent rectangle that stretches along the side of the node,
                    // and becomes colored when the mouse passes over it
                    return $MAKE(go.Shape,
                        {
                            fill: "transparent",  // changed to a color in the mouseEnter event handler
                            strokeWidth: 0,  // no stroke
                            width: horizontal ? NaN : 8,  // if not stretching horizontally, just 8 wide
                            height: !horizontal ? NaN : 8,  // if not stretching vertically, just 8 tall
                            alignment: align,  // align the port on the main Shape
                            stretch: (horizontal ? go.GraphObject.Horizontal : go.GraphObject.Vertical),
                            portId: name,  // declare this object to be a "port"
                            fromSpot: spot,  // declare where links may connect at this port
                            fromLinkable: output,  // declare whether the user may draw links from here
                            toSpot: spot,  // declare where links may connect at this port
                            toLinkable: input,  // declare whether the user may draw links to here
                            cursor: "pointer",  // show a different cursor to indicate potential link point
                            mouseEnter: function (e, port) {  // the PORT argument will be this Shape
                                if (!e.diagram.isReadOnly) port.fill = "rgba(255,0,255,0.5)";
                            },
                            mouseLeave: function (e, port) {
                                port.fill = "transparent";
                            },

                        });
                }

                //图形节点选择器模板
                let nodeSelectionAdornmentTemplate =
                    $MAKE(go.Adornment, "Auto",
                        $MAKE(go.Shape, {fill: null, stroke: "deepskyblue", strokeWidth: 1.5, strokeDashArray: [4, 2]}),
                        $MAKE(go.Placeholder)
                    );
                //节点模板
                _this.myDiagram.nodeTemplate =
                    $MAKE(go.Node, "Auto",
                        //节点连接线端点定位点模板
                        //go#Binding（结合）定义JSON数据来源名称    locatio n(未知):这里定义 loc
                        // new go.Binding("figure", "figure"),
                        {
                            selectable: true,
                            selectionAdornmentTemplate: nodeSelectionAdornmentTemplate,
                            resizable: true,
                            resizeObjectName: "PANEL",
                            rotatable: false,
                            isShadowed:true,
                            shadowBlur:8,
                            shadowColor:'rgba(0,0,0,0.1)',
                            shadowOffset:new go.Point(0,5)
                            /*  fromLinkable: true,
                              toLinkable: true,*/
                        },
                        new go.Binding("location", "loc", go.Point.parse).makeTwoWay(go.Point.stringify),
                        //节点是否可选
                        new go.Binding("resizable", "type", function (type) {
                            if (type === 'end' || type === 'start') {
                                return false
                            } else {
                                return true
                            }
                        }),
                        new go.Binding("angle").makeTwoWay(),

                        $MAKE(go.Panel, "Auto",
                            //矩形面板
                            {
                                name: "PANEL",
                                fromLinkable: true,
                                toLinkable: true,
                            },
                            /** progress的状态，
                             *   未执行：unexecuted                             宽度：2 、 颜色：#3a3e4d
                             *   进行中：underway                              宽度：2 、 颜色：#3a3e4d
                             *   完成：completed                               宽度：2 、 颜色：#4a8aff
                             *   完成且相关：completedAndRelevant               宽度：3 、 颜色：#1a9d00
                             *   驳回：reject                                  宽度：4 、 颜色：#ff2a44
                             **/
                            //new go.Binding("figure", "figure"),
                            new go.Binding("desiredSize", "size", go.Size.parse).makeTwoWay(go.Size.stringify),
                            //矩形面板
                            $MAKE(go.Shape, "Rectangle",  // 形状  Rectangle（矩形）、RoundedRectangle（圆角矩形），Ellipse（椭圆形），Triangle（三角形），Diamond（菱形），Circle（圆形）等
                                {
                                    //portId: "", // 默认端口：如果链路数据上没有点，则使用最近的一端
                                    /*fromLinkable: true,
                                    toLinkable: true,*/
                                    cursor: "pointer",
                                    fill: "white",  // default color
                                    //strokeWidth: 1,
                                    //stroke: 'rgba(0,0,0,0.4)'
                                },
                                new go.Binding('strokeWidth'),  //边框宽
                                //new go.Binding('stroke'),       //边框颜色
                                new go.Binding("figure"),       //图形
                                new go.Binding("fill"),          //图形填充
                                new go.Binding("stroke",'borderColor',function(stroke){
                                    return stroke
                                }),
                            ),
                            $MAKE(go.Shape, {
                                    margin: 4,
                                    strokeWidth: 0,
                                    width: 20,
                                    alignment: go.Spot.TopRight,
                                    height: 20,
                                },
                                new go.Binding("geometry", "geo", geoFunc),
                                new go.Binding("fill", "fillColor", function (fill) {
                                    return fill
                                }) //'#000'
                            ),
                            //文本看板
                            $MAKE(go.TextBlock,
                                {
                                    font: "12px 微软雅黑, Microsoft Yahei, PingFang SC ,Droid Sans",
                                    //margin: 4,
                                    //alignment: go.Spot.BottomRight,
                                    //maxSize: go.Size(80, NaN),
                                    wrap: go.TextBlock.WrapFit,
                                    textAlign: "left",
                                    editable: false
                                },
                                new go.Binding("font", "reFont", function (reFont) {
                                    return reFont
                                }),
                                new go.Binding("text"),
                                new go.Binding("maxSize","type",(type)=>{
                                    if(type === 'subflow' || type === 'manual') {
                                        return new go.Size(60, NaN)
                                    }
                                }),
                                new go.Binding("stroke", "fontColor", function (color) {
                                    return color
                                }),
                                new go.Binding("alignment", "type", (type) => {
                                    if (type === 'end' || type === 'start') {
                                        return go.Spot.Center
                                    } else {
                                        return go.Spot.BottomLeft
                                    }
                                }),
                                new go.Binding("margin", "type", (type) => {
                                    if (type === 'end' || type === 'start') {
                                        return 0
                                    } else {
                                        return 5
                                    }
                                }),
                            ),
                        ),
                        makePort("T", go.Spot.Top, go.Spot.TopSide, true, true),
                        makePort("L", go.Spot.Left, go.Spot.LeftSide, true, true),
                        makePort("R", go.Spot.Right, go.Spot.RightSide, true, true),
                        makePort("B", go.Spot.Bottom, go.Spot.BottomSide, true, true),
                        {
                            //鼠标进入
                            mouseEnter: (e, node) => {
                                if (!e.event || !node.data.progress || !_this.handingProcesses) return;
                                let left = e.event.offsetX + 10 + 'px'
                                    , top = e.event.offsetY + 10 + 'px'
                                    , nodeId = node.data.id;
                                let elNodeInfo = _this.$refs.nodeInfoBox;
                                //currentNodeInfo
                                _this.currentNodeInfo = {};

                                _this.handingProcesses.nodes.forEach((nodeItem, index) => {
                                    if (nodeItem.id === nodeId) {
                                        _this.currentNodeInfo = nodeItem;

                                    }
                                });
                                if (node.data.progress) {
                                    _this.currentNodeInfo.progress = node.data.progress;
                                    _this.currentNodeInfo.name = node.data.text;
                                } else {
                                    return;
                                }
                                elNodeInfo.style.top = top;
                                elNodeInfo.style.left = left;

                                _this.chartNodeInfoIsShow = true;
                            },
                            mouseLeave: (e, node) => {
                                _this.chartNodeInfoIsShow = false;
                            },
                            click: (e, node) => {
                                //e.event.stopPropagation();// 其余浏览器 阻止事件冒泡
                                e.event.stopPropagation();
                                let nodeType = node.data.type,
                                    nodeProgress = node.data.progress,
                                    deliversInfo = {};
                                //当前节点Id改变
                                _this.chartClickNodeId = node.data.id;
                                //重置分页当前页
                                _this.deliverInfoPagingCurrent = 1;
                                //当前节点名称改变
                                _this.chartClickNodeName = node.data.text;
                                if (nodeType !== 'manual' && nodeType !== 'subFlow') {
                                    _this.chartDeliverInfoIsShow = false;
                                    return
                                }
                                if (nodeProgress !== 'completedAndRelevant' && nodeProgress !== 'completed') {
                                    _this.chartDeliverInfoIsShow = false;
                                    return
                                }
                                if (!_this.handingProcesses.nodes) {
                                    _this.chartDeliverInfoIsShow = false;
                                    return
                                }
                                this.handingProcesses.nodes.forEach((nodeItem, index) => {
                                    if (nodeItem.id === _this.chartClickNodeId) {
                                        _this.deliversInfo = nodeItem;
                                    }
                                });
                                if (node.data.progress) {
                                    _this.deliversInfo.progress = node.data.progress;
                                } else {
                                    return
                                }
                                _this.getStepDelivers((data) => {

                                });

                                _this.chartDeliverInfoIsShow = true;
                            }
                        }
                    );
                _this.myDiagram.linkTemplate = $MAKE(go.Link, {
                        routing: go.Link.AvoidsNodes,
                        curve: go.Link.JumpOver,
                        corner: 6,
                        toShortLength: 4,
                        relinkableFrom: false,
                        relinkableTo: false,
                        reshapable: false,
                        resegmentable: false,
                        // mouse-overs subtly highlight links:
                        selectionAdorned: false
                    },

                    new go.Binding("points").makeTwoWay(),
                    /*  new go.Binding("fromEndSegmentLength",'fromLength', function (fromLength) {
                          return fromLength ? 20 : fromLength;
                      }),
                      new go.Binding("toEndSegmentLength", 'toLength',function (toLength) {
                          return toLength ? 20 : toLength;
                      }),*/
                    $MAKE(go.Shape,  // the highlight shape, normally transparent
                        {isPanelMain: true, strokeWidth: 8, stroke: "transparent", name: "HIGHLIGHT"}),

                    $MAKE(go.Shape,  // the link path shape
                        {isPanelMain: true},
                        new go.Binding("strokeWidth", "progress", function (progress) {
                            /** progress的状态，
                             *   进行中：underway                              宽度：2 、 颜色：#3a3e4d
                             *   完成：completed                               宽度：2 、 颜色：#4a8aff
                             *   完成且相关：completedAndRelevant               宽度：3 、 颜色：#1a9d00
                             *   驳回：reject                                  宽度：4 、 颜色：#ff2a44
                             **/
                            return getAttrByState(1, progress)
                        }),
                        new go.Binding("stroke", "progress", function (progress) {
                            return getAttrByState(0, progress)
                        }),
                    ),

                    $MAKE(go.Shape, {
                            graduatedStart: 0,
                            fromArrow: 'x',
                            scale: 2.4,
                            stroke: "#FFF",
                            visible: false,
                            strokeWidth: 1.8,
                            segmentIndex: 0,
                            alignmentFocus: go.Spot.Center,
                            background: 'red'
                        },
                        new go.Binding("visible", "progress", function (progress) {
                            return progress === 'reject'
                        }),
                    ),
                    $MAKE(go.Shape,  // the arrowhead
                        {toArrow: "standard"},
                        new go.Binding("fill", "progress", function (progress) {
                            return getAttrByState(0, progress)
                        }),
                        new go.Binding("stroke", "progress", function (progress) {
                            return getAttrByState(0, progress)
                        }),
                        new go.Binding("strokeWidth", "progress", function (progress) {
                            if (progress === 'underway') {
                                //进行中
                                return 0
                            } else if (progress === 'completed') {
                                //完成
                                return 0
                            } else if (progress === 'reject') {
                                //驳回
                                return 2
                            } else if (progress === 'completedAndRelevant') {
                                //驳回
                                return 1
                            }
                        }),
                    ),
                    $MAKE(go.Panel, "Auto",  // the link label, normally not visible
                        {visible: false, name: "LABEL", segmentIndex: 2, segmentFraction: 0.5},
                        new go.Binding("visible", "visible").makeTwoWay(),
                        /*$MAKE(go.Shape, "RoundedRectangle",  // the label shape
                            {fill: "#F8F8F8", strokeWidth: 0}),*/
                        /*$MAKE(go.TextBlock, "Yes",  // the label
                            {
                                textAlign: "center",
                                font: "10pt helvetica, arial, sans-serif",
                                stroke: "#333333",
                                editable: true
                            },
                            new go.Binding("text").makeTwoWay())*/
                    )
                );
                //禁用键盘监听事件
                _this.myDiagram.commandHandler.doKeyDown = function () {
                    var e = _this.myDiagram.lastInput;
                    var control = e.control || e.meta;
                    var key = e.key;
                    if (control && (key === 'Z' || key === 'Y')) return;
                    if (key === 'Del' || key === 'Backspace') return;

                    go.CommandHandler.prototype.doKeyDown.call(this);
                };

                function showLinkLabel(e) {
                    var label = e.subject.findObject("LABEL");
                    if (label !== null) label.visible = (e.subject.fromNode.data.category === "Conditional");
                }


                // initTokens();
            },
            //新任务流程图加载
            creatorModeChartLoad() {
                //流程图初始化
                this.chartInit();
                //流程图加载请求到的数据
                this.myDiagram.model = go.Model.fromJson(this.nodeInfo.flow.flowChart);
                this.chartOnload = false;
            },
            //根据数据加载图表
            chartLoad() {
                //流程图初始化
                this.chartInit();
                //按照流程信息设置流程图数据里的每个步骤和路径
                this.setChartDataByProgress();
                //流程图加载请求到的数据
                this.myDiagram.model = go.Model.fromJson(this.nodeInfo.flow.flowChart);
                //如果有驳回步骤存在，图表加载驳回的路线
                if (this.rejectObj.length > 0) {
                    for (var i = 0; i < this.rejectObj.length; i++) {
                        this.myDiagram.model.addLinkData(this.rejectObj[i]);
                    }
                }
                //按照进度设置流程图样式
                this.setChartModelByProgress();
                this.loop();
                this.chartOnload = false;
            },
            //根据流程数据 重置图表数据
            setChartDataByProgress() {
                var chart = JSON.parse(this.nodeInfo.flow.flowChart);
                let rejectObj = null;
                // 判断当前图表是否有linkFromPortIdProperty和linkToPortIdProperty的属性
                if (!chart.linkFromPortIdProperty || chart.linkToPortIdProperty) {
                    chart["linkFromPortIdProperty"] = "fromPort";
                    chart["linkToPortIdProperty"] = "toPort";
                    this.nodeInfo.flow.flowChart = JSON.stringify(chart);
                }
                //初始化图表实例
                /** 判断节点是否是完成状态
                 *  通过判断 给chartModel赋值progress（link和node相同）
                 *  progress的状态， 进行中：underway 、完成：completed、驳回：reject、完成且与当前任务相关：completedAndRelevant
                 * */
                this.handingProcesses.nodes.forEach((item, index) => {
                    //遍历步骤节点的已完成输出连接
                    item.flowOutLinks.forEach((flowLink, flowLinkIndex) => {
                        //判断是否是任务相关连接 不是则是完成状态  是则是完成且相关
                        if (flowLink.relevant) {
                            //如果是任务相关路径
                            chart.linkDataArray.forEach((chartLink, chartLinkIndex) => {
                                if (chartLink.id === flowLink.id) {
                                    chartLink.progress = 'completedAndRelevant';
                                }
                            })
                        } else {
                            //不是任务相关路径
                            chart.linkDataArray.forEach(function (chartLink, chartLinkIndex) {
                                if (chartLink.id === flowLink.id) {
                                    chartLink.progress = 'completed';
                                }
                            })
                        }
                    });

                    if (item.completed && item.relevant) {
                        //如果是完成状态
                        chart.nodeDataArray.forEach((itemA, indexA) => {
                            //找到对应的节点
                            if (itemA.id === item.id) {
                                //设置属性设置为完成
                                itemA.progress = 'completedAndRelevant';
                            }
                        });
                    } else if (item.completed) {
                        chart.nodeDataArray.forEach((itemA, indexA) => {
                            //找到对应的节点
                            if (itemA.id === item.id) {
                                //设置属性设置为完成
                                itemA.progress = 'completed';
                            }
                        });
                    } else if (item.id === this.nodeInfo.id) {
                        //否则设置属性为未完成
                        chart.nodeDataArray.forEach((itemA, indexA) => {
                            if (itemA.id === item.id) {
                                this.underwayStepIndex = indexA;
                                itemA.progress = 'underway';
                            }
                        })
                    }
                    //判断是否是驳回节点
                    if (item.rejectToNodeIds.length > 0) {
                        //如果是驳回节点，添加新的连接
                        item.rejectToNodeIds.forEach((reject, rejectIndex) => {
                            let toId = reject,
                                fromId = item.id,
                                toKey = 0,
                                fromKey = 0;
                            //遍历找到 两个节点的KEY
                            chart.nodeDataArray.forEach((node, nodeIndex) => {
                                //判断当前节点的ID
                                if (node.id === toId) {
                                    //设置节点进度标识
                                    // node.progress = 'reject';
                                    //获取节点KEY
                                    toKey = node.key;

                                } else if (node.id === fromId) {
                                    node.progress = 'reject';
                                    fromKey = node.key;

                                }
                            });
                            this.rejectObj.push({from: fromKey, to: toKey, progress: 'reject'})
                        });
                        //创建驳回连接线  程度类型
                    }
                });
                //判断节点里没有progress属性的，给其赋值
                chart.nodeDataArray.forEach((node, nodeIndex) => {
                    if (!node.progress) {
                        node['progress'] = 'unexecuted'
                    }
                });
                chart.linkDataArray.forEach((link, linkIndex) => {
                    if (!link.progress) {
                        link['progress'] = 'unexecuted'
                    }
                });
                this.nodeInfo.flow.flowChart = JSON.stringify(chart);
            },
            //根据流程进度设置图表
            setChartModelByProgress() {
                let $MAKE = go.GraphObject.make;  // for conciseness in defining templates
                this.myDiagram.model.commit(function (m) {
                    let nodeDataList = m.nodeDataArray
                        , linkDataList = m.linkDataArray;
                    linkDataList.forEach((link, index) => {
                        var linkData = link;
                        //font: "14px Helvetica, Arial, sans-serif",
                        if (link.progress === 'completed') {

                        } else if (link.progress === 'completedAndRelevant') {

                        } else if (link.progress === "reject") {
                            m.set(linkData, "geo", 'close');
                            m.set(linkData, "fill", '#000');
                        }
                    });
                    nodeDataList.forEach((node, index) => {
                        //定义渐变：蓝色
                        var blueBrush = $MAKE(go.Brush, "Linear", {0: "#00B4DB", 1: "#0083B0"});
                        //定义渐变：绿色
                        var greenBrush = $MAKE(go.Brush, "Linear", {0: "#93F9B9", 1: "#1D976C"});
                        //定义渐变：红色
                        var redBrush = $MAKE(go.Brush, "Linear", {0: "#F9D423", 1: "#FF4E50"});
                        /** progress的状态，
                         *   未执行：unexecuted                             宽度：2 、 颜色：#3a3e4d
                         *   进行中：underway                              宽度：2 、 颜色：#3a3e4d
                         *   完成：completed                               宽度：2 、 颜色：#4a8aff
                         *   完成且相关：completedAndRelevant               宽度：3 、 颜色：#1a9d00
                         *   驳回：reject                                  宽度：4 、 颜色：#ff2a44
                         **/
                        var nodeData = node;
                        //font: "14px Helvetica, Arial, sans-serif",
                        if (node.progress === 'completed') {
                            m.set(nodeData, "strokeWidth", 1);
                            m.set(nodeData, "borderColor", "#55adff");
                            m.set(nodeData, "fill", "#55adff");
                            m.set(nodeData, "fontColor", '#FFF');
                            m.set(nodeData, "fillColor", 'rgba(255,255,255,0.8)');
                        } else if (node.progress === 'completedAndRelevant') {
                            m.set(nodeData, "strokeWidth", 1);
                            m.set(nodeData, "borderColor", "#24b069");
                            m.set(nodeData, "fill", "#5cdb9b");
                            m.set(nodeData, "fontColor", '#FFF');
                            m.set(nodeData, "fillColor", 'rgba(255,255,255,0.8)');
                        } else if (node.progress === 'reject') {
                            m.set(nodeData, "strokeWidth", 1);
                            m.set(nodeData, "borderColor", "#3496f1");
                            m.set(nodeData, "fill", '#55adff');
                            m.set(nodeData, "fontColor", '#FFF');
                            m.set(nodeData, "fillColor", 'rgba(255,255,255,0.9)');
                        }
                    })

                });

            },
            flash() {
                let $MAKE = go.GraphObject.make;  // for conciseness in defining templates
                let blueBrush = $MAKE(go.Brush, "Linear", {0: "#00B4DB", 1: "#0083B0"});
                let _this = this;
                //定义渐变：绿色
                let greenBrush = $MAKE(go.Brush, "Linear", {0: "#93F9B9", 1: "#1D976C"});
                // all model changes should happen in a transaction
                _this.myDiagram.model.commit(function (m) {
                    let data = m.nodeDataArray[_this.underwayStepIndex];  // get the first node data
                    if (!data) {
                        return
                    }
                    if (data.borderColor === "#24b069") {
                        m.set(data, "strokeWidth", 1);
                        m.set(data, "borderColor", "#a8c2ff");
                        m.set(data, "fill", "#edf1ff");
                        m.set(data, "fontColor", '#5c5c5c');
                        m.set(data, "fillColor", '#4a8aff');
                    } else {
                        m.set(data, "strokeWidth", 1);
                        m.set(data, "borderColor", "#24b069");
                        m.set(data, "fill", "#5cdb9b");
                        m.set(data, "fontColor", '#FFF');
                        m.set(data, "fillColor", 'rgba(255,255,255,0.8)');
                    }
                }, "flash");
            },
            //图表动画定时器 循环执行
            loop() {
                let _this = this;
                setTimeout(function () {
                    _this.flash();
                    _this.loop();
                }, 700);
            },

        },
        components: {
            selectUserForAll
        },
    }
</script>
<style lang="scss">
    //主题颜色
    @import "@/platform/assets/scss/mixi.scss";
    //侧边栏选项卡
    .process-shell.sidebar-tabs {

        > header {
            .processShell__header-title {
                line-height: 50px;
                height: 50px;

                > h4 {
                    color: $light--color--text-2;
                    font-weight: bold;
                    padding-left: 10px;
                    line-height: 50px;
                    margin: 0;
                }
            }

        }

        //内容
        > main {
            bottom: 0;
            background-color: transparent;

            .process-component-not-find {
                min-height: 300px;

                > h4 {
                    text-align: center;
                    padding: 15px;
                    font-size: 18px;
                    font-weight: normal;
                }
            }

            .tabs-content {
                position: absolute;
                top: 10px;
                bottom: 10px;
                left: 10px;
                z-index: 100;
                width: calc(100% - 60px);
                border-radius: 2px 0 2px 2px !important;
                //box-shadow: none;
                border: none;
                > .el-card__body {
                    height: 100%;
                    width: 100%;
                    padding: 0 !important;
                }

                .footer {
                    width: 100%;
                    z-index: 100;
                    border-top: 1px solid rgba(0, 0, 0, 0.1);
                    box-shadow: 4px 4px 4px 0 rgba(0, 0, 0, 0.1);
                    position: absolute;
                    left: 0;
                    bottom: 0;
                    height: 50px;
                    background-color: #FFF;

                    .el-col {
                        padding: 0 10px !important;
                    }
                }
            }

            .tabs-title {
                position: absolute;
                z-index: 100;
                width: 40px;
                top: 10px;
                right: 10px;
                line-height: 14px;

                > li {
                    cursor: pointer;
                    border-radius: 0 4px 4px 0;
                    margin-bottom: 6px;
                    padding: 15px 12px;
                    background-color: mix(#000, #FFF, 4%);
                    box-shadow: 0 1px 6px 0 rgba(0, 0, 0, .1);
                }

                > li.active {
                    color: $light--color--primary;
                    font-weight: bold;
                    background-color: #FFF;
                    box-shadow: 0 1px 2px 0 rgba(0, 0, 0, .2);
                }

                > li:hover {
                    transition: color 0.4s;
                    background-color: mix(#000, #FFF, 10%);
                }
            }
        }
    }

    //转交人员样式盒子
    .process-shell__users-name-box {
        padding: 0 10px 10px 10px;

        > span {
            display: inline-block;
            margin-left: 10px;
        }
    }

    .processShell-main-box {
        position: relative;
        width: 100%;
        height: 100%;

        .header {
            position: relative;
            line-height: 40px;
            padding: 0 10px;
            height: 40px;
            background-color: #F2F6FC;
            color: #303133;
            font-weight: bold;
            border-bottom: 1px solid rgba(0, 0, 0, 0.05);
        }

        .body {
            position: absolute;
            width: 100%;
            top: 40px;
            bottom: 0;
        }

    }

    .hand-over-step-header {
        display: block;
        padding: 0 10px;
        width: 100%;
        height: 34px;
        line-height: 34px;
        background-color: #f7f8fc;
        color: #545866;
        border-bottom: 1px solid #ebeef5;
    }

    .hand-over-form-item {
        border: 1px solid #ebeef5;
        position: relative;
        //background-color: #2d8cf0;
        .el-form-item__label {
            background-color: #f7f8fc;
            display: flex;
            align-items: center;
            padding: 0;
            justify-content: center;
            border-right: 1px solid #ebeef5;
            position: absolute;
            top: 0;
            bottom: 0;
        }

        .el-form-item__content {
            padding: 10px;
        }
    }

    .right-card-content {
        .el-card {
            box-shadow: 0 2px 4px rgba(0, 0, 0, .16), 0 0 6px rgba(0, 0, 0, .08);
        }
    }

    .right-card-content.process-chart {
        .el-dropdown__icon {
            margin: -1px 3px;
        }
    }

    .handle-process {
        height: 100%;
        position: relative;

        .el-tabs {
            .el-tabs__header {

                .el-tabs__nav-wrap {
                    padding-left: 20px;
                }
            }

            .el-tabs__content {
                position: absolute;
                width: 100%;
                top: 41px;
                bottom: 0;

                .el-tab-pane {
                    position: relative;
                }

                .el-tab-pane.process-list {
                    .process-list__table-box {
                        background-color: #1b202b;
                    }


                    .footer {
                        height: 40px;

                        .el-pagination {
                            text-align: left;
                            margin-top: 3px;
                        }
                    }
                }
            }
        }

    }

    #handleProcessChart {
        width: 100%;
        height: 100%;
    }

    .node-info-box {
        width: 220px;
        min-height: 100px;
        background-color: #2d8cf0;
        position: absolute;
        top: 0;
        left: 0;
        background-color: rgba(0, 0, 0, 0.8);
        border: 1px solid rgba(0, 0, 0, 0.9);
        z-index: 1001;
        border-radius: 6px;
        padding: 10px;
    }
    .process-shell-option-box{
        .el-form-item{
            margin-bottom: 0 !important;
            .el-form-item__label{
                font-size: 12px;
            }
        }
        .el-divider--horizontal{
            margin: 10px 0 !important;
        }
    }
    #nodeInfoBoxContent > li {
        line-height: 18px;
        color: #FFF;
        overflow: hidden;
        margin-bottom: 10px;
        font-size: 12px;
    }

    #nodeInfoBoxContent > li:last-child {
        margin-bottom: 0;
    }

    #nodeInfoBoxContent > li .label {
        float: left;
        width: 48px;
        text-align: right;
        color: #c0c3cc;
    }

    #nodeInfoBoxContent > li .text {
        float: left;
        padding-left: 10px;
        width: 142px;

    }

    #nodeInfoBoxContent > li .state-01 {
        font-weight: bold;
        color: #0fc590;
    }

    #nodeInfoBoxContent > li .state-02 {
        font-weight: bold;
        color: #4a8aff;
    }

    #nodeInfoBoxContent > li .state-03 {
        font-weight: bold;
        color: #ff2a44;
    }

    .deliver-info-box {
        width: 400px;
        height: 100%;
        background-color: rgba(0, 0, 0, 0.7);
        position: absolute;
        right: 0;
        top: 0;
        z-index: 1002;
        overflow: hidden;

        ::-webkit-scrollbar {
            width: 8px;
            height: 8px;
            background-color: rgba(255, 255, 255, 0.2);
        }

        ::-webkit-scrollbar-thumb {
            // border-radius:5px;
            border-radius: 5px;
            -webkit-box-shadow: inset 0 0 6px rgba(0, 0, 0, .3);
            background-color: rgba(0, 0, 0, .6)
        }
    }

    .deliver-step-item {
        display: inline-block;
        padding: 5px 10px;
        font-size: 14px;
        line-height: 20px;
        border-radius: 3px;
        border: 1px solid #dcdfe6;
        margin: 0px 15px 5px 0px;
    }

    .deliver-info-box-pagination {
        height: 50px;
        position: absolute;
        bottom: 0;
        padding: 0 10px;
        width: 100%;
        background-color: rgba(0, 0, 0, 0.2);

        .el-pagination {
            line-height: 50px;
            margin: 12px;
            text-align: left;

            button, .el-pager .number, button i {
                color: #a4a8b3;
                background-color: unset !important;
            }

            .el-pager li.active {
                color: #FFF;
            }
        }
    }

    .deliver-info-box-content {
        position: absolute;
        width: 400px;
        top: 0;
        bottom: 50px;
        overflow-y: auto;
        overflow-x: hidden;
        padding: 0 0 10px 0;
    }

    .deliver-info-box-content > li.header {
        font-size: 16px;
        line-height: 24px;
        color: #FFF;
        background-color: rgba(0, 0, 0, 0.2);
    }

    .deliver-info-box-content > li {
        width: 400px;
        padding: 15px 10px;
        border-bottom: 1px solid rgba(0, 0, 0, 0.4);
    }

    .deliver-info-box-content > li .title {
        color: #FFF;
        font-size: 14px;
        line-height: 21px;
    }

    .deliver-info-box-content > li .title .datetime {
        padding-left: 12px;
        font-size: 12px;
        color: #a4a8b3;
        font-weight: normal;
    }

    .deliver-info-box-content > li .text {
        color: #a3a3a3;
        font-size: 12px;
        line-height: 18px;
    }

    .deliver-message-box {
        padding: 20px;

        .el-timeline-item {
            padding: 0 15px 20px 15px;

            &__wrapper {
                padding-left: 10px;
                padding-top: 5px;
            }

            &__node--large {
                width: 20px;
                height: 20px;
            }

            &__icon {
                font-size: 16px;
            }

            &__node {
                top: 10px;
                width: 20px;
                height: 20px;
                left: -5px;
            }
        }

        .el-timeline-item:hover &__content {
            background-color: #e3e6ed;

        }

        &__content {
            padding: 10px 0 10px 10px;
            width: 100%;
            overflow: hidden;

            .flow-name {
                color: #000;
                font-size: 16px;
                font-weight: bold;
            }

            .time {
                font-size: 12px;
                margin-left: 10px;
            }

            .user-info {
                font-size: 14px;
                margin-left: 10px;
                font-weight: bold;
            }

            .ok, .ing {
                font-size: 16px;
                font-weight: bold;
                margin-left: 10px;
            }

            .ok {
                color: #1a9d00;
            }

            .ing {
                color: #2d8cf0;
            }
        }

    }

    .deliver-message-box .el-timeline-item__timestamp {
        display: none;
    }

    .deliver-message-box .content-box {
        padding: 15px 0 10px 0;
    }

    .deliver-message-box .content-box > li {
        list-style: none;
        float: left;
        overflow: hidden;
        margin-right: 15px;
        width: 240px;
        height: 120px;
        border: 1px solid #ccc;
        border-radius: 4px;
        background-color: #FFF;
        margin-bottom: 6px;

    }

    .deliver-message-box .content-box > li .person-name {
        padding: 6px 10px;
        color: #272a33;
        font-size: 14px;
        background-color: #edf0f7;
        border-bottom: 1px solid #e3e6ed;
    }

    .deliver-message-box .content-box > li .person-name > span {
        padding: 10px;
        color: #8995b2;
        font-size: 12px;
    }

    .deliver-message-box .content-box > li .person-opinion {
        padding: 6px 10px 6px 10px;
        color: #4e5566;
        font-size: 12px;
        height: 90px;
        line-height: 16px;
        overflow-y: auto;
    }


    .process-shell {
        width: 100%;
        height: 100%;
        position: absolute;
        display: block;
        min-height: 100%;

        &__backBtn {
            position: absolute;
            top: 8px;

        }

        //步骤条
        &__steps {
            .el-steps--simple {
                height: 49px;
                background-color: transparent;
                //line-height: 49px;
            }
        }

        //导航
        &__nav.el-menu {
            margin-left: 42px;
            //padding:0 10px;
            display: inline-block;
            border-bottom: 0 !important;
            background-color: transparent;

            .el-menu-item {
                height: 50px;
                line-height: 50px;
            }
        }

        //按钮
        &__btnBox {
            line-height: 50px;
            //padding:0 10px;
            text-align: right;

            .el-button + .el-button {
                margin-left: 10px;
            }

            /* .el-button--primary{
               color:$light--color--primary;
             }
             .el-button--success{
               color:$light--color--success;
             }
             .el-button--warning{
               color:$light--color--warning;
             }
             .el-button--danger{
               color:$light--color--danger;
             }*/
            .el-select {
                float: none;
            }
        }

        //页面头部
        > header {
            position: relative;
            height: 50px;
            line-height: 50px;
            overflow: hidden;
            background-color: #FFF;
            //border-bottom: 1px solid rgba(0, 0, 0, 0.1);
            box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
            z-index: 101;

            .el-col {
                padding: 0 0 0 10px !important;
            }
        }

        //页面内容主体
        > main {
            position: absolute;
            width: 100%;
            top: 50px;
            background-color: #FFF;
            bottom: 50px;
            overflow: hidden;
            //padding: 10px;
            //overflow-y: auto;
        }

        //页脚
        > footer {
            width: 100%;
            z-index: 101;
            border-top: 1px solid rgba(0, 0, 0, 0.1);
            box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
            position: absolute;
            left: 0;
            bottom: 0;
            height: 50px;
            background-color: #FFF;

            .el-col {
                padding: 0 10px !important;
            }
        }
    }

    .reject-step {
        color: $light--color--text-1;
    }

    .custom-input-textarea.el-textarea {
        width: 100%;
        margin: 0;

        textarea {
            border: none;
            border-radius: unset;
        }
    }

    /*自定义表单样式------------------------------------------END----------*/

    //暗色主题
    .custom-dark {
        .process-shell {
            //页面头部
            > header {
                background-color: mix(#000, $dark--bg--color, 20%);
                border-bottom-color: mix(#000, $dark--bg--color, 30%);
            }

            //页面内容主体
            > main {
                background-color: $dark--bg--color;
            }

            //页脚
            > footer {
                border-top-color: mix(#000, $dark--bg--color, 30%);
                background-color: mix(#000, $dark--bg--color, 20%);
            }
        }

        .process-shell {
            //页面头部
            > header {
                color: $light--color--text-7;
                background-color: mix($dark--bg--color, #000, 70%);
                border-bottom: 1px solid rgba(0, 0, 0, 0.3);
                box-shadow: none;
            }

            //页面内容主体
            > main {
                background-color: mix($dark--bg--color, #000, 90%);
                background-color: transparent;
                .tabs-content {
                    .footer {
                        box-shadow: none;
                        background-color: mix($dark--bg--color, #000, 90%);
                    }
                }
                .tabs-title {
                    > li {
                        background-color: mix($dark--bg--color, #000, 80%);
                        color: $light--color--text-5;
                        box-shadow: 0 1px 6px 0 rgba(0, 0, 0, .1);
                    }

                    > li.active {
                        color: $dark--color--primary;
                        background-color: mix($dark--bg--color, #000, 70%);
                        box-shadow: none;
                    }

                    > li:hover {
                        transition: color 0.4s;
                        background-color: mix($dark--bg--color, #000, 70%);
                    }
                }
            }

            //页脚
            > footer {
                border-top: 1px solid rgba(0, 0, 0, 0.2);
                box-shadow: none;
                background-color: mix($dark--bg--color, #000, 90%);

            }
        }
        //侧边栏选项卡
        .process-shell.sidebar-tabs {
            //内容
            > main {

            }
        }
    }
</style>
