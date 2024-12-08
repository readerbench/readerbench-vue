import { isNil, first } from 'lodash';
import { createRouter, createWebHistory, RouteLocationRaw, RouteRecordNormalized, RouteRecordRaw } from 'vue-router';
import HomeView from '@/views/HomeView.vue';
import auth from '@/services/auth';

const routes: Array<RouteRecordRaw> = [
  {
    path: '/',
    name: 'home',
    component: HomeView
  },
  {
    path: '/models',
    name: 'models',
    component: () => import('../views/ModelsView.vue'),
    meta: {
      requiresAuth: true,
    },
  },
  {
    path: '/services',
    name: 'services',
    component: () => import('../views/ServicesView.vue'),
  },
  {
    path: '/people',
    name: 'people',
    component: () => import('../views/People.vue')
  },
  {
    path: '/authorized',
    name: 'authorized',
    component: () => import('@/views/Authorized.vue')
  },
  {
    path: '/projects',
    name: 'projects',
    component: () => import('../views/ProjectsListView.vue')
  },
  {
    path: '/projects/:link',
    name: 'projectView',
    component: () => import('../views/ProjectView.vue')
  },
  {
    path: '/contact',
    name: 'contact',
    component: () => import('../views/Contact.vue')
  },
  {
    path: '/services/cscl',
    name: 'serviceCscl',
    component: () => import('@/components/experiments/cscl/Cscl.vue'),
    meta: {
      requiresAuth: true,
    },
  },
  {
    path: '/services/question-generation',
    name: 'generateQuestions',
    component: () => import('@/components/qgen/GenerateQuestions.vue'),
    meta: {
      requiresAuth: true,
    },
  },
  {
    path: '/datasets',
    name: 'datasets',
    component: () => import('@/views/DatasetsView.vue'),
    meta: {
      requiresAuth: true,
    }
  },
  {
    path: '/datasets/:dataset_id',
    name: 'dataset',
    component: () => import('@/views/DatasetView.vue'),
    meta: {
      requiresAuth: true,
    },
  },
  {
    path: '/processing-queue',
    name: 'processingqueue',
    component: () => import('@/views/ProcessingQueueView.vue'),
    meta: {
      requiresAuth: true,
    },
  },
  {
    path: '/profile',
    name: 'userprofileView',
    component: () => import('@/views/UserProfileView.vue'),
    meta: {
      requiresAuth: true,
    },
  },
  {
    path: '/services/stt',
    name: 'speech-to-text',
    component: () => import('@/views/SpeechToText.vue'),
    meta: {
      requiresAuth: true,
    },
  },
  {
    path: '/services/text-analysis',
    name: 'text-analysis',
    component: () => import('@/views/TextAnalysisView.vue'),
    meta: {
      requiresAuth: true,
    },
  },
  {
    path: '/models/:id/prediction',
    name: 'modelpredictionview',
    component: () => import('@/views/ModelPredictionView.vue'),
    meta: {
      requiresAuth: true,
    },
  }
]

const router = createRouter({
  history: createWebHistory(process.env.BASE_URL),
  routes
});

router.beforeEach((to, from, next) => {
  const route: RouteRecordNormalized = first(to.matched);
  if (!isNil(route)) {
    if (route.meta.requiresAuth && !auth.isAuthenticated()) {
      const location: RouteLocationRaw = {
        name: 'home',
        query: {
          redirect: encodeURIComponent(to.fullPath),
          sessionExpired: 'true'
        }
      };
      return next(location);
    }
  }
  return next();
});

export default router;
