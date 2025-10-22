import React from 'react'
import './Footer.css'
import PhoneIcon from '@mui/icons-material/Phone';
import EmailIcon from '@mui/icons-material/Email';
import FacebookIcon from '@mui/icons-material/Facebook';
import InstagramIcon from '@mui/icons-material/Instagram';
import PinterestIcon from '@mui/icons-material/Pinterest';

const Footer = () => {
   return (
      <footer className='footer'>
        <div className='about'>
            <h1>Medisync</h1>
            <p>Science and nature, working together for better wellness. Every supplement is crafted with care, tested for quality, and designed to help you feel your best — naturally.</p>
        </div>
        <div className='links'>
            <div>
            <h4>Shop</h4>
            <a href="#" rel="noopener noreferrer">All Products</a>
            <a href="#" rel="noopener noreferrer">Vitamins</a>
            <a href="#" rel="noopener noreferrer">Teas & Tonics</a>
            </div>
            <div>
            <h4>Customer Service</h4>
            <a href="#" rel="noopener noreferrer">Account Login</a>
            <a href="#" rel="noopener noreferrer">Shipping & Returns</a>
            <a href="#" rel="noopener noreferrer">Refund Policy</a>
            </div>
            <div>
            <h4>Company Information</h4>
            <a href="#" rel="noopener noreferrer">About Medisync</a>
            <a href="#" rel="noopener noreferrer">Privacy Policy</a>
            <a href="#" rel="noopener noreferrer">Terms of Service</a>
            </div>
        </div>
        <div className='contact' id='contact'>
            <h4>Contact Us</h4>
            <p>Have questions about our products or your order? We’re here to help.</p>
            <PhoneIcon sx={{ color: '#25D366', fontSize: 25, mb: '-5px', mr: '10px' }}/> 
            <span>+1 (555) 123-4567</span> <br/>
            <EmailIcon sx={{ color: '#1A73E8', fontSize: 25, mb: '-5px', mr: '10px' }} /> <span>support@medisync.com</span>
            <p>Follow us: </p>
            <a href="#"rel="noopener noreferrer"><FacebookIcon sx={{ color: '#1877F2', fontSize: 40, ml: '20px' }}/></a>
            <a href="#"rel="noopener noreferrer"><InstagramIcon sx={{ color: '#E4405F', fontSize: 40, ml: '15px' }}/></a>
            <a href="#"rel="noopener noreferrer"><PinterestIcon sx={{ color: '#E60023', fontSize: 40, ml: '15px' }}/></a>
        </div>
      </footer>
   )
}

export default Footer