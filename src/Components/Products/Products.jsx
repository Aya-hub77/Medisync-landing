import React, {useRef} from 'react'
import './Products.css'
import vitaminc from '../../assets/vitaminc.png'
import collagen from '../../assets/collagen.png'
import probiotics from '../../assets/probiotics.png'
import biotin from '../../assets/biotin.png'
import multivitamin from '../../assets/multivitamin.png'
import fishoil from '../../assets/fishoil.png'
import greentea from '../../assets/greentea.png'

const Products = () => {

const scrollRef = useRef(null);

  const scroll = (direction) => {
    const { current } = scrollRef;
    const scrollAmount = 300; 
    current.scrollBy({
      left: direction === "left" ? -scrollAmount : scrollAmount,
      behavior: "smooth",
    });
  };

   return (
      <div className='products'>
        <div className='prod-header'>
            <h3>Explore our Products</h3>
            <button>SHOP ALL</button>
        </div>
        <div className="scroll-controls">
        <button onClick={() => scroll("left")}>◀</button>
        <div className='prod-items' ref={scrollRef}>
            <div>
                <img src={vitaminc} alt="Vitamin C" loading='lazy'/>
                <p>Natures Aid 500g Vitamin C</p>
                <h4>$19.99</h4>
            </div>
            <div>
                <img src={probiotics} alt="Chewable Acidophilus" loading='lazy'/>
                <p>Natures's Bounty Chewable Acidophilus</p>
                <h4>$29.99</h4>
            </div>
             <div>
                <img src={fishoil} alt="Fish Oil" loading='lazy'/>
                <p>Mason Natural Fish Oil</p>
                <h4>$20.00</h4>
            </div>
            <div>
                <img src={greentea} alt="Green Tea" loading='lazy'/>
                <p>Nature's Craft Green Tea</p>
                <h4>$12.99</h4>
            </div>
            <div>
                <img src={multivitamin} alt="Multi-Vitamin Complex" loading='lazy'/>
                <p>Applied Nutrition Multi-Vitamin Complex</p>
                <h4>$22.99</h4>
            </div>
            <div>
                <img src={collagen} alt="Collagen Complex" loading='lazy'/>
                <p>Nutralie Collagen Marin Complex</p>
                <h4>$49.99</h4>
            </div>
            <div>
                <img src={biotin} alt="Biotin" loading='lazy'/>
                <p>Mason Natural Biotin</p>
                <h4>$10.00</h4>
            </div>
        </div>
        <button onClick={() => scroll("right")}>▶</button>
        </div>
      </div>
   )
}

export default Products