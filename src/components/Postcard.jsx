// import React from 'react'
// import appwriteService from "../appwrite/config"
// import {Link} from 'react-router-dom'

// function PostCard({$id, title, featuredImage}) {
    
//   return (
//     <Link to={`/post/${$id}`}>
//         <div className='w-full bg-gray-100 rounded-xl p-4'>
//             <div className='w-full justify-center mb-4'>
//                 <img src={appwriteService.getFilePreview(featuredImage)} alt={title}
//                 className='rounded-xl' />

//             </div>
//             <h2
//             className='text-xl font-bold'
//             >{title}</h2>
//         </div>
//     </Link>
//   )
// }


// export default PostCard


// import React from 'react'
// import appwriteService from "../appwrite/config"
// import {Link} from 'react-router-dom'

// function PostCard({$id, title, featuredImage}) {
//     // Debug logs to check image issue
    

//     return (
//         <Link to={`/post/${$id}`}>
//             <div className='w-full bg-gray-100 rounded-xl p-4'>
//                 <div className='w-full justify-center mb-4'>
//                     <img 
//                         src={appwriteService.getFileView(featuredImage)} 

//                         alt={title}
//                         className='rounded-xl' 
//                     />
//                 </div>
//                 <h2 className='text-xl font-bold'>{title}</h2>
//             </div>
//         </Link>
//     )
// }

//export default PostCard





// import React from 'react'
// import appwriteService from "../appwrite/config"
// import {Link} from 'react-router-dom'

// function PostCard({$id, title, featuredImage}) {
  
//     return (
//         <Link to={`/post/${$id}`}>
//             <div className='w-full bg-gray-100 rounded-xl p-4'>
//                 <div className='w-full justify-center mb-4'>
//                     <img 
//                         src={appwriteService.getFilePreview(featuredImage)} 
//                         alt={title}
//                         className='rounded-xl' 
//                     />
//                 </div>
//                 <h2 className='text-xl font-bold'>{title}</h2>
//             </div>
//         </Link>
//     )
// }

// export default PostCard


import React, { useEffect } from 'react';
import authservice from "../appwrite/auth";    // auth related (login, getCurrentUser)
import service from "../appwrite/config";      // data & file related (getFilePreview, etc.)
import { Link } from 'react-router-dom';

function PostCard({ $id, title, featuredImage }) {
  
  useEffect(() => {
    authservice.getCurrentUser()
      .then(user => console.log("👤 Current User:", user))
      .catch(err => console.log("❌ Error fetching user:", err));
      
    console.log("🖼️ Image ID:", featuredImage);
    console.log("🔗 Image Preview URL:", service.getFilePreview(featuredImage));
  }, [featuredImage]);

  return (
    <Link to={`/post/${$id}`}>
      <div className='w-full bg-gray-100 rounded-xl p-4'>
        <div className='w-full justify-center mb-4'>
          <img 
            src={service.getFilePreview(featuredImage)} 
            alt={title}
            className='rounded-xl' 
          />
        </div>
        <h2 className='text-xl font-bold'>{title}</h2>
      </div>
    </Link>
  );
}

export default PostCard;
