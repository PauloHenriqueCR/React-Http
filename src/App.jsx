import { useEffect, useState } from 'react'
import './App.css'

//4 - custom hook 
import { useFetch } from './hooks/usetFetch'
const url = "http://localhost:3000/products"

function App() {
  const [products, setProducts] = useState([])

  //4 - custom hook
  const {data:itens, httpconfig} = useFetch(url)

  const [name, setName]= useState("");
  const[price, setPrice] = useState("")


  // // 1 - Regastando dados

  // useEffect( ()=>{
  //   async function fetchData(){ 
  //     const res = await fetch(url)
  //     const data = await res.json()
  //     setProducts(data)
  //   }
  //   fetchData()
  // }, [])


  // //2 adicionando produtos
  // const handleSubmit = async (e) =>{
  //   e.preventDefault();

  //   const product = {
  //     name,
  //     price,
  //   }

  //   const res = await fetch(url, {
  //   method:"POST",
  //   headers: {
  //     "content-type":"application/json"
  //   ,
  //   },body:JSON.stringify(product)
  //   }
  // )

  //   // 3 - carregamento dinâmico
  //   const addedProduct = await res.json()

  //   setProducts((prevProducts) =>[...prevProducts,addedProduct])
  
  //   setName("");
  //   setPrice("")
  
  // }

// 5 - refatorando o post
httpconfig(products, "POST")

  return (
    <>
      <div className="App">
        <h1>Lista de Produtos</h1>
          <ul>
            {
              products.map((product) => (
                <li key={product.id}> 
                {product.name} - R$ {product.price}
                </li>
              ))
            }
          </ul>

          <div className='add-product'>
              <form onSubmit={handleSubmit}>
                <label>
                  Nome:
                  <input type="text" 
                  value={name}
                  name='name' 
                  onChange={(e)=> setName(e.target.value)}/>
                </label>

                 <label>
                  Price:
                  <input type="Number" 
                  value={price}
                  name='price' 
                  onChange={(e)=> setPrice(e.target.value)}/>
                </label>
              </form>
              <input type="submit" value="criar" />
          </div>
      </div>
    </>
  )
}

export default App
