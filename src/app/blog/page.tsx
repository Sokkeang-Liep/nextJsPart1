
import React, { Profiler } from 'react'
import BlogComponent from '../components/blogComponent'
import { blogType } from '../lib/blog/blog-type'
import { profile } from 'console'
import { ProductComponent } from '../components/ProductComponent'

export default function BlogPage() {
    //rendering many data passby props 
    const blogs:blogType[] =[
        {profile: "https://i.pinimg.com/474x/20/36/e4/2036e4dd4d750a2b57014e34c503e09f.jpg", name:"Dog1", position: "Bark Bark"},
        {profile: "https://i.pinimg.com/474x/20/36/e4/2036e4dd4d750a2b57014e34c503e09f.jpg", name:"Do2", position: "Bark Bark"},
        {profile: "https://i.pinimg.com/474x/20/36/e4/2036e4dd4d750a2b57014e34c503e09f.jpg", name:"Dog3", position: "Bark Bark"},
        {profile: "https://i.pinimg.com/474x/20/36/e4/2036e4dd4d750a2b57014e34c503e09f.jpg", name:"Dog", position: "Bark Bark"},
    ]

    return (
     <div className="container mx-auto grid grid-cols-4 gap-4 p-8 ">
        {
            blogs?.map(({profile, name, position}, _) => (
                <BlogComponent 
                key={_}
                profile={profile}
                name={name}
                position={position}/>
            ))
        }
    </div>
  );
       
}
  