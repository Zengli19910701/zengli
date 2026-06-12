<template>
    <div>
        <form-group :list="formList" :url="url"></form-group>
    </div>
</template>

<script>
    import FormGroup from './model2-1'
    export default {
        name: 'FormTest',
        components: {
            FormGroup,
        },
        data(){
            return {
                url: '/data/formData',
                formList:[{
                    name:'name',
                    type:'i-input',
                    value:'',
                    label:'姓名',
                    rule:[
                        { required: true, message: 'The name cannot be empty', trigger: 'blur' }
                    ],
                },{
                    name:'range',
                    type:'slider',
                    value:[10,40],
                    range:true,
                    label:'范围'
                },{
                    name:'select',
                    type:'i-select',
                    value:'',
                    label:'性别',
                    children:{
                        type:'i-option',
                        list:[
                            {value:'man',title:'男'},
                            {value:'woman',title:'女'},
                        ]
                    }
                },{
                    name:'education',
                    type:'radio-group',
                    value:1,
                    label:'学历',
                    children:{
                        type:'radio',
                        list:[
                            {label:'man',title:'男'},
                            {label:'woman',title:'女'},
                        ]
                    }
                },{
                    name:'skill',
                    type:'checkbox-group',
                    value:[],
                    label:'技能',
                    children:{
                        type:'checkbox',
                        list:[
                            {label:'man',title:'大学'},
                            {label:'woman',title:'高中'},
                        ]
                    }
                }]
            }
        }
    }
</script>