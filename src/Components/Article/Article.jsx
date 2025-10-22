import React from 'react'
import './Article.css'
import drink from '../../assets/drink.jpg'
import lab from '../../assets/lab.jpg'
import sport from '../../assets/sport.jpg'

const Article = () => {
   return (
      <div className='article'>
        <h3>Recent Articles</h3>
        <div className='article-items'>
            <div>
                <img src={drink} alt="nutritious green juice" loading='lazy'/>
                <h4>The Science Behind Daily Balance</h4>
                <p>Feeling tired, foggy, or off-balance isn’t just in your head, it’s your body asking for support. Learn how key nutrients like magnesium, ...</p>
                <button>Read More ➜</button>
            </div>
            <div>
                <img src={lab} alt="lab testing" loading='lazy'/>
                <h4>Why “Natural” Doesn’t Always Mean Effective</h4>
                <p>Not all “natural” supplements are created equal. We break down what to look for on ingredient labels, how to spot filler-free ...</p>
                <button>Read More ➜</button>
            </div>
            <div>
                <img src={sport} alt="body building requires good health" loading='lazy'/>
                <h4>How Small Daily Rituals Lead to Big Wellness Results</h4>
                <p>Wellness isn’t about drastic changes, it’s about daily habits that add up. From morning hydration to mindful movement, discover ...</p>
                <button>Read More ➜</button>
            </div>
        </div>
      </div>
   )
}

export default Article