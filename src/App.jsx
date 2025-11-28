import React from 'react'
import{BrowserRouter as Router,Routes, Route,Link} from 'react-router-dom'
import Home from './components/Home'
import Dashboard from './components/Dashboard'
import AddProduct from './components/AddProduct'
const App = () => {
  return (
    <>
    <Router>
          <nav className='bg-gray-800 shadow-1g'>


           <div className='max-w-7xl mx-auto px-4 sm:px-6 1g:px-8'>
            <ul className='flex space-x-6 py-4'>
              <li>
                 <Link to="/" className='text-white hover:text-grey-300'>Home</Link>
              </li>
              <li>
                 <Link to="/dashboard" className='text-white hover:text-grey-300'>Dashboard</Link>
              </li>
              <li>
                 <Link to="/addproduct" className='text-white hover:text-grey-300'>Add Product</Link>
              </li>
        </ul>



           </div>
      <i class="fa-brands fa-github"></i>
        <i class="fa-brands fa-github"></i>
        <i class="fa-brands fa-github"></i>

</nav>
<Routes> 
  <Route path='/'element ={<Home />} />
  <Route path='/dashboard'element ={<Dashboard/>} />
  <Route path='/addproduct'element ={<AddProduct />} />
</Routes>
          



    </Router>
    
    
    </>
  )
}

export default App