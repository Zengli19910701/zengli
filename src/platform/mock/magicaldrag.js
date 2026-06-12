import Mock from 'mockjs'
import $http from '../utils/httpRequest'
Mock.mock(RegExp($http.adornWorkFlowUrl('formEdit/getFormPage')+".*"),
    'get',
    {
        "code":40000,
        "msg":'接收成功',
        "content":{
            "html":"<el-form label-width=\"100px\"><el-form-item label=\"姓名\"><el-input v-model=\"name\" placeholder=\"请输入内容\"></el-input></el-form-item><el-form-item><el-row><el-col :span=\"12\"><el-button @click=\"submit\">提交</el-button></el-col><el-col :span=\"12\"><el-button>重置</el-button></el-col></el-row></el-form-item></el-form>",
            "js":"//ajax库采用axios 注意本脚本需要下载我们的...lowcode/common/lowcode-util.js配合方可运行\n" +
                "var _vueThis = null;\n" +
                "//调试:打开浏览器控制台(F12),在代码中某行增加 debugger 即可调试\n" +
                "var vueData = {\"name\":\"\"};\n" +
                "        //注意:vueDate布局器系统变量,请勿更改 此行以上代码不要更改或删除//\n" +
                "var vueMethod = {focus:function (e) {try {_t.fastKey.focusElem(e);}catch(e) {}},\n" +
                "_fileUploadSuccess:function (res, file, fileList) {if(res.flag){}}\n" +
                "};\n" +
                "        //注意:vueMethod布局器自动维护的系统方法,请勿更改 此行以上代码不要更改或删除//\n" +
                "var vueMounted = function(){}\n" +
                "        //注意:vueMounted布局器自动维护的页面加载后执行的方法,请勿更改 此行以上代码不要更改或删除//\n" +
                "var myMethod = {\n" +
                "    submit:function(){\n" +
                "        alert(\"我是提交事件\")\n" +
                "    }\n" +
                "}\n" +
                "for (var key in myMethod) {\n" +
                "    vueMethod[key] = myMethod[key];\n" +
                "}\n" +
                "/*您自定义的变量,可以在此处覆盖vueData提供的变量 参照element ui文档*/\n" +
                "var myData = {}\n" +
                "/*把您定义的数据覆盖布局器自动识别的变量*/\n" +
                "Object.assign(vueData, myData);\n" +
                "var _t = this;\n" +
                "var Ctor = Vue.extend({\n" +
                "    //提前绑定的变量\n" +
                "    data: function() {\n" +
                "        return vueData;\n" +
                "    },\n" +
                "    created: function() {\n" +
                "        _vueThis = this;\n" +
                "    },\n" +
                "    //页面加载完 会执行方法 可以做一些初始化操作\n" +
                "    mounted: vueMounted,\n" +
                "    /*当前页面绑定的方法集合 与布局器节点一一映射即可 参照element ui文档*/\n" +
                "    methods: vueMethod\n" +
                "});\n" +
                "new Ctor().$mount('#magicalDragScene');"
        }
});