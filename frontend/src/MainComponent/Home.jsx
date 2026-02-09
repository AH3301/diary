import { useState } from 'react'
import LandingContent from './LandingContent'
import { PageWrapper } from '../Animation/PageWrapper'
import Navbar from './Navbar'
import New from "./LoadingPage"

export const Home = () => {

  const [diary,setDiary] = useState(true);

  return (
    
    <>
    
    <Navbar/>
    <PageWrapper>
    
        {
          diary ? <LandingContent/> : <New/> 
        }
        
          
    </PageWrapper>
</>
  )
}
