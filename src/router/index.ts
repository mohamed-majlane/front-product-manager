import { createWebHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'
import { createCodRouter } from '@cod-network/ui-app'

// Define route types
const routes: RouteRecordRaw[] = [
  {
    path: "/",
    name: "welcome",
    component: () => import("../views/Welcome.vue"),
  },
  {
    path: "/products",
    children: [
      {
        name: "products.list",
        path: "list",
        component: () => import("../views/products/ListProductsView.vue"),
        meta: {
          title: "Products | COD Network",
        },
      },
      {
        name: "show-product",
        path: ":id/show",
        component: () => import("../views/products/ShowProductView.vue"),
        props: true,
        meta: {
          title: "Products Details",
        },
      },
      {
        name: "stocks.list",
        path: "stocks/list",
        component: () => import("../views/stock/ListStocksView.vue"),
        props: true,
        meta: {
          title: "Stocks | COD Network",
        },
      },
      {
        name: "projects.list",
        path: "projects/list",
        component: () => import("../views/stock/ListProjectsView.vue"),
        props: true,
        meta: {
          title: "Projects | COD Network",
        },
      },
    ],
  },
  {
    path: "/products",
    children: [
      {
        name: "products",
        path: "list",
        component: () => import("../views/products/ListProductsView.vue"),
        meta: {
          title: "Products | COD Network",
        },
      },
      {
        name: "show-product",
        path: ":id/show",
        component: () => import("../views/products/ShowProductView.vue"),
        props: true,
        meta: {
          title: "Products Details",
        },
      },
    ],
  },
  {
    path: "/cod-drop",
    children: [
      {
        name: "mp-cod-drop-products",
        path: "mp-cod-drop-products",
        component: () =>
          import("../views/cod-drop/ListMpCodDropProductsView.vue"),
        meta: {
          title: "COD Drop Marketplace | COD Network Seller Portal",
        },
      },
      {
        name: "show-marketplace-product",
        path: ":id/show",
        component: () => import("../views/cod-drop/ShowMpCodDropProduct.vue"),
        props: true,
        meta: {
          title: "Marketplace Product Details | COD Network Seller Portal",
        },
      },
    ],
  },
  {
    path: "/mp-items",
    component: () =>
      import("../views/market-place-items/MarketplaceItemsView.vue"),
    name: "mp-items-products",
    meta: {
      title: "Marketplace Items | COD Network Seller Portal",
    },
  },
  {
    path: "/orders",
    children: [
      {
        path: "list",
        name: "orders.list",
        component: () => import("../views/orders/ListOrdersView.vue"),
        props: true,
        meta: {
          title: "Orders | COD Network Seller Portal",
        },
      },
      {
        path: "tracking",
        name: "orders.tracking",
        component: () => import("../views/orders/OrdersTrackingView.vue"),
        meta: {
          title: "Order Tracking | COD Network Seller Portal",
        },
      },
      {
        path: ":id/show",
        name: "show-order",
        component: () => import("../views/orders/ShowOrderView.vue"),
        props: true,
        meta: {
          title: "Order Details | COD Network Seller Portal",
        },
      },
    ],
  },
  {
    path: "/sourcing",
    name: "sourcing",
    children: [
      {
        name: "sourcing.overview",
        component: () => import("../views/sourcing/SourcingDashboardView.vue"),
        props: true,
        path: "overview",
        meta: {
          title: "Sourcing Dashboard | COD Network Seller Portal",
        },
      },
      {
        path: "tickets",
        name: "sourcing.tickets",
        component: () =>
          import("../views/sourcing/ListSourcingTicketsView.vue"),
        props: true,
        meta: {
          title: "Sourcing Tickets | COD Network Seller Portal",
        },
      },
      {
        path: "tickets/:id/show",
        name: "sourcing.tickets.show",
        component: () => import("../views/sourcing/ShowSourcingTicketView.vue"),
        props: true,
        meta: {
          title: "Sourcing Ticket Details | COD Network Seller Portal",
        },
      },
      {
        path: "orders",
        name: "sourcing.orders",
        component: () => import("../views/sourcing/ListSourcingOrdersView.vue"),
        props: true,
        meta: {
          title: "Sourcing Orders List | COD Network Seller Portal",
        },
      },
      {
        path: "orders/:id/show",
        name: "sourcing.order-request.show",
        component: () => import("../views/sourcing/ShowOrderRequest.vue"),
        props: true,
        meta: {
          title: "Sourcing Order Details | COD Network Seller Portal",
        },
      },
      {
        path: "tracking",
        name: "sourcing.tracking",
        component: () => import("../views/orders/OrdersTrackingView.vue"),
        meta: {
          title: "Order Tracking | COD Network Seller Portal",
        },
      },
    ],
  },
  {
    path: "/statistics",
    name: "statistics",
    children: [
      {
        path: "global",
        name: "statistics.global",
        component: () => import("../views/statistics/StatisticsView.vue"),
        meta: {
          title: "Global Statistics | COD Network Seller Portal",
        },
      },
      {
        path: "agents",
        name: "statistics.agents",
        component: () => import("../views/statistics/StatisticsView.vue"),
        meta: {
          title: "Agents Statistics | COD Network Seller Portal",
        },
      },
      {
        path: "clients",
        name: "statistics.clients",
        component: () => import("../views/statistics/StatisticsView.vue"),
        meta: {
          title: "Clients Statistics | COD Network Seller Portal",
        },
      },
      {
        path: "clients-lazy",
        name: "statistics.clients-lazy",
        component: () => import("../views/statistics/StatisticsView.vue"),
        meta: {
          title: "Clients Lazy Statistics | COD Network Seller Portal",
        },
      },
      {
        path: "skus",
        name: "statistics.skus",
        component: () => import("../views/statistics/StatisticsView.vue"),
        meta: {
          title: "SKUs Statistics | COD Network Seller Portal",
        },
      },
      {
        path: "items",
        name: "statistics.items",
        component: () => import("../views/statistics/StatisticsView.vue"),
        meta: {
          title: "Items Statistics | COD Network Seller Portal",
        },
      },
    ],
  },
  {
    path: "/leads",
    name: "leads",
    children: [
      {
        path: "list",
        name: "leads.list",
        component: () => import("../views/leads/ListLeadsView.vue"),
        meta: {
          title: "Leads | COD Network Seller Portal",
        },
      },
      {
        path: "history",
        name: "leads.history",
        component: () => import("../views/leads/ListLeadHistory.vue"),
        meta: {
          title: "Leads History | COD Network Seller Portal",
        },
      },
      {
        path: ":id/show",
        name: "show-lead",
        props: true,
        component: () => import("../views/leads/ShowLeadView.vue"),
        meta: {
          title: "Lead Details | COD Network Seller Portal",
        },
      },
    ],
  },
  {
    path: "/invoices",
    children: [
      {
        name: "invoices.clients.list",
        path: "clients/list",
        component: () => import("../views/invoices/ListClientsView.vue"),
        meta: {
          title: "Clients Invoices | COD Network Seller Portal",
        },
      },
      {
        name: "invoices.list",
        path: "list",
        component: () => import("../views/invoices/ListInvoicesView.vue"),
        meta: {
          title: "Invoices | COD Network Seller Portal",
        },
      },
      {
        name: "show-invoice",
        path: ":id/show",
        component: () => import("../views/invoices/ShowInvoiceView.vue"),
        props: true,
        meta: {
          title: "Invoice Details | COD Network Seller Portal",
        },
      },
      {
        name: "accounting-invoices.list",
        path: "accounting-invoices/list",
        component: () => import("../views/invoices/ListAccountingInvoices.vue"),
        meta: {
          title: "Accounting Export | COD Network Seller Portal",
        },
      },
    ],
  }
];

const router = createCodRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  defaultTitle: 'COD Network |Home'
});

export default router;
