import Mock from 'mockjs'
import bpm from './bpm'
import $http from '../utils/httpRequest'
//import "./magicaldrag"

Mock.mock(RegExp($http.adornWorkFlowUrl('bpm/listHandingProcessesByBusinessKey')+".*"), 'get', bpm.handingProcessesMockData);
Mock.mock(RegExp($http.adornWorkFlowUrl('bpm/getNodeInfoByBusinessKey')+'.*'), 'get', bpm.getNodeInfoByFormId);
Mock.mock(RegExp($http.adornWorkFlowUrl('bpm/getNodeInfoByTaskId')+'.*'), 'get', bpm.getNodeInfoByFormId);
Mock.mock(RegExp($http.adornWorkFlowUrl('bpm/listNextStepsByTaskId')+".*"), 'get', bpm.getNextStepsByTaskId);
Mock.mock(RegExp($http.adornWorkFlowUrl('bpm/listNextStepsByNodeId')+".*"), 'get', bpm.getNextStepsByFormId);
Mock.mock(RegExp($http.adornWorkFlowUrl('bpm/revokeClaimTask')+".*"), 'get',{
    "code":40000,
    "msg":'取消接收成功'
});
Mock.mock(RegExp($http.adornWorkFlowUrl('bpm/claimTask')+".*"), 'get',{
    "code":40000,
    "msg":'接收成功'
});
Mock.mock(RegExp($http.adornWorkFlowUrl('bpm/deliverWork')+".*"), 'post',{
    "code":40000,
    "msg":'转交成功'
});
Mock.mock(RegExp($http.adornWorkFlowUrl('bpm/getFlowDeliversByFormIdOrTaskId')+".*"), 'get', bpm.getFlowDeliversByFormIdOrTaskId);
Mock.mock(RegExp($http.adornWorkFlowUrl('bpm/listHandingProcessesByBusinessKey')+".*"), 'get', bpm.handingProcessesMockData);