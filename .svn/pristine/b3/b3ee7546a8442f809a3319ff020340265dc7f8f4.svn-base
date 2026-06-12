import upload from '@/platform/common/components/uploader/FileUploader'
//src/platform/common/components/uploader/FileUploader.vue
export default {
    name: 'AceWorkflowUpload',
    extends: upload,
    props: {
        operationName: String,
        authority: String,
/*        allowUpload: {
            type: Boolean,
            default: ()=> {
                return this.isDisable()
            }
        },
        allowDelete: {
            type: Boolean,
            default:  ()=> {
                return this.isDisable()
            }
        }*/
    },
    inject: [
        'processShell'
    ],
    created(){
        console.log(this.processShell.nodeInfo)
    },
    computed:{
        allowFileUpload(){
            return this.isDisable()
        },
        /*allowFileDownload(){
            return this.isDisable()
        },*/
        allowFileDelete(){
            return this.isDisable()
        },
    },
    methods: {
        isOperationDisabled() {
            if (this.operationName) {
                if (this.processShell) {
                    if (this.processShell.getDisabled(this.operationName)) {
                        return true
                    }
                }
            }
            return false
        },
        //是否禁用
        isDisable(){
            if(this.operationName&&this.authority){
                //如果同时传入操作名称和权限字符
                return !this.isOperationDisabled() || !this.isAuth(this.authority)
            }else if(this.operationName){
                //如果只传入操作名称
                return !this.isOperationDisabled()
            }else if(this.authority){
                //如果只传入权限字符
                return !this.isAuth(this.authority)
            }else{
                //都没有传入
                return true
            }
        }
    }
}