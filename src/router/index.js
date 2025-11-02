import { createRouter, createWebHashHistory } from "vue-router";
// 引入模块路由

const routes = [
  {
    path: "/",
    component: () => import("@/components/singleComponent/AsideSkeleton.vue"),
    redirect: { name: "ProjectManagement" },
    children: [
      {
        path: "ProjectManagement",
        name: "ProjectManagement",
        meta: { activeMenuIndex: "ProjectManagement"},
        component: () => import("@/views/business/ProjectManagement/ProjectManagement.vue"),
      },
      {
        path: "ProgressTracking",
        name: "ProgressTracking",
        meta: { activeMenuIndex: "ProgressTracking"},
        component: () => import("@/views/business/ProgressTracking/ProgressTracking.vue"),
      },
      {
        path: "FundManagement",
        name: "FundManagement",
        meta: { activeMenuIndex: "FundManagement"},
        component: () => import("@/views/business/FundManagement/FundManagement.vue"),
      },
      {
        path: "ConstructionStatus",
        name: "ConstructionStatus",
        meta: { activeMenuIndex: "ConstructionStatus"},
        component: () => import("@/views/business/ConstructionStatus/ConstructionStatus.vue"),
      },
      {
        path: "QualityMonitoring",
        name: "QualityMonitoring",
        meta: { activeMenuIndex: "QualityMonitoring"},
        component: () => import("@/views/business/QualityMonitoring/QualityMonitoring.vue"),
      },
      {
        path: "FacilityMaintenance",
        name: "FacilityMaintenance",
        meta: { activeMenuIndex: "FacilityMaintenance"},
        component: () => import("@/views/business/FacilityMaintenance/FacilityMaintenance.vue"),
      },
      {
        path: "SoilMonitoring",
        name: "SoilMonitoring",
        meta: { activeMenuIndex: "SoilMonitoring"},
        component: () => import("@/views/business/SoilMonitoring/SoilMonitoring.vue"),
      },
      {
        path: "ProductivityAssessment",
        name: "ProductivityAssessment",
        meta: { activeMenuIndex: "ProductivityAssessment"},
        component: () => import("@/views/business/ProductivityAssessment/ProductivityAssessment.vue"),
      },
      {
        path: "StatisticalAnalysis",
        name: "StatisticalAnalysis",
        meta: { activeMenuIndex: "StatisticalAnalysis"},
        component: () => import("@/views/business/StatisticalAnalysis/StatisticalAnalysis.vue"),
      },
      {
        path: "PerformanceEvaluation",
        name: "PerformanceEvaluation",
        meta: { activeMenuIndex: "PerformanceEvaluation"},
        component: () => import("@/views/business/PerformanceEvaluation/PerformanceEvaluation.vue"),
      },
      {
        path: "PlanningSupport",
        name: "PlanningSupport",
        meta: { activeMenuIndex: "PlanningSupport"},
        component: () => import("@/views/business/PlanningSupport/PlanningSupport.vue"),
      },

    ],
  },

];
export const router = createRouter({
    history: createWebHashHistory(),
    routes: routes
});
