import $http from '../utils/httpRequest'
import config from '@/platform.config'
import {stringify} from 'qs';
/**  工作流 GET
 * 获取我的工作待办列表
 * */
export const reqListTaskMine = function (params) {
    return $http({
        url: $http.adornWorkFlowUrl('/bpm/listTaskMine'),
        method: 'get',
        params: params
    })
};

/**  工作流 GET
 * 按formId和flowCode请求当前任务信息nodeInfo信息
 * */
export const reqNodeInfoByFlowCode = function (params) {
    //回调函数调用 并传入参数
    return $http({
        url: $http.adornWorkFlowUrl('bpm/getNodeInfo'),
        method: 'get',
        params: params
    })
};

/**  工作流 GET
 * 按任务ID 请求 nodeInfo
 * @param taskId String taskId
 * */
export const reqNodeInfoByTaskId = function (taskId) {
    return $http({
        url: $http.adornWorkFlowUrl('bpm/getNodeInfoByTaskId/' + taskId),
        method: 'get',
    })
};

/**  工作流 GET
 * 按formId 请求 nodeInfo
 * @param params Object
 * */
export const reqNodeInfoByFormId = function (params) {
    return $http({
        url: $http.adornWorkFlowUrl('bpm/getNodeInfoByBusinessKey'),
        method: 'get',
        params: params
    })
};


/**  工作流 POST
 * 交付工作
 * @param data Object
 * */
export const reqDeliverWork = function (data) {
    return $http({
        url: $http.adornWorkFlowUrl('bpm/deliverWork'),
        method: 'post',
        data: data,
    })
};


/**  工作流 GET
 * 取消接受
 * @param taskId String taskId
 * */
export const reqRevokeClaimTask = function (taskId) {
    return $http({
        url: $http.adornWorkFlowUrl('bpm/revokeClaimTask/' + taskId),
        method: 'get',
    }
    )
};

/**  工作流 GET
 * 接受工作
 * @param taskId String taskId
 * */
export const reqClaimTask = function (taskId) {
    return $http({
        url: $http.adornWorkFlowUrl('bpm/claimTask/' + taskId),
        method: 'get',
    })
};

/**  工作流 GET
 * 按taskId 获取转交步骤
 * @param taskId String taskId
 * */
export const reqNextStepsByTaskId = function (taskId) {

    return $http({
        url: $http.adornWorkFlowUrl('bpm/listNextStepsByTaskId/' + taskId),
        method: 'get',
    })
};

/**  工作流 GET
 * 按formId flowCode nodeId  获取转交步骤
 * @param params Object {formId,flowCode,nodeId}
 * */
export const reqNextStepsByNodeId = function (params) {
    return $http({
        url: $http.adornWorkFlowUrl('bpm/listNextStepsByNodeId'),
        method: 'get',
        params: {
            code: params.flowCode,
            businessKey: params.formId,
            nodeId: params.nodeId
        }
    })
};

/**  工作流 GET
 * 按formId flowCode nodeId  获取任务处理信息列表
 * @param params Object {formId,flowCode}
 * */
export const reqAllProcessTasksByBusinessKey = function (params) {
    return $http({
        url: $http.adornWorkFlowUrl('bpm/getProcessTasksByBusinessKey'),
        method: 'get',
        params: {
            code: params.flowCode,
            businessKey: params.formId,
            size: 10
        }
    })
};

/**  工作流 GET
 * 按 taskId 获取任务处理信息列表
 * @param params {Object} {taskId,size,current}
 * */
export const reqAllHandingProcessByTaskId = function (params) {
    return $http({
        url: $http.adornWorkFlowUrl('bpm/listAllProcessTasksByTaskId'),
        method: 'get',
        params: params
    })
};


/**  工作流 GET
 * 按formId flowCode nodeId  获取指定步骤的处理过程
 * @param params Object {formId,flowCode}
 * */
export const reqListProcessTasksByBusinessKey = function (params) {
    return $http({
        url: $http.adornWorkFlowUrl('bpm/listProcessTasksByBusinessKey'),
        method: 'get',
        params: params
    })
};

/**  工作流 GET
 * 按formId flowCode nodeId  获取获取指定步骤的处理过程
 * @param taskId String
 * */
export const reqListProcessTasksByTaskId = function (params) {
    return $http({
        url: $http.adornWorkFlowUrl('bpm/listProcessTasksByTaskId'),
        method: 'get',
        params: params
    })
};


/**  工作流 GET
 * 按 taskId 请求任务进程
 * @param taskId String
 * */
export const reqTaskProcessByTaskId = function (taskId) {
    return $http({
        url: $http.adornWorkFlowUrl('bpm/getHandingProcessByTaskId/' + taskId),
        method: 'get',
    })
};
/**  工作流 GET
 * 按formId flowCode 请求任务进程
 * @param params Object {formId,flowCode} 或 {taskId}
 * */
export const reqTaskProcessByBusinessKey = function (params) {
    return $http({
        url: $http.adornWorkFlowUrl('bpm/getHandingProcessByBusinessKey'),
        method: 'get',
        params: {
            flowCode: params.flowCode,
            businessKey: params.formId,
        }
    })
};


/**  工作流 GET
 * 按 taskId 请求驳回步骤列表
 * @param taskId String
 * */
