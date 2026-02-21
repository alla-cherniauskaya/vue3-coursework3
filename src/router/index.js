import { createRouter, createWebHistory } from 'vue-router'
import TasksView from '../views/Tasks.vue'
import TaskView from '../views/Task.vue'
import NewTask from '../views/New.vue'

const routes = [  
  {
    path: '/',
    name: 'tasks',
    component: TasksView
  },
  {
    path: '/task',
    name: 'task',
    component: () => import('../views/Task.vue'),
    children: [
      {path: ':taskId?', component: TaskView, props: true}
    ]
  },
  {
    path: '/new-task',
    name: 'newTask',
    component: NewTask,
  },
]

const router = createRouter({
  history: createWebHistory(process.env.BASE_URL),
  routes,
  linkActiveClass: 'active',
  linkExactActiveClass: 'active',
})

export default router
