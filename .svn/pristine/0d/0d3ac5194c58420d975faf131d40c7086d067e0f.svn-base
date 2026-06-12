import Vue from 'vue'
import axios from 'axios'
import config from '@/platform.config'
import {clearLoginInfo} from "../platform/utils";
import merge from "lodash/merge";
import VueCookie from 'vue-cookie'
import qs from "qs";


//应用名称
const appName = config.appName ||VueCookie.get('appName');

//应用 HTTP 请求地址处理
const httpRequestAppUrl = config.httpRequestUrl
    ?
    'http://' + config.httpRequestUrl + '/' + appName + '/'
    :
    window.location.origin + '/' + appName + '/';

const http = axios.create({
    timeout: 1000 * 300,//超时设置
    headers: {
        'Content-Type': 'application/json; charset=utf-8'
    }
});

const appRequestName = 'dv-testapp-platform';
// 应用 HTTP 请求地址处理
const appRequest = config.httpRequestUrl
    ?
    'http://' + config.httpRequestUrl + '/' + appRequestName + '/'
    :
    window.location.origin + '/' + appRequestName + '/';




/**
 * 请求拦截
 */
http.interceptors.request.use(config => {
    config.headers['token'] = Vue.cookie.get('token') // 请求头带上token
    return config
}, error => {
    return Promise.reject(error)
});
/**
 * 响应拦截
 */
http.interceptors.response.use(response => {
    return response
}, error => {
    return Promise.reject(error)
});

/**
 * get请求参数处理
 * @param {*} params 参数对象
 * @param {*} openDefultParams 是否开启默认参数?
 */
http.adornParams = (params = {}, openDefultParams = false) => {
    var defaults = {
        'aceTimestamp': new Date().getTime()
    };
    return openDefultParams ? merge(defaults, params) : params
};

http.adornData = (data = {}, openDefultdata = false, contentType = 'json') => {
    var defaults = {
        'aceTimestamp': new Date().getTime()
    };
    data = openDefultdata ? merge(defaults, data) : data
    return contentType === 'json' ? JSON.stringify(data) : qs.stringify(data)
};


//自定义地址装饰方法  参考
http.adornAppUrl = (actionName) => {
    return httpRequestAppUrl  + actionName
};

//自定义地址装饰方法  参考
http.adornAppRequestUrl = (actionName) => {
    return httpRequestAppUrl  + actionName
};

http.adornAppRequestUrl = (actionName) => {
    return appRequest  + actionName
}


export default http
