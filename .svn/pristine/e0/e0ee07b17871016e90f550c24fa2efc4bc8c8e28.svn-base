import {Switch} from 'element-ui'

export default {
    name: 'AceWorkflowSwitch',
    extends: Switch,
    props: {
        operationName: String,
        authority: String
    },
    inject: [
        'processShell'
    ],
    methods: {
        isOperationDisabled() {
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
        switchDisabled() {
            return this.disabled || (this.elForm || {}).disabled || this.isOperationDisabled() || !this.isAuth(this.authority)
        }
    }
}