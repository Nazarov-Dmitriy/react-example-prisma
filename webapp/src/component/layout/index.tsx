import { Outlet } from 'react-router-dom'

export const Layout = () => {
    return (
        <div className="flex flex-col min-h-[100vh]">
            <div className="flex flex-col grow  ">
                <Outlet></Outlet>
            </div>
        </div>
    )
}
