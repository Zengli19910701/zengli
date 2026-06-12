import Mock from 'mockjs'
/** 模拟数据接口
 *  例：
 Mock.mock(RegExp('http://127.0.0.1:8080/bpm/deliverWork', 'post',{
        "code":40000,
        "msg":'转交成功'
    });
 * */
const Random = Mock.Random;
Mock.mock(RegExp('/demo/list'), 'get', {
    "code": 40000
    , "msg": '列表获取成功'
    , "data": {
        "total": "@integer(80,300)"
        , "list|10": [
            {
                "cname": "@cname"
                ,"name": "@name"
                , "age|18-60": 16
                , "gender|0-1": 0
                , "remarks":"@csentence(60,180)"
                , "email":"@email(163.com)"
                , "id":"@guid"
                , "location":"@county(true)"
                , "createDate":"@datetime"
                , "code":"@id"
                , "progress|0-100":0
                , "img":"@image(80x80,#a4a8b3)"
                , "state|0-1":0
            }
        ]
    }
});