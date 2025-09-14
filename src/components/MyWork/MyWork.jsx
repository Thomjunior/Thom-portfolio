import './MyWork.css'
import mywork_data from '../../assets/MyWork_data'
import { FaCoffee } from 'react-icons/fa'
import thom from '../../assets/thom.jpg'
import food from '../../assets/food.jpg'
import keeper from '../../assets/keeper.jpg'

function MyWork() {
  return (
    <div id="work" className="mywork">
      <div className="mywork-title">
        <h1>Training in an NGO</h1>
        <FaCoffee size={20} color="white" className="img" />
      </div>
      <div className="mywork-container">
        {mywork_data.map((data, index) => {
          return <img key={index} src={data.w_img} />
        })}
      </div>
      <div className="mywork-title">
        <h1>Latest work</h1>
      </div>
      <div className="mywork-container">
        <div>
          <a href="https://thompson-portfolio-q9x5.vercel.app/">
            {' '}
            <img src={thom} alt="dollar" />
          </a>
          <a href="https://thompson-portfolio-q9x5.vercel.app/">Portfolio</a>
        </div>
        <div>
          <a href="https://next-js-project-alpha-ten.vercel.app">
            {' '}
            <img src={food} alt="food" />
          </a>
          <a href="https://next-js-project-alpha-ten.vercel.app">Food App</a>
        </div>
        <div>
          <a href="https://thompson-todo-jvthsi3np-thomjuniors-projects.vercel.app">
            {' '}
            <img src={keeper} alt="keeper" />
          </a>
          <a href="https://thompson-todo-jvthsi3np-thomjuniors-projects.vercel.app">
            Todo-app
          </a>
        </div>
      </div>
    </div>
  )
}
export default MyWork
