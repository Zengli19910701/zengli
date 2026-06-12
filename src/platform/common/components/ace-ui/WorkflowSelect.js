import {Select} from 'element-ui'

export default {
    name: 'AceWorkflowSelect',
    extends: Select,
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
                    if (this.processShell.getDisabled(this.operationName)) {
                        return true
                    }
                }
            }
            return false
        }
    },
    computed: {
        selectDisabled() {
            return this.disabled || (this.elForm || {}).disabled || this.isOperationDisabled() || !this.isAuth(this.authority)
        }
    }
}