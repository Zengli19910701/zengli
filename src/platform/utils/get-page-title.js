import platformConfig from '@/platform.config'

const title = platformConfig.sidebarNavTitle || '管理系统';

export default function getPageTitle(pageTitle) {
  if (pageTitle) {
    return `${pageTitle} - ${title}`
  }
  return `${title}`
}
