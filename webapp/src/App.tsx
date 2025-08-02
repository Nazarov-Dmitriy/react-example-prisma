import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { Layout } from './component/layout'
import { AppContextProvider } from './lib/provider/ctx'
import * as routes from './lib/routes'
import { TrpcProvider } from './lib/trpc'
import { MianPage } from './pages/exapmplePage'
import { NotFoundPage } from './pages/notFoundPage'
import { SignOutPage } from './pages/signIOut'
import { SignInPage } from './pages/signIn'
import { SignUpPage } from './pages/signUp'

export const App = () => {
    return (
        <TrpcProvider>
            <AppContextProvider>
                <BrowserRouter>
                    <Routes>
                        <Route path={routes.getMainRoute.definition} element={<Layout />}>
                            <Route path={routes.getMainRoute.definition} element={<MianPage></MianPage>}></Route>
                            <Route path={routes.getSignUpRoute.definition} element={<SignUpPage />}></Route>
                            <Route path={routes.getSigInpRoute.definition} element={<SignInPage />}></Route>
                            <Route path={routes.getSignOutRoute()} element={<SignOutPage />}></Route>
                            <Route path="*" element={<NotFoundPage />}></Route>
                        </Route>
                    </Routes>
                </BrowserRouter>
            </AppContextProvider>
        </TrpcProvider>
    )
}
