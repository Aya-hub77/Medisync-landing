import React, {useState} from 'react'
import './Navbar.css'
import TextField from '@mui/material/TextField';
import SearchIcon from '@mui/icons-material/Search';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import logo from '../../assets/logo.png'

const Navbar = () => {
    const [menu, setMenu] = useState('home'); 
    const [open, setOpen] = useState(false);
   return (
      <div>
        <div className='promo'>
            <a href="#" target="_blank" rel="noopener noreferrer">Free Shipping on Orders Over $50 | Subscribe & Save 10%</a>
        </div>
        <div className='navbar'>
        <div className='logo'>
            <img src={logo} alt="Medisync logo"/>
            <h1>Medisync</h1>
        </div>
        <div className="hamburger" onClick={() => setOpen(!open)}>☰</div>
        <ul className={`nav-links ${open ? "open" : ""}`} >
            <li><a href="#" onClick={() => {setMenu("home"); setOpen(false);}} className={menu === "home" ? "active" : ""}>Home</a></li>
            <li><a href="#" onClick={() => {setMenu("shop"); setOpen(false);}} className={menu === "shop" ? "active" : ""}>Shop</a></li>
            <li><a href="#" onClick={() => {setMenu("blog"); setOpen(false);}} className={menu === "blog" ? "active" : ""}>Blog</a></li>
        </ul>
        <div className={`nav-search ${open ? "open" : ""}`}>
            <TextField id="standard-basic" label="Search" variant="standard" sx={{'& .MuiInputLabel-root': {color: 'gray',}, '& .MuiInputLabel-root.Mui-focused': {color: '#00B3A4',},
    '& .MuiInput-underline:before': {borderBottomColor: 'gray',}, '& .MuiInput-underline:hover:before': {borderBottomColor: 'gray',},
    '& .MuiInput-underline:after': {borderBottomColor: '#00B3A4',},}}/>
            <button type="button" className='search'><SearchIcon /></button>
            <button type="button" className='account'><AccountCircleIcon  fontSize='large'/></button>
        </div>
        </div>
      </div>
   )
}

export default Navbar