import { useState } from 'react'
import "./ImageUploader.css";
export default function ImageUploader(){
  const [file,setFile]=useState(null)
  const [id,setId]=useState('')
  const [preview,setPreview]=useState(null)
  function submit(e){
    e.preventDefault()
    if(!file) return
    const form=new FormData()
    form.append('file',file)
    fetch('http://localhost:3000/upload',{method:'POST',body:form}).then(r=>r.json()).then(d=>{setId(d.id);setPreview(`http://localhost:3000/image/${d.id}`)})
  }
  return (
    <div>
      <form onSubmit={submit}>
        <input type="file" accept="image/*" onChange={e=>setFile(e.target.files[0])} />
        <button type="submit">Upload</button>
      </form>
      {id&&<div>Uploaded id: {id}</div>}
      {preview&&<img src={preview} alt="uploaded" style={{maxWidth:300}} />}
    </div>
  )
}
