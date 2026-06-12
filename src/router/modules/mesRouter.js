const mesRouter = [
    {
        path: 'PurchaseState',
        components: require('@/mes/purchase/components/PurchaseState'),
        name: 'PurchaseState',
        meta: {
            title: '采购状态',
            isTab: true
        }
    },
    {
        path: 'OutsourceState',
        components: require('@/mes/outsource/components/OutsourceState'),
        name: 'OutsourceState',
        meta: {
            title: '外包状态',
            isTab: true
        }
    },
    {
        path: 'PlanEdit',
        components: require('@/mes/production/planEdit/components/PlanEditRouter'),
        name: 'PlanEdit',
        meta: {
            title: '计划编制',
            isTab: true
        }
    },
    {
        path: 'BOM编制',
        components: require('@/mes/technology/bom/components/BOMEditRouter'),
        name: 'BOMEdit',
        meta: {
            title: 'BOM编制',
            isTab: true
        }
    },
];

export default mesRouter;
