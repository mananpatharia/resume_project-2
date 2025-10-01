import React ,{useState,useEffect} from 'react'
import appwriteService from "../appwrite/config"
import Container from "../component/container/Container"
import PostCard from "../component/PostCard"
function AllPosts() {
  const[Posts,setPosts]=useState([])
  useEffect(()=>{ 
    appwriteService.getPosts([]).then((posts)=>{
    if(posts){
        setPosts(posts.documents)
    }
  })},[])
 
  return (
    <div className='w-full py-8'>
       <Container>
        <div className='flex flex-wrap'>
        {Posts.map((post)=>(
            <div key={post.$id} className='p-2 w-1/4'>
               < PostCard post={post}/>
            </div>
        ))}
        </div>
       </Container>
    </div>
  )
}

export default AllPosts