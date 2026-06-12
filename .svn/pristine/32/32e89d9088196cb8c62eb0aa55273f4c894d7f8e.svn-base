import {RadioGroup} from 'element-ui'

export default {
    name: 'AceWorkflowRadioGroup',
    extends: RadioGroup,
    props: {
        operationName:  {
            type:String,
            default:''
        },
        authority: {
            type:String,
            default:''
        },
    },
    inject: [
        'processShell'
    ],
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
        }
    },
    computed: {
        groupDisabled() {
            return this.isOperationDisabled() || (this.authority?!this.isAuth(this.authority):false)
        }
    }
}
