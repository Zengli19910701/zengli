const demo = [
    {
        path: '/ProcessShellDoc',
        components: require('@/demo/doc/ProcessShellDoc'),
        name: 'ProcessShellDoc',
        meta: {
            title: '工作任务容器文档',
            isTab: true
        }
    },
    {
        path: '/SingleSelectionTreeDemo',
        components: require('@/demo/views/SingleSelectionTreeDemo'),
        name: 'SingleSelectionTreeDemo',
        meta: {
            title: '树状结构选择器Demo',
            isTab: true
        }
    },
    {
        path: '/SingleSelectionTreeDoc',
        components: require('@/demo/doc/SingleSelectionTreeDoc'),
        name: 'SingleSelectionTreeDoc',
        meta: {
            title: '树状结构选择器文档',
            isTab: true
        }
    },
    {
        path: '/SelectBoxDemo',
        components: require('@/demo/views/SelectBoxDemo'),
        name: 'SelectBoxDemo',
        meta: {
            title: '树状结构选择器2Demo',
            isTab: true
        }
    },
    {
        path: '/SelectBoxDoc',
        components: require('@/demo/doc/SelectBoxDoc'),
        name: 'SelectBoxDoc',
        meta: {
            title: '树状结构选择器2文档',
            isTab: true
        }
    },
    {
        path: '/SelectRoleDemo',
        components: require('@/demo/views/SelectRoleDemo'),
        name: 'SelectRoleDemo',
        meta: {
            title: '角色选择器Demo',
            isTab: true
        }
    },
    {
        path: '/SelectRoleDoc',
        components: require('@/demo/doc/SelectRoleDoc'),
        name: 'SelectRoleDoc',
        meta: {
            title: '角色选择器文档',
            isTab: true
        }
    },
    {
        path: '/SelectPostDemo',
        components: require('@/demo/views/SelectPostDemo'),
        name: 'SelectPostDemo',
        meta: {
            title: '岗位选择器Demo',
            isTab: true
        }
    },
    {
        path: '/SelectPostDoc',
        components: require('@/demo/doc/SelectPostDoc'),
        name: 'SelectPostDoc',
        meta: {
            title: '岗位选择器文档',
            isTab: true
        }
    },
    {
        path: '/SelectJobDemo',
        components: require('@/demo/views/SelectJobDemo'),
        name: 'SelectJobDemo',
        meta: {
            title: '职务选择器Demo',
            isTab: true
        }
    },
    {
        path: '/SelectJobDoc',
        components: require('@/demo/doc/SelectJobDoc'),
        name: 'SelectJobDoc',
        meta: {
            title: '职务选择器文档',
            isTab: true
        }
    },
    {
        path: '/SelectDepDemo',
        components: require('@/demo/views/SelectDepDemo'),
        name: 'SelectDepDemo',
        meta: {
            title: '部门选择器Demo',
            isTab: true
        }
    },
    {
        path: '/SelectDepDoc',
        components: require('@/demo/doc/SelectDepDoc'),
        name: 'SelectDepDoc',
        meta: {
            title: '部门选择器文档',
            isTab: true
        }
    },
    {
        path: '/SelectGroupDemo',
        components: require('@/demo/views/SelectGroupDemo'),
        name: 'SelectGroupDemo',
        meta: {
            title: '集团选择器Demo',
            isTab: true
        }
    },
    {
        path: '/SelectGroupDoc',
        components: require('@/demo/doc/SelectGroupDoc'),
        name: 'SelectGroupDoc',
        meta: {
            title: '集团选择器文档',
            isTab: true
        }
    },
    {
        path: '/SelectOrgDemo',
        components: require('@/demo/views/SelectOrgDemo'),
        name: 'SelectOrgDemo',
        meta: {
            title: '组织选择器Demo',
            isTab: true
        }
    },
    {
        path: '/SelectOrgDoc',
        components: require('@/demo/doc/SelectOrgDoc'),
        name: 'SelectOrgDoc',
        meta: {
            title: '组织选择器文档',
            isTab: true
        }
    },
    {
        path: '/SelectPersonForAllDemo',
        components: require('@/demo/views/SelectPersonForAllDemo'),
        name: 'SelectPersonForAllDemo',
        meta: {
            title: '个人档案选择器Demo(针对所有集团)',
            isTab: true
        }
    },
    {
        path: '/SelectPersonForAllDoc',
        components: require('@/demo/doc/SelectPersonForAllDoc'),
        name: 'SelectPersonForAllDoc',
        meta: {
            title: '个人档案选择器文档(针对所有集团)',
            isTab: true
        }
    },
    {
        path: '/SelectPersonDemo',
        components: require('@/demo/views/SelectPersonDemo'),
        name: 'SelectPersonDemo',
        meta: {
            title: '个人档案选择器Demo(针对集团管理员)',
            isTab: true
        }
    },
    {
        path: '/SelectPersonDoc',
        components: require('@/demo/doc/SelectPersonDoc'),
        name: 'SelectPersonDoc',
        meta: {
            title: '个人档案选择器文档(针对集团管理员)',
            isTab: true
        }
    },
    {
        path: '/SelectUserForAllDemo',
        components: require('@/demo/views/SelectUserForAllDemo'),
        name: 'SelectUserForAllDemo',
        meta: {
            title: '用户选择器Demo(针对用户所在的集团及下级集团)',
            isTab: true
        }
    },
    {
        path: '/SelectUserForGroupDemo',
        components: require('@/demo/views/SelectUserForGroupDemo'),
        name: 'SelectUserForGroupDemo',
        meta: {
            title: '用户选择器Demo(针对用户所在的集团的业务单元及下级业务单元)',
            isTab: true
        }
    },
    {
        path: '/SelectUserForAllDoc',
        components: require('@/demo/doc/SelectUserForAllDoc'),
        name: 'SelectUserForAllDoc',
        meta: {
            title: '用户选择器文档(针对用户所在的集团及下级集团)',
            isTab: true
        }
    },
    {
        path: '/SelectUserForGroupDoc',
        components: require('@/demo/doc/SelectUserForGroupDoc'),
        name: 'SelectUserForGroupDoc',
        meta: {
            title: '用户选择器文档(针对用户所在的集团的业务单元及下级业务单元)',
            isTab: true
        }
    },
    {
        path: '/SelectUserForSecretLevelDemo',
        components: require('@/demo/views/SelectUserForSecretLevelDemo'),
        name: 'SelectUserForSecretLevelDemo',
        meta: {
            title: '用户选择器Demo(针对密级)',
            isTab: true
        }
    },
    {
        path: '/SelectUserForSecretLevelDoc',
        components: require('@/demo/doc/SelectUserForSecretLevelDoc'),
        name: 'SelectUserForSecretLevelDoc',
        meta: {
            title: '用户选择器文档(针对密级)',
            isTab: true
        }
    },
    {
        path: '/AppControlDomainDemo',
        components: require('@/demo/views/AppControlDomainDemo'),
        name: 'AppControlDomainDemo',
        meta: {
            title: '应用授控域Demo',
            isTab: true
        }
    },
    {
        path: '/AppControlDomainDoc',
        components: require('@/demo/doc/AppControlDomainDoc'),
        name: 'AppControlDomainDoc',
        meta: {
            title: '应用授控域文档',
            isTab: true
        }
    },
    {
        path: '/OrgControlDomainDemo',
        components: require('@/demo/views/OrgControlDomainDemo'),
        name: 'OrgControlDomainDemo',
        meta: {
            title: '组织授控域Demo',
            isTab: true
        }
    },
    {
        path: '/OrgControlDomainDoc',
        components: require('@/demo/doc/OrgControlDomainDoc'),
        name: 'OrgControlDomainDoc',
        meta: {
            title: '组织授控域文档',
            isTab: true
        }
    },
    {
        path: '/GroupControlDomainDemo',
        components: require('@/demo/views/GroupControlDomainDemo'),
        name: 'GroupControlDomainDemo',
        meta: {
            title: '集团授控域Demo',
            isTab: true
        }
    },
    {
        path: '/GroupControlDomainDoc',
        components: require('@/demo/doc/GroupControlDomainDoc'),
        name: 'GroupControlDomainDoc',
        meta: {
            title: '集团授控域文档',
            isTab: true
        }
    },
    {
        path: '/UserGroupControlDomainDemo',
        components: require('@/demo/views/UserGroupControlDomainDemo'),
        name: 'UserGroupControlDomainDemo',
        meta: {
            title: '用户组授控域Demo',
            isTab: true
        }
    },
    {
        path: '/UserGroupControlDomainDoc',
        components: require('@/demo/doc/UserGroupControlDomainDoc'),
        name: 'UserGroupControlDomainDoc',
        meta: {
            title: '用户组授控域文档',
            isTab: true
        }
    },
    {
        path: '/SelectUserForAppDemo',
        components: require('@/demo/views/SelectUserForAppDemo'),
        name: 'SelectUserForAppDemo',
        meta: {
            title: '用户选择器Demo(针对应用管理员)',
            isTab: true
        }
    },
    {
        path: '/SelectUserForAppDoc',
        components: require('@/demo/doc/SelectUserForAppDoc'),
        name: 'SelectUserForAppDoc',
        meta: {
            title: '用户选择器文档(针对应用管理员)',
            isTab: true
        }
    },
    {
        path: '/IconSelectionDemo',
        components: require('@/demo/views/IconSelectionDemo'),
        name: 'IconSelectionDemo',
        meta: {
            title: '图标选择器Demo',
            isTab: true
        }
    },
    {
        path: '/IconSelectionDoc',
        components: require('@/demo/doc/IconSelectionDoc'),
        name: 'IconSelectionDoc',
        meta: {
            title: '图标选择器文档',
            isTab: true
        }
    },
    {
        path: '/SelectApiDemo',
        components: require('@/demo/views/SelectApiDemo'),
        name: 'SelectApiDemo',
        meta: {
            title: 'Api选择器Demo',
            isTab: true
        }
    },
    {
        path: '/SelectApiDoc',
        components: require('@/demo/doc/SelectApiDoc'),
        name: 'SelectApiDoc',
        meta: {
            title: 'Api选择器文档',
            isTab: true
        }
    },
    {
        path: '/SelectUrlDemo',
        components: require('@/demo/views/SelectUrlDemo'),
        name: 'SelectUrlDemo',
        meta: {
            title: 'Url选择器Demo',
            isTab: true
        }
    },
    {
        path: '/SelectUrlDoc',
        components: require('@/demo/doc/SelectUrlDoc'),
        name: 'SelectUrlDoc',
        meta: {
            title: 'Url选择器文档',
            isTab: true
        }
    },
    {
        path: '/SubPageCardBoxDemo',
        components: require('@/demo/views/SubPageCardBoxDemo'),
        name: 'SubPageCardBoxDemo',
        meta: {
            title: '卡片页面样式Demo',
            isTab: true
        }
    },
    {
        path: '/SubPageCardBoxDoc',
        components: require('@/demo/doc/SubPageCardBoxDoc'),
        name: 'SubPageCardBoxDoc',
        meta: {
            title: '卡片页面样式文档',
            isTab: true
        }
    },
    {
        path: '/SubPagePopperDemo',
        components: require('@/demo/views/SubPagePopperDemo'),
        name: 'SubPagePopperDemo',
        meta: {
            title: '内容页弹窗组件Demo',
            isTab: true
        }
    },
    {
        path: '/SubPagePopperDoc',
        components: require('@/demo/doc/SubPagePopperDoc'),
        name: 'SubPagePopperDoc',
        meta: {
            title: '内容页弹窗组件文档',
            isTab: true
        }
    },
    {
        path: '/ViewDemo',
        components: require('@/demo/views/ViewDemo'),
        name: 'ViewDemo',
        meta: {
            title: '视窗组件Demo',
            isTab: true
        }
    },
    {
        path: '/ViewDoc',
        components: require('@/demo/doc/ViewDoc'),
        name: 'ViewDoc',
        meta: {
            title: '视窗组件文档',
            isTab: true
        }
    },
    {
        path: '/FormDemo',
        components: require('@/demo/views/FormDemo'),
        name: 'FormDemo',
        meta: {
            title: '表单组件Demo',
            isTab: true
        }
    },
    {
        path: '/FormDoc',
        components: require('@/demo/doc/FormDoc'),
        name: 'FormDoc',
        meta: {
            title: '表单组件文档',
            isTab: true
        }
    }, {
        path: '/CollapseDemo',
        components: require('@/demo/views/CollapseDemo'),
        name: 'CollapseDemo',
        meta: {
            title: '折叠面板组件Demo',
            isTab: true
        }
    },
    {
        path: '/CollapseDoc',
        components: require('@/demo/doc/CollapseDoc'),
        name: 'CollapseDoc',
        meta: {
            title: '折叠面板组件文档',
            isTab: true
        }
    },{
        path: '/CarouselDemo',
        components: require('@/demo/views/CarouselDemo'),
        name: 'CarouselDemo',
        meta: {
            title: '走马灯组件Demo',
            isTab: true
        }
    },
    {
        path: '/CarouselDoc',
        components: require('@/demo/doc/CarouselDoc'),
        name: 'CarouselDoc',
        meta: {
            title: '走马灯组件文档',
            isTab: true
        }
    },{
        path: '/ToolbarDemo',
        components: require('@/demo/views/ToolbarDemo'),
        name: 'ToolbarDemo',
        meta: {
            title: '工具栏组件Demo',
            isTab: true
        }
    },
    {
        path: '/ToolbarDoc',
        components: require('@/demo/doc/ToolbarDoc'),
        name: 'ToolbarDoc',
        meta: {
            title: '工具栏组件文档',
            isTab: true
        }
    },{
        path: '/PopoverDemo',
        components: require('@/demo/views/PopoverDemo'),
        name: 'PopoverDemo',
        meta: {
            title: '弹窗组件Demo',
            isTab: true
        }
    },
    {
        path: '/PopoverDoc',
        components: require('@/demo/doc/PopoverDoc'),
        name: 'PopoverDoc',
        meta: {
            title: '弹窗组件文档',
            isTab: true
        }
    },
    {
        path: '/Demo3',
        components: require('@/demo/views/Demo3'),
        name: 'Demo3',
        meta: {
            title: 'DEMO2',
            isTab: true
        }
    },
    {
        path: '/Demo4',
        components: require('@/demo/views/Demo4'),
        name: 'Demo4',
        meta: {
            title: '测试Demo4',
            isTab: true
        }
    },

    {
        path: '/Demo3',
        components: require('@/demo/views/Demo3'),
        name: 'Demo3',
        meta: {
            title: 'DEMO2',
            isTab:true
        }
    },
    {
        path: '/Demo4',
        components: require('@/demo/views/Demo4'),
        name: 'Demo4',
        meta: {
            title: '测试Demo4',
        isTab:true
    }
    },
    {
        path: '/AceHVBoxDemo',
        components: require('@/demo/views/HVBoxDemo'),
        name: 'AceHVBoxDemo',
        meta: {
            title: 'HV布局Demo',
            isTab: true
        }
    },
    {
        path: '/AceHVBoxDoc',
        components: require('@/demo/doc/AceHVBoxDoc'),
        name: 'AceHVBoxDoc',
        meta: {
            title: 'HV布局文档',
            isTab: true
        }
    },
    {
        path: '/AceCardDemo',
        components: require('@/demo/views/CardDemo'),
        name: 'AceCardDemo',
        meta: {
            title: 'CardDemo',
            isTab: true
        }
    },
    {
        path: '/AceCardDoc',
        components: require('@/demo/doc/AceCardDoc'),
        name: 'AceCardDoc',
        meta: {
            title: 'Card文档',
            isTab: true
        }
    },
    {
        path: '/AceTabsDemo',
        components: require('@/demo/views/TabsDemo'),
        name: 'AceTabsDemo',
        meta: {
            title: 'TabsDemo',
            isTab: true
        }
    },
    {
        path: '/AceTabsDoc',
        components: require('@/demo/doc/AceTabsDoc'),
        name: 'AceTabsDoc',
        meta: {
            title: 'Tabs文档',
            isTab: true
        }
    },
    {
        path: '/AceNavMenuDemo',
        components: require('@/demo/views/MenuDemo'),
        name: 'AceNavMenuDemo',
        meta: {
            title: 'MenuDemo',
            isTab: true
        }
    },
    {
        path: '/AceNavMenuDoc',
        components: require('@/demo/doc/AceNavMenuDoc'),
        name: 'AceNavMenuDoc',
        meta: {
            title: 'Menu文档',
            isTab: true
        }
    },
    {
        path: '/AceTreeDemo',
        components: require('@/demo/views/TreeDemo'),
        name: 'AceTreeDemo',
        meta: {
            title: 'TreeDemo',
            isTab: true
        }
    },
    {
        path: '/AceTreeDoc',
        components: require('@/demo/doc/AceTreeDoc'),
        name: 'AceTreeDoc',
        meta: {
            title: 'Tree文档',
            isTab: true
        }
    },
    {
        path: '/ProblemManageRouterResult',
        components: require('@/station/operator/problemManage/components/ProblemManageRouterResult'),
        name: 'ProblemManageRouterResult',
        meta: {
            title: '检验结果',
            isTab: true
        }
    },



];

export default demo

