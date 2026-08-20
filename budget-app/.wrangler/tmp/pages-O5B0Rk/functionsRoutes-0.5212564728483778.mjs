import { onRequest as __api___route___ts_onRequest } from "C:\\Dev\\kostenverwaltung-pwa\\budget-app\\functions\\api\\[[route]].ts"
import { onRequest as __data___path___ts_onRequest } from "C:\\Dev\\kostenverwaltung-pwa\\budget-app\\functions\\data\\[[path]].ts"
import { onRequest as __data_index_ts_onRequest } from "C:\\Dev\\kostenverwaltung-pwa\\budget-app\\functions\\data\\index.ts"

export const routes = [
    {
      routePath: "/api/:route*",
      mountPath: "/api",
      method: "",
      middlewares: [],
      modules: [__api___route___ts_onRequest],
    },
  {
      routePath: "/data/:path*",
      mountPath: "/data",
      method: "",
      middlewares: [],
      modules: [__data___path___ts_onRequest],
    },
  {
      routePath: "/data",
      mountPath: "/data",
      method: "",
      middlewares: [],
      modules: [__data_index_ts_onRequest],
    },
  ]