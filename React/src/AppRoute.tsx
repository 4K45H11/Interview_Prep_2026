import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Home from './pages/Home'
import RuleBuilder from './pages/RuleBuilder'

function AppRoute() {
    return (
        <div>
            <BrowserRouter>
                <Routes>
                <Route path='/' element={<Home/>}/>
                <Route path='/rules' element={<RuleBuilder/>}/>
                </Routes>
            </BrowserRouter>
        </div>
    )
}

export default AppRoute
