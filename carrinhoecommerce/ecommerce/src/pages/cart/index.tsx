import { CartContext } from "../../contexts/CartContext"
import { useContext } from "react"
import { Link } from "react-router-dom"


export function Cart(){

    const {cart, total, addItemCart, removeItemCart} = useContext(CartContext)



    return(
        <>
        <div className="w-full max-w-7xl mx-auto">
            <h1 className="font-medium text-2xl text-center my-4">Meu carrinho</h1>


            {cart.length === 0 && (
                <div className="flex flex-col items-center justify-center mt-10 font-medium text-2xl">
                    <p>Seu carrinho está vazio</p>
                    <Link className="font-normal mt-5 bg-slate-600 text-white p-1.5 px-3 rounded" to="/">Acessar Produtos</Link>
                </div>
            )}

            {cart.map((item)=>(
                <section key={item.id} className="flex items-center justify-between border-b-2 border-gray-300">
                <img 
                className="w-28 "
                src={item.cover} 
                alt={item.title}/>

                <strong>
                    Preço: {item.price.toLocaleString("pt-BR", {
                        style: "currency",
                        currency: "BRL",
                    })}
                </strong>

                <div className="flex items-center justify-center gap-3">
                    <button
                    onClick={() => removeItemCart(item)}
                    className="bg-slate-600 rounded text-white font-medium flex items-center justify-center px-2">
                        -
                    </button>
                    {item.amount}
                    <button 
                    onClick={() => addItemCart(item)}
                    className="bg-slate-600 rounded text-white font-medium flex items-center justify-center px-2">
                        +
                    </button>
                </div>

                <strong className="float-right">
                    Subtotal: {item.total.toLocaleString("pt-BR", {
                        style: "currency",
                        currency: "BRL",
                    })}
                </strong>

            </section>
            ))}

            {cart.length !== 0 && (
                <p className="font-bold mt-4">Total: {total}</p>
            )}
        </div>
        </>
    )
}