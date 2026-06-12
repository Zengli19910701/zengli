import {CheckboxGroup} from 'element-ui'
    export default {
        name: "WorkflowCheckboxGroup",

        extends:CheckboxGroup,
        inject: [
            'processShell'
        ],
        data(){
            return {

            }
        },
        props:{
            operationName:  {
                type:String,
                default:''
            },
            authority: {
                type:String,
                default:''
            },
        },
        created(){
        },
        computed:{
            groupDisabled() {
                return this.isOperationDisabled() || (this.authority?!this.isAuth(this.authority):false)
            }
        },
        methods:{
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
        watch:{

        },
        comments:{

        },
        mounted(){

        },
    }


