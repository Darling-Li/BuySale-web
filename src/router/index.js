import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '../stores/auth'

const routes = [
  { path: '/', redirect: '/dashboard' },
  { path: '/login', name: 'login', component: () => import('../views/LoginView.vue'), meta: { title: '登录' } },
  { path: '/dashboard', name: 'dashboard', component: () => import('../views/DashboardView.vue'), meta: { title: '经营看板' } },
  { path: '/purchases', name: 'purchases', component: () => import('../views/PurchaseView.vue'), meta: { title: '采购入库' } },
  { path: '/sales', name: 'sales', component: () => import('../views/SaleView.vue'), meta: { title: '销售出库' } },
  { path: '/phone-transactions', name: 'phoneTransactions', component: () => import('../views/PhoneTransactionView.vue'), meta: { title: '手机号查询' } },
  { path: '/inventory', name: 'inventory', component: () => import('../views/InventoryView.vue'), meta: { title: '库存汇总' } },
  { path: '/warehouses', name: 'warehouses', component: () => import('../views/WarehouseView.vue'), meta: { title: '仓库管理' } },
  { path: '/customer-companies', name: 'customerCompanies', component: () => import('../views/CustomerCompanyView.vue'), meta: { title: '客户管理' } },
  { path: '/base-data', name: 'baseData', component: () => import('../views/ProductCategoryView.vue'), meta: { title: '基础数据' } },
  { path: '/products', name: 'products', component: () => import('../views/ProductView.vue'), meta: { title: '货品管理' } },
  { path: '/audit-logs', name: 'auditLogs', component: () => import('../views/AuditLogView.vue'), meta: { title: '操作日志', adminOnly: true } }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

router.beforeEach(async (to) => {
  const auth = useAuthStore()

  if (to.name === 'login') {
    if (!auth.loaded) {
      try {
        await auth.loadMe()
      } catch {
        auth.markGuest()
      }
    }
    if (auth.isAuthenticated) {
      return { name: 'dashboard' }
    }
    return true
  }

  if (!auth.loaded) {
    try {
      await auth.loadMe()
    } catch {
      auth.markGuest()
      return { name: 'login', query: { redirect: to.fullPath } }
    }
  }

  if (!auth.isAuthenticated) {
    return { name: 'login', query: { redirect: to.fullPath } }
  }

  if (to.meta.adminOnly && !auth.isAdmin) {
    return { name: 'dashboard' }
  }

  return true
})

export default router
