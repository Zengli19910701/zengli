import {Input} from 'element-ui'

export default {
    name: 'AceWorkflowInput',
    extends: Input,
    props: {
        operationName: String,
        authority: String
    },
    inject: [
        'processShell'
    ],
    created(){
    },
    methods:{
        isOperationDisabled(){
            if (this.operationName) {
                if (this.processShell) {
                    if (this.processShell.getDisabled(this.operationName)){
                        return true
                    }
                }
            }
            return false
        }
    },
    computed: {
        inputDisabled() {
            return this.disabled || (this.elForm || {}).disabled || this.isOperationDisabled() || !this.isAuth(this.authority)
        }
    }
}