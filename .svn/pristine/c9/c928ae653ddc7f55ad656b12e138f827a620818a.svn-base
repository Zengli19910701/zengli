import axios from 'axios'

// import baseUrls from './url.config'
// import store from '../store'
// import { BASE_API } from '../config/env'

//端口
const port='2060';
//请求地址
const baseURL=`http://localhost:${port}/`;

// 创建axios实例
const service = axios.create({
    baseURL: baseURL,           // api的base_url
    timeout: 60000, // 请求超时时间
    transformRequest: [],
    headers: {
        'Content-Type': 'application/json',
        'token':'1fER4lR-D27V9LNelWVStjXmPwQuPLBlq4f62sZy9AKjGfkDXzpWlqHFiYKZurbhEpYQCw50bTO34YXvtt_7G--U16nexMu9HYVDlVox420ARV5ngRyjgzjFOeY2Z3VK'
    },
})

// request拦截器
service.interceptors.request.use(config => {
    // Do something before request is sent
    return config
}, error => {
    // Do something with request error
    return Promise.reject(error)
})

// respone拦截器
service.interceptors.response.use(
    response => {
        //请求成功 返回结果  如果code===40000

        return response;

    },
    error => {
        return Promise.reject(error)
    }
)

export default service
