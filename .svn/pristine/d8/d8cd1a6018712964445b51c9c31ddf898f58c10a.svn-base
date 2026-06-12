<script>
    export default {
        name: "AceNodeContent",
        data(){
            return{
                itemStyle:{}
            }
        },

        inject:["rootTree"],

        props: {
            node: {
                required: true
            }
        },
        render(h) {
            const parent = this.$parent;
            const tree = parent.tree;
            const node = this.node;
            const { data, store } = node;
            return (
                parent.renderContent
                    ? parent.renderContent.call(parent._renderProxy, h, { _self: tree.$vnode.context, node, data, store })
                    : tree.$scopedSlots.default
                    ? tree.$scopedSlots.default({ node, data })
                    : <span class="el-tree-node__label" style={this.itemStyle}>{ node.label }</span>
        );
        },
        watch:{
            "rootTree.itemFontSize":{
                handler(val){
                    this.$set(this.itemStyle, 'fontSize', val)
                },
                immediate:true
            },
        }
    }
</script>

<style scoped>

</style>