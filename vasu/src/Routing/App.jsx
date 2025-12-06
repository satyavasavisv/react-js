import Navbar from './Navbar'
import {Routes,Route } from 'react-router-dom'
import Login from './Login'
import Body from './Body'
import About from './About'
import Footer from './Footer'

function App() {
    return (
        <div>
            <Navbar/>
            <div className='container'>
                <Routes>
                    <Route path='/' element={<Login/>}/>
                    <Route path='/Body' element={<Body/>}/>
                    <Route path='/About' element={<About/>}/>
                    <Route path='/Footer' element={<Footer/>}/>
                </Routes>

            </div>
        </div>
    )
}
export default App;