export const reqListTasksRejectTo = function (taskId) {
    return $http({
        url: $http.adornWorkFlowUrl('bpm/listTasksRejectTo/' + taskId),
        method: 'get',
    })
};

/**  工作流 POST
 * 按 taskId 请求驳回步骤列表
 * @param data Object
 * */
export const reqRejectWork = function (data) {
    return $http({
        url: $http.adornWorkFlowUrl('bpm/rejectWork'),
        method: 'post',
        data: data,
    })
};


/**  工作流 POST
 * 按 taskId workResults 请求驳回步骤列表
 * @param {String} data.taskId
 * @param {Array} data.workResults
 * */
export const getListNextStepsByTaskId = function (data) {
    return $http({
        url: $http.adornWorkFlowUrl('bpm/getInfoForDeliver'),
        method: 'post',
        data: data
    })
};
/**  工作流 POST
 * 按 nodeId workResults 请求转交步骤列表
 * @param {String} data.nodeId
 * @param {String} data.formId
 * @param {String} data.flowCode
 * @param {Array} data.workResults
 * */
export const getListNextStepsByNodeId = function (data) {
    return $http({
        url: $http.adornWorkFlowUrl('bpm/listNextStepsByNodeIdWithWorkResults'),
        method: 'post',
        data: {
            code: data.flowCode,
            businessKey: data.formId,
            nodeId: data.nodeId,
            workResults: data.workResults
        }
    })
};

/**  工作流 GET
 * 按 formId flowCode 请求评论意见列表
 * @param {String} params.flowCode
 * @param {String} params.formId
 * @param {String} params.current
 * */
export const getCommentListByFormId = function (params) {
    return $http({
        url: $http.adornWorkFlowUrl('wfiComment/listByBusinessKey'),
        method: 'get',
        params: {
            flowCode: params.flowCode,
            businessKey: params.formId,
            current: params.current,
            size: 10,
        }
    })
};
/**  工作流 GET
 * 按 formId flowCode 请求评论意见列表
 * @param {String} params.taskId
 * @param {String} params.current
 * */
export const getCommentListByTaskId = function (params) {
    return $http({
        url: $http.adornWorkFlowUrl('wfiComment/listByTaskId'),
        method: 'get',
        params: {
            taskId: params.taskId,
            current: params.current,
            size: 10,
        }
    })
};
/**  工作流 POST
 * 提交回复信息
 * */
export const submitReply = function (data) {
    return $http({
        url: $http.adornWorkFlowUrl('wfiComment'),
        method: 'post',
        data: data
    })
};
/**  工作流 DELETE
 * 删除回复信息
 * */
export const deleteReply = function (data) {
    return $http({
        url: $http.adornWorkFlowUrl('wfiComment'),
        method: 'delete',
        data: data
    })
};

/** 流程预定义请求步骤人员 processPredefined
 *
 * */
export const getUserListForNodeId = function (params) {
    return $http({
        url: $http.adornWorkFlowUrl('wfiFlow/listUsersForPresetByNodeId'),
        method: 'get',
        params: params
    })
};
/** 流程预定义请求预定义版本 processPredefined
 *
 * */
export const getFlowVersion = function (id) {
    return $http({
        ///wfiFlow/getById/{id}
        url: $http.adornWorkFlowUrl('wfiFlow/getById/' + id),
        method: 'get',
    })
};
/** 流程预定义提交预定义信息 processPredefined
 *
 * */
///wfiFlow/presetRoute
export const submitPresetRoute = function (data) {
    return $http({
        url: $http.adornWorkFlowUrl('wfiFlow/presetRoute'),
        method: 'post',
        data: data
    })
};
/** 流程预定义请求预定义信息 processPredefined
 *
 * */
///wfiFlow/presetRoute
export const reqPresetRoute = function (taskId) {
    return $http({
        url: $http.adornWorkFlowUrl('wfiRoutePreset/getByTaskId/' + taskId),
        method: 'post'
    })
};
/** 请求可能出现的流程路线
 *
 * */
///wfiFlow/presetRoute
export const reqAvailablePresetInfo = function (taskId) {
    return $http({
        url: $http.adornWorkFlowUrl("wfiRoutePreset/listAvailablePresetInfosByTaskId/" + taskId),
        method: 'get'
    })
};
/** 获取自由流节点数据
 *
 * */
export const getFreeStepInfoByNodeId = function (taskId, nodeId) {
    return $http({
        url: $http.adornWorkFlowUrl('wfiFlow/getFreeStepInfoByNodeId'),
        method: 'get',
        params: {
            taskId: taskId,
            nodeId: nodeId
        }
    })
};
/** 更新自由流节点数据
 *
 * */
export const updateNodeFreeSteps = function (data) {
    return $http({
        url: $http.adornWorkFlowUrl('wfiFlow/updateNodeFreeSteps'),
        method: 'post',
        data: data
    })
};

//wfiFlow/listWfiNodesByFlowId/1111122223333
/** 获取预设流程数据
 *
 * */
export const getListWfiNodesByFlowId = function (taskId) {
    return $http({
        url: $http.adornWorkFlowUrl('wfiFlow/listWfiNodesByFlowId/'+taskId),
        method: 'get',
    })
};
