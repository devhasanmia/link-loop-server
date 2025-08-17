import { Router } from "express"
import { AuthRoutes } from "../modules/auth/auth.route"
import { UserRoutes } from "../modules/user/user.route"
import { MessageRoutes } from "../modules/messages/message.route"
export const router = Router()
const apiRoutes = [
    {
        path: "/auth",
        route: AuthRoutes
    },
    {
        path: "/user",
        route: UserRoutes
    },
    {
        path: "/message",
        route: MessageRoutes
    }
]

apiRoutes.forEach((route) => {
    router.use(route.path, route.route)
})